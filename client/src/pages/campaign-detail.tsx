import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, QrCode } from "lucide-react";
import type { Campaign } from "@shared/schema";

export default function CampaignDetail() {
  const [, params] = useRoute("/advertiser/campaigns/:id");
  const [, setLocation] = useLocation();
  const campaignId = params?.id;

  const { data: campaign, isLoading } = useQuery<Campaign>({
    queryKey: ["/api/campaigns", campaignId],
    enabled: !!campaignId,
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Campaign not found</h2>
          <Button className="mt-4" onClick={() => setLocation("/advertiser")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const downloadQR = () => {
    if (campaign.qrCodeImageUrl) {
      const link = document.createElement('a');
      link.href = campaign.qrCodeImageUrl;
      link.download = `qr-${campaign.title}.png`;
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/advertiser")}
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back
          </Button>
          <h1 className="text-xl font-semibold">Campaign Details</h1>
          <div className="w-20" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Campaign Header */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{campaign.title}</CardTitle>
                  <CardDescription className="mt-2">{campaign.description}</CardDescription>
                </div>
                <Badge variant={campaign.status === "active" ? "default" : "secondary"}>
                  {campaign.status}
                </Badge>
              </div>
            </CardHeader>
            {campaign.imageUrl && (
              <CardContent>
                <div className="aspect-video w-full overflow-hidden rounded-lg">
                  <img
                    src={campaign.imageUrl}
                    alt={campaign.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </CardContent>
            )}
          </Card>

          {/* QR Code */}
          <Card>
            <CardHeader>
              <CardTitle>QR Code</CardTitle>
              <CardDescription>Download and display this QR code on your advertisements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center gap-4">
                {campaign.qrCodeImageUrl ? (
                  <div className="rounded-lg border p-8 bg-white">
                    <img
                      src={campaign.qrCodeImageUrl}
                      alt="Campaign QR Code"
                      className="h-64 w-64"
                    />
                  </div>
                ) : (
                  <div className="flex h-64 w-64 items-center justify-center rounded-lg border bg-muted">
                    <QrCode className="h-32 w-32 text-muted-foreground" />
                  </div>
                )}
                <Button onClick={downloadQR} data-testid="button-download-qr">
                  <Download className="mr-2 h-4 w-4" />
                  Download QR Code
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Campaign Stats */}
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Budget & Spending</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">Total Budget</div>
                  <div className="text-2xl font-bold font-mono tabular-nums">${campaign.budget}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Amount Spent</div>
                  <div className="text-2xl font-bold font-mono tabular-nums">${campaign.spent}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Remaining</div>
                  <div className="text-2xl font-bold font-mono tabular-nums">
                    ${(parseFloat(campaign.budget) - parseFloat(campaign.spent)).toFixed(2)}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Campaign Duration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground">Start Date</div>
                  <div className="text-lg font-semibold">
                    {new Date(campaign.startDate).toLocaleDateString()}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">End Date</div>
                  <div className="text-lg font-semibold">
                    {new Date(campaign.endDate).toLocaleDateString()}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Reward Per Scan</div>
                  <div className="text-lg font-semibold font-mono tabular-nums">
                    ${campaign.rewardAmount}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
