import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { QrCode, Wallet, TrendingUp, Smartphone, Shield, Zap } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Landing() {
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
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost" data-testid="button-login">
                Log In
              </Button>
            </Link>
            <Link href="/register">
              <Button data-testid="button-signup">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <h1 className="text-5xl font-bold tracking-tight lg:text-6xl">
              Turn Your Attention Into
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent"> Real Earnings</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Scan QR codes on advertisements and earn $0.25 per scan. Join thousands of users who are getting paid for their attention.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/register">
                <Button size="lg" className="h-14 px-8 text-base" data-testid="button-get-started">
                  Get Started
                </Button>
              </Link>
              <Link href="/register?role=advertiser">
                <Button size="lg" variant="outline" className="h-14 px-8 text-base" data-testid="button-for-advertisers">
                  For Advertisers
                </Button>
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold font-mono tabular-nums">$47.5K</div>
                <div className="mt-1 text-sm text-muted-foreground">Paid Out</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono tabular-nums">2.4M</div>
                <div className="mt-1 text-sm text-muted-foreground">Scans</div>
              </div>
              <div>
                <div className="text-3xl font-bold font-mono tabular-nums">15K+</div>
                <div className="mt-1 text-sm text-muted-foreground">Users</div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-chart-2/20 blur-3xl" />
              <Card className="relative p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm uppercase tracking-wide text-muted-foreground">Total Earnings</div>
                      <div className="mt-2 text-5xl font-bold font-mono tabular-nums">$47.50</div>
                    </div>
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                      <Wallet className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div>
                      <div className="text-xs text-muted-foreground">Today</div>
                      <div className="mt-1 text-lg font-semibold font-mono">12</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Pending</div>
                      <div className="mt-1 text-lg font-semibold font-mono">$3.00</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Week</div>
                      <div className="mt-1 text-lg font-semibold font-mono">84</div>
                    </div>
                  </div>
                  <Button className="w-full h-14 rounded-xl text-base" data-testid="button-scan-demo">
                    <QrCode className="mr-2 h-5 w-5" />
                    Scan New Ad
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold md:text-4xl">How It Works</h2>
            <p className="mt-4 text-lg text-muted-foreground">Three simple steps to start earning</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <Card className="p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Smartphone className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Scan QR Codes</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Find advertisements with QR codes and scan them using our mobile-friendly app
              </p>
            </Card>
            <Card className="p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chart-2/10">
                <Wallet className="h-7 w-7 text-chart-2" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Earn Rewards</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Receive $0.25 instantly for each verified scan, added directly to your wallet
              </p>
            </Card>
            <Card className="p-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chart-4/10">
                <TrendingUp className="h-7 w-7 text-chart-4" />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Withdraw Earnings</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Cash out your earnings anytime once you reach the minimum threshold
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* For Advertisers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold md:text-4xl">For Advertisers</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Create engaging campaigns and track real-time engagement metrics. Pay only for verified attention.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <QrCode className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">Instant QR Generation</div>
                    <div className="mt-1 text-sm text-muted-foreground">Create unique QR codes for each campaign automatically</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-chart-2/10">
                    <Shield className="h-6 w-6 text-chart-2" />
                  </div>
                  <div>
                    <div className="font-semibold">Fraud Prevention</div>
                    <div className="mt-1 text-sm text-muted-foreground">Advanced verification prevents duplicate scans and fraud</div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-chart-3/10">
                    <Zap className="h-6 w-6 text-chart-3" />
                  </div>
                  <div>
                    <div className="font-semibold">Real-Time Analytics</div>
                    <div className="mt-1 text-sm text-muted-foreground">Track engagement, ROI, and campaign performance live</div>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Link href="/register?role=advertiser">
                  <Button size="lg" className="h-14 px-8" data-testid="button-create-campaign">
                    Create Campaign
                  </Button>
                </Link>
              </div>
            </div>
            <div className="grid gap-4">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-muted-foreground">Campaign Performance</div>
                  <div className="text-xs uppercase tracking-wide text-chart-2">+24%</div>
                </div>
                <div className="mt-4 text-3xl font-bold font-mono tabular-nums">8,472</div>
                <div className="mt-1 text-sm text-muted-foreground">Total Scans This Month</div>
              </Card>
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="p-6">
                  <div className="text-sm font-medium text-muted-foreground">Active Campaigns</div>
                  <div className="mt-2 text-2xl font-bold font-mono tabular-nums">24</div>
                </Card>
                <Card className="p-6">
                  <div className="text-sm font-medium text-muted-foreground">Avg. Engagement</div>
                  <div className="mt-2 text-2xl font-bold font-mono tabular-nums">94%</div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <QrCode className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">Paid Attention</span>
            </div>
            <div className="text-sm text-muted-foreground">
              © 2025 Paid Attention. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
