import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { QrCode, LogOut, Plus, TrendingUp, DollarSign, Eye, BarChart3 } from "lucide-react";

interface CampaignWithStats {
  id: string;
  advertiserId: string;
  title: string;
  description: string;
  imageUrl: string | null;
  qrCodeData: string;
  qrCodeImageUrl: string | null;
  rewardAmount: string;
  budget: string;
  spent: string;
  status: string;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  scanCount: number;
}

export default function AdvertiserDashboard() {
  const { user, logout } = useAuth();

  const { data: campaigns } = useQuery<CampaignWithStats[]>({
    queryKey: ["/api/advertiser/campaigns"],
  });

  const activeCampaigns = campaigns?.filter(c => c.status === "active") || [];
  const totalSpent = campaigns?.reduce((sum, c) => sum + parseFloat(c.spent), 0) || 0;
  const totalScans = campaigns?.reduce((sum, c) => sum + c.scanCount, 0) || 0;
  const avgEngagement = campaigns && campaigns.length > 0 
    ? (campaigns.filter(c => c.scanCount > 0).length / campaigns.length * 100).toFixed(0)
    : 0;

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
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Advertiser Dashboard</h1>
            <p className="mt-1 text-muted-foreground">Manage your campaigns and track performance</p>
          </div>
          <Link href="/advertiser/campaigns/new">
            <Button size="lg" data-testid="button-create-campaign">
              <Plus className="mr-2 h-5 w-5" />
              Create Campaign
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums" data-testid="text-total-campaigns">
                {campaigns?.length || 0}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{activeCampaigns.length} active</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Scans</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums" data-testid="text-total-scans">
                {totalScans}
              </div>
              <p className="text-xs text-muted-foreground mt-1">All campaigns</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums" data-testid="text-total-spent">
                ${totalSpent.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Campaign rewards</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Campaign Engagement</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-mono tabular-nums">{avgEngagement}%</div>
              <p className="text-xs text-muted-foreground mt-1">With scans</p>
            </CardContent>
          </Card>
        </div>

        {/* Campaigns List */}
        <Card>
          <CardHeader>
            <CardTitle>Your Campaigns</CardTitle>
            <CardDescription>View and manage all your advertising campaigns</CardDescription>
          </CardHeader>
          <CardContent>
            {!campaigns || campaigns.length === 0 ? (
              <div className="py-12 text-center">
                <BarChart3 className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
                <h3 className="mt-4 text-lg font-semibold">No campaigns yet</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Create your first campaign to start engaging with users
                </p>
                <Link href="/advertiser/campaigns/new">
                  <Button className="mt-6" data-testid="button-create-first">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Your First Campaign
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {campaigns.map((campaign) => (
                  <Card key={campaign.id} className="hover-elevate" data-testid={`campaign-card-${campaign.id}`}>
                    {campaign.imageUrl && (
                      <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                        <img
                          src={campaign.imageUrl}
                          alt={campaign.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-lg">{campaign.title}</CardTitle>
                        <Badge
                          variant={campaign.status === "active" ? "default" : "secondary"}
                          data-testid={`badge-status-${campaign.id}`}
                        >
                          {campaign.status}
                        </Badge>
                      </div>
                      <CardDescription className="line-clamp-2">
                        {campaign.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                        <div>
                          <div className="text-muted-foreground">Scans</div>
                          <div className="font-semibold font-mono tabular-nums text-lg">{campaign.scanCount}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">Spent</div>
                          <div className="font-semibold font-mono tabular-nums">${campaign.spent}</div>
                        </div>
                      </div>
                      <div className="pt-4 border-t">
                        <div className="flex justify-between text-xs text-muted-foreground mb-2">
                          <span>Budget Used</span>
                          <span>{((parseFloat(campaign.spent) / parseFloat(campaign.budget)) * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all"
                            style={{ width: `${Math.min((parseFloat(campaign.spent) / parseFloat(campaign.budget)) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Link href={`/advertiser/campaigns/${campaign.id}`} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full" data-testid={`button-view-${campaign.id}`}>
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
