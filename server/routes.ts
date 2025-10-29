import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import QRCode from "qrcode";
import { loginSchema, registerSchema, insertCampaignSchema } from "@shared/schema";
import { randomBytes } from "crypto";

const JWT_SECRET = process.env.SESSION_SECRET || "your-secret-key-change-in-production";

// JWT verification middleware
interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

async function authenticateToken(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access denied" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; role: string };
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ error: "Invalid token" });
  }
}

// Role check middleware
function requireRole(...roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }
    next();
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", async (req: Request, res: Response) => {
    try {
      const data = registerSchema.parse(req.body);

      // Check if user exists
      const existingUser = await storage.getUserByEmail(data.email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      const existingUsername = await storage.getUserByUsername(data.username);
      if (existingUsername) {
        return res.status(400).json({ error: "Username already taken" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(data.password, 10);

      // Create user
      const user = await storage.createUser({
        username: data.username,
        email: data.email,
        password: hashedPassword,
        role: data.role,
        balance: "0.00",
      });

      // Generate token
      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
        expiresIn: "7d",
      });

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      res.json({ user: userWithoutPassword, token });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const data = loginSchema.parse(req.body);

      // Find user
      const user = await storage.getUserByEmail(data.email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Verify password
      const validPassword = await bcrypt.compare(data.password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Generate token
      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
        expiresIn: "7d",
      });

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      res.json({ user: userWithoutPassword, token });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // User routes
  app.get("/api/user/profile", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/user/scans", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const scans = await storage.getScansByUser(req.user!.id);
      res.json(scans);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/user/transactions", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const transactions = await storage.getTransactionsByUser(req.user!.id);
      res.json(transactions);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Scan verification route
  app.post("/api/scans/verify", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const { qrCodeData } = req.body;

      if (!qrCodeData) {
        return res.status(400).json({ error: "QR code data is required" });
      }

      // Find campaign by QR data
      const campaign = await storage.getCampaignByQRData(qrCodeData);
      if (!campaign) {
        return res.status(404).json({ error: "Invalid QR code" });
      }

      // Check if campaign is active
      if (campaign.status !== "active") {
        return res.status(400).json({ error: "Campaign is not active" });
      }

      // Check campaign dates
      const now = new Date();
      const startDate = new Date(campaign.startDate);
      const endDate = new Date(campaign.endDate);
      if (now < startDate || now > endDate) {
        return res.status(400).json({ error: "Campaign is not currently running" });
      }

      // Check for duplicate scan
      const isDuplicate = await storage.checkDuplicateScan(req.user!.id, campaign.id);
      if (isDuplicate) {
        return res.status(400).json({ error: "You have already scanned this campaign" });
      }

      // Check if budget is sufficient
      const newSpent = parseFloat(campaign.spent) + parseFloat(campaign.rewardAmount);
      if (newSpent > parseFloat(campaign.budget)) {
        return res.status(400).json({ error: "Campaign budget exceeded" });
      }

      // Create scan record
      const scan = await storage.createScan({
        userId: req.user!.id,
        campaignId: campaign.id,
        rewardAmount: campaign.rewardAmount,
        verified: true,
      });

      // Update campaign spent
      await storage.updateCampaignSpent(campaign.id, newSpent.toFixed(2));

      // Update user balance
      const user = await storage.getUser(req.user!.id);
      if (user) {
        const newBalance = parseFloat(user.balance) + parseFloat(campaign.rewardAmount);
        await storage.updateUserBalance(user.id, newBalance.toFixed(2));
      }

      // Create transaction record
      await storage.createTransaction({
        userId: req.user!.id,
        type: "scan_reward",
        amount: campaign.rewardAmount,
        description: `Reward for scanning: ${campaign.title}`,
        relatedId: scan.id,
      });

      res.json({ 
        success: true, 
        rewardAmount: campaign.rewardAmount,
        scan 
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Campaign routes
  app.get("/api/campaigns/:id", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const campaign = await storage.getCampaign(req.params.id);
      if (!campaign) {
        return res.status(404).json({ error: "Campaign not found" });
      }

      // Only advertiser who owns it or admin can view
      if (campaign.advertiserId !== req.user!.id && req.user!.role !== "admin") {
        return res.status(403).json({ error: "Access denied" });
      }

      res.json(campaign);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/campaigns", authenticateToken, requireRole("advertiser"), async (req: AuthRequest, res: Response) => {
    try {
      const data = insertCampaignSchema.parse(req.body);

      // Generate unique QR code data
      const qrCodeData = randomBytes(16).toString("hex");

      // Generate QR code image as data URL
      const qrCodeImageUrl = await QRCode.toDataURL(qrCodeData, {
        width: 400,
        margin: 2,
      });

      // Create campaign
      const campaign = await storage.createCampaign({
        ...data,
        advertiserId: req.user!.id,
        qrCodeData,
        qrCodeImageUrl,
        spent: "0.00",
        status: "active",
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
      });

      res.json(campaign);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/advertiser/campaigns", authenticateToken, requireRole("advertiser"), async (req: AuthRequest, res: Response) => {
    try {
      const campaigns = await storage.getCampaignsByAdvertiser(req.user!.id);
      
      // Add scan counts to each campaign
      const campaignsWithStats = await Promise.all(
        campaigns.map(async (campaign) => {
          const scanCount = await storage.getCampaignScansCount(campaign.id);
          return {
            ...campaign,
            scanCount,
          };
        })
      );
      
      res.json(campaignsWithStats);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/campaigns/:id/analytics", authenticateToken, async (req: AuthRequest, res: Response) => {
    try {
      const campaign = await storage.getCampaign(req.params.id);
      if (!campaign) {
        return res.status(404).json({ error: "Campaign not found" });
      }

      // Only advertiser who owns it or admin can view
      if (campaign.advertiserId !== req.user!.id && req.user!.role !== "admin") {
        return res.status(403).json({ error: "Access denied" });
      }

      const scanCount = await storage.getCampaignScansCount(campaign.id);
      const scans = await storage.getScansByCampaign(campaign.id);

      res.json({
        campaign,
        scanCount,
        scans,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Admin routes
  app.get("/api/admin/users", authenticateToken, requireRole("admin"), async (req: AuthRequest, res: Response) => {
    try {
      const users = await storage.getAllUsers();
      // Remove passwords from response
      const usersWithoutPasswords = users.map(({ password, ...user }) => user);
      res.json(usersWithoutPasswords);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/campaigns", authenticateToken, requireRole("admin"), async (req: AuthRequest, res: Response) => {
    try {
      const campaigns = await storage.getAllCampaigns();
      res.json(campaigns);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/admin/scans", authenticateToken, requireRole("admin"), async (req: AuthRequest, res: Response) => {
    try {
      const scans = await storage.getAllScans();
      res.json(scans);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
