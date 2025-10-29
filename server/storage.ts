// Referenced from javascript_database integration blueprint
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";
import {
  users,
  campaigns,
  scans,
  transactions,
  type User,
  type InsertUser,
  type Campaign,
  type InsertCampaign,
  type Scan,
  type InsertScan,
  type Transaction,
  type InsertTransaction,
} from "@shared/schema";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserBalance(id: string, newBalance: string): Promise<void>;
  getAllUsers(): Promise<User[]>;

  // Campaign operations
  getCampaign(id: string): Promise<Campaign | undefined>;
  getCampaignByQRData(qrCodeData: string): Promise<Campaign | undefined>;
  getCampaignsByAdvertiser(advertiserId: string): Promise<Campaign[]>;
  getAllCampaigns(): Promise<Campaign[]>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaignSpent(id: string, newSpent: string): Promise<void>;

  // Scan operations
  getScan(id: string): Promise<Scan | undefined>;
  getScansByUser(userId: string): Promise<Scan[]>;
  getScansByCampaign(campaignId: string): Promise<Scan[]>;
  getAllScans(): Promise<Scan[]>;
  createScan(scan: InsertScan): Promise<Scan>;
  checkDuplicateScan(userId: string, campaignId: string): Promise<boolean>;
  getCampaignScansCount(campaignId: string): Promise<number>;

  // Transaction operations
  getTransaction(id: string): Promise<Transaction | undefined>;
  getTransactionsByUser(userId: string): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUserBalance(id: string, newBalance: string): Promise<void> {
    await db
      .update(users)
      .set({ balance: newBalance })
      .where(eq(users.id, id));
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  // Campaign operations
  async getCampaign(id: string): Promise<Campaign | undefined> {
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    return campaign || undefined;
  }

  async getCampaignByQRData(qrCodeData: string): Promise<Campaign | undefined> {
    const [campaign] = await db
      .select()
      .from(campaigns)
      .where(eq(campaigns.qrCodeData, qrCodeData));
    return campaign || undefined;
  }

  async getCampaignsByAdvertiser(advertiserId: string): Promise<Campaign[]> {
    return await db
      .select()
      .from(campaigns)
      .where(eq(campaigns.advertiserId, advertiserId))
      .orderBy(desc(campaigns.createdAt));
  }

  async getAllCampaigns(): Promise<Campaign[]> {
    return await db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
  }

  async createCampaign(insertCampaign: InsertCampaign): Promise<Campaign> {
    const [campaign] = await db
      .insert(campaigns)
      .values(insertCampaign)
      .returning();
    return campaign;
  }

  async updateCampaignSpent(id: string, newSpent: string): Promise<void> {
    await db
      .update(campaigns)
      .set({ spent: newSpent })
      .where(eq(campaigns.id, id));
  }

  // Scan operations
  async getScan(id: string): Promise<Scan | undefined> {
    const [scan] = await db.select().from(scans).where(eq(scans.id, id));
    return scan || undefined;
  }

  async getScansByUser(userId: string): Promise<Scan[]> {
    return await db
      .select()
      .from(scans)
      .where(eq(scans.userId, userId))
      .orderBy(desc(scans.scannedAt));
  }

  async getScansByCampaign(campaignId: string): Promise<Scan[]> {
    return await db
      .select()
      .from(scans)
      .where(eq(scans.campaignId, campaignId))
      .orderBy(desc(scans.scannedAt));
  }

  async getAllScans(): Promise<Scan[]> {
    return await db.select().from(scans).orderBy(desc(scans.scannedAt));
  }

  async createScan(insertScan: InsertScan): Promise<Scan> {
    const [scan] = await db
      .insert(scans)
      .values(insertScan)
      .returning();
    return scan;
  }

  async checkDuplicateScan(userId: string, campaignId: string): Promise<boolean> {
    const [existingScan] = await db
      .select()
      .from(scans)
      .where(and(eq(scans.userId, userId), eq(scans.campaignId, campaignId)))
      .limit(1);
    return !!existingScan;
  }

  async getCampaignScansCount(campaignId: string): Promise<number> {
    const result = await db
      .select()
      .from(scans)
      .where(eq(scans.campaignId, campaignId));
    return result.length;
  }

  // Transaction operations
  async getTransaction(id: string): Promise<Transaction | undefined> {
    const [transaction] = await db.select().from(transactions).where(eq(transactions.id, id));
    return transaction || undefined;
  }

  async getTransactionsByUser(userId: string): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt));
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const [transaction] = await db
      .insert(transactions)
      .values(insertTransaction)
      .returning();
    return transaction;
  }
}

export const storage = new DatabaseStorage();
