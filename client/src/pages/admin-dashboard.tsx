import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { QrCode, LogOut, Users, TrendingUp, DollarSign, Activity } from "lucide-react";
import type { User, Campaign, Scan } from "@shared/schema";

export default function AdminDashboard() {
  const { logout } = useAuth();

  const { data: users } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
  });

  const { data: campaigns } = useQuery<Campaign[]>({
    queryKey: ["/api/admin/campaigns"],
  });

  const { data: scans } = useQuery<Scan[]>({
    queryKey: ["/api/admin/scans"],
  });

  const totalUsers = users?.length || 0;
  const regularUsers = users?.filter(u => u.role === "user").length || 0;
  const advertisers = users?.filter(u => u.role === "advertiser").length || 0;
  const totalCampaigns = campaigns?.length || 0;
  const activeCampaigns = campaigns?.filter(c => c.status === "active").length || 0;
  const totalScans = scans?.length || 0;
  const totalRevenue = scans?.reduce((sum, s) => sum + parseFloat(s.rewardAmount), 0) || 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <QrCode className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Paid Attention Admin</span>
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
          <h1 className="text-3xl font-bold">Platform Overview</h1>
          <p className="mt-1 text-muted-foreground">Monitor and manage the entire platform</p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums" data-testid="text-total-users">
                {totalUsers}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {regularUsers} users, {advertisers} advertisers
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums" data-testid="text-active-campaigns">
                {activeCampaigns}
              </div>
              <p className="text-xs text-muted-foreground mt-1">of {totalCampaigns} total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums" data-testid="text-total-scans">
                {totalScans}
              </div>
              <p className="text-xs text-muted-foreground mt-1">All time</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Platform Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums" data-testid="text-total-revenue">
                ${totalRevenue.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Paid to users</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="users" className="space-y-4">
          <TabsList>
            <TabsTrigger value="users" data-testid="tab-users">Users</TabsTrigger>
            <TabsTrigger value="campaigns" data-testid="tab-campaigns">Campaigns</TabsTrigger>
            <TabsTrigger value="scans" data-testid="tab-scans">Recent Scans</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>All Users</CardTitle>
                <CardDescription>Manage platform users and advertisers</CardDescription>
              </CardHeader>
              <CardContent>
                {!users || users.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground">
                    No users found
                  </div>
                ) : (
                  <div className="space-y-2">
                    {users.map((user, index) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between rounded-lg border p-4"
                        data-testid={`user-item-${index}`}
                      >
                        <div className="space-y-1">
                          <div className="font-medium">{user.username}</div>
                          <div className="text-sm text-muted-foreground">{user.email}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-semibold font-mono tabular-nums">${user.balance}</div>
                            <div className="text-xs text-muted-foreground">Balance</div>
                          </div>
                          <Badge variant={user.role === "admin" ? "destructive" : user.role === "advertiser" ? "default" : "secondary"}>
                            {user.role}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="campaigns" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>All Campaigns</CardTitle>
                <CardDescription>Monitor all advertising campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                {!campaigns || campaigns.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground">
                    No campaigns found
                  </div>
                ) : (
                  <div className="space-y-2">
                    {campaigns.map((campaign, index) => (
                      <div
                        key={campaign.id}
                        className="flex items-center justify-between rounded-lg border p-4"
                        data-testid={`campaign-item-${index}`}
                      >
                        <div className="flex-1">
                          <div className="font-medium">{campaign.title}</div>
                          <div className="text-sm text-muted-foreground line-clamp-1">
                            {campaign.description}
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <div className="text-sm font-medium">${campaign.spent} / ${campaign.budget}</div>
                            <div className="text-xs text-muted-foreground">Spent / Budget</div>
                          </div>
                          <Badge variant={campaign.status === "active" ? "default" : "secondary"}>
                            {campaign.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scans" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Scans</CardTitle>
                <CardDescription>Latest QR code scans across all campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                {!scans || scans.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground">
                    No scans recorded yet
                  </div>
                ) : (
                  <div className="space-y-2">
                    {scans.slice(0, 20).map((scan, index) => (
                      <div
                        key={scan.id}
                        className="flex items-center justify-between rounded-lg border p-4"
                        data-testid={`scan-item-${index}`}
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <QrCode className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <div className="text-sm font-medium">Campaign Scan</div>
                            <div className="text-xs text-muted-foreground">
                              {new Date(scan.scannedAt).toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold font-mono tabular-nums text-chart-2">
                            +${scan.rewardAmount}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {scan.verified ? "Verified" : "Pending"}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
