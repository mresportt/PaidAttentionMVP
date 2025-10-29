import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { QrCode, Wallet, LogOut, TrendingUp, Calendar, DollarSign } from "lucide-react";
import type { User, Scan, Transaction } from "@shared/schema";

export default function UserDashboard() {
  const { user, logout } = useAuth();

  const { data: userData } = useQuery<User>({
    queryKey: ["/api/user/profile"],
  });

  const { data: scansData } = useQuery<Scan[]>({
    queryKey: ["/api/user/scans"],
  });

  const { data: transactionsData } = useQuery<Transaction[]>({
    queryKey: ["/api/user/transactions"],
  });

  const balance = userData?.balance || "0.00";
  const todayScans = scansData?.filter(scan => {
    const scanDate = new Date(scan.scannedAt);
    const today = new Date();
    return scanDate.toDateString() === today.toDateString();
  }).length || 0;

  const weekScans = scansData?.filter(scan => {
    const scanDate = new Date(scan.scannedAt);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return scanDate >= weekAgo;
  }).length || 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <QrCode className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Paid Attention</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={logout} data-testid="button-logout">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {user?.username}!</h1>
          <p className="mt-1 text-muted-foreground">Track your earnings and scan new ads to earn more</p>
        </div>

        {/* Wallet Card */}
        <Card className="mb-8 bg-gradient-to-br from-primary/10 via-chart-2/10 to-primary/5">
          <CardContent className="p-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-background shadow-lg">
                <Wallet className="h-8 w-8 text-primary" />
              </div>
              <div className="mt-4 text-sm uppercase tracking-wide text-muted-foreground">Total Earnings</div>
              <div className="mt-2 text-6xl font-bold font-mono tabular-nums">${balance}</div>
              <div className="mt-8 grid w-full max-w-md grid-cols-3 gap-6">
                <div>
                  <div className="text-xs text-muted-foreground">Today</div>
                  <div className="mt-1 text-2xl font-semibold font-mono tabular-nums" data-testid="text-today-scans">{todayScans}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">This Week</div>
                  <div className="mt-1 text-2xl font-semibold font-mono tabular-nums" data-testid="text-week-scans">{weekScans}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Total Scans</div>
                  <div className="mt-1 text-2xl font-semibold font-mono tabular-nums" data-testid="text-total-scans">{scansData?.length || 0}</div>
                </div>
              </div>
              <Link href="/scan">
                <Button size="lg" className="mt-8 h-14 px-12 rounded-xl text-base" data-testid="button-scan">
                  <QrCode className="mr-2 h-5 w-5" />
                  Scan New Ad
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available Balance</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums">${balance}</div>
              <p className="text-xs text-muted-foreground mt-1">Ready to withdraw</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums">{scansData?.length || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">Total scans</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Member Since</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '-'}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Join date</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Scans</CardTitle>
            <CardDescription>Your latest advertisement scans</CardDescription>
          </CardHeader>
          <CardContent>
            {!scansData || scansData.length === 0 ? (
              <div className="py-12 text-center">
                <QrCode className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
                <h3 className="mt-4 text-lg font-semibold">No scans yet</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Start scanning QR codes on advertisements to earn rewards
                </p>
                <Link href="/scan">
                  <Button className="mt-6" data-testid="button-scan-first">
                    Scan Your First Ad
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                {scansData.slice(0, 10).map((scan, index) => (
                  <div
                    key={scan.id}
                    className="flex items-center justify-between rounded-lg border p-4 hover-elevate"
                    data-testid={`scan-item-${index}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <QrCode className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">Ad Scan</div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(scan.scannedAt).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold font-mono tabular-nums text-chart-2">
                        +${scan.rewardAmount}
                      </div>
                      <div className="text-xs text-muted-foreground">Verified</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
