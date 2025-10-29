import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Html5Qrcode } from "html5-qrcode";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { QrCode, CheckCircle2, ArrowLeft, Camera, X } from "lucide-react";

export default function Scan() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [qrData, setQrData] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [earnedAmount, setEarnedAmount] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const scannerRef = useRef<Html5Qrcode | null>(null);

  const scanMutation = useMutation({
    mutationFn: async (qrCodeData: string) => {
      return await apiRequest("POST", "/api/scans/verify", { qrCodeData });
    },
    onSuccess: (data) => {
      setEarnedAmount(data.rewardAmount);
      setShowSuccess(true);
      
      // Stop camera if scanning
      if (scannerRef.current && isCameraReady) {
        scannerRef.current.stop().catch(console.error);
      }
      setIsScanning(false);
      setIsCameraReady(false);
      
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ["/api/user/profile"] });
      queryClient.invalidateQueries({ queryKey: ["/api/user/scans"] });
      
      // Auto redirect after 3 seconds
      setTimeout(() => {
        setLocation("/dashboard");
      }, 3000);
    },
    onError: (error: any) => {
      // Stop scanning on error
      if (scannerRef.current && isCameraReady) {
        scannerRef.current.stop().catch(console.error);
      }
      setIsScanning(false);
      setIsCameraReady(false);
      
      toast({
        variant: "destructive",
        title: "Scan failed",
        description: error.message || "Invalid or already scanned QR code",
      });
    },
  });

  const startScanning = async () => {
    setCameraError("");
    setIsScanning(true);
    
    // Wait for next tick to ensure DOM element is rendered
    setTimeout(async () => {
      try {
        // Initialize scanner
        scannerRef.current = new Html5Qrcode("qr-reader");

        // Start camera
        await scannerRef.current.start(
          { facingMode: "environment" }, // Use back camera
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText) => {
            // Success callback - QR code detected
            scanMutation.mutate(decodedText);
          },
          (errorMessage) => {
            // Error callback - ignore scanning errors
          }
        );

        setIsCameraReady(true);
      } catch (error: any) {
        setCameraError(error.message || "Failed to access camera");
        setIsScanning(false);
        toast({
          variant: "destructive",
          title: "Camera Error",
          description: "Please allow camera access to scan QR codes",
        });
      }
    }, 100);
  };

  const stopScanning = async () => {
    if (scannerRef.current && isCameraReady) {
      try {
        await scannerRef.current.stop();
        scannerRef.current = null;
      } catch (error) {
        console.error("Failed to stop scanner:", error);
      }
    }
    setIsScanning(false);
    setIsCameraReady(false);
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (scannerRef.current && isCameraReady) {
        scannerRef.current.stop().catch(console.error);
      }
    };
  }, [isCameraReady]);

  const handleManualScan = () => {
    if (!qrData.trim()) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please enter a QR code",
      });
      return;
    }
    scanMutation.mutate(qrData);
  };

  if (showSuccess) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardContent className="p-12 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-chart-2/10">
              <CheckCircle2 className="h-12 w-12 text-chart-2" />
            </div>
            <h2 className="mt-6 text-3xl font-bold">Scan Verified!</h2>
            <div className="mt-6 text-6xl font-bold font-mono tabular-nums text-chart-2">
              +${earnedAmount}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Added to your wallet</p>
            <p className="mt-6 text-muted-foreground">
              Redirecting you back to dashboard...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Button
            variant="ghost"
            onClick={() => {
              stopScanning();
              setLocation("/dashboard");
            }}
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back
          </Button>
          <h1 className="text-xl font-semibold">Scan Advertisement</h1>
          <div className="w-20" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-2xl">
          {/* Scanner Interface */}
          <Card className="mb-6">
            <CardContent className="p-8">
              {!isScanning ? (
                <div className="text-center">
                  <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-2xl bg-primary/10">
                    <Camera className="h-16 w-16 text-primary" />
                  </div>
                  <h2 className="mt-6 text-2xl font-bold">Scan QR Code</h2>
                  <p className="mt-2 text-muted-foreground">
                    Point your camera at the QR code on an advertisement
                  </p>
                  <Button
                    onClick={startScanning}
                    size="lg"
                    className="mt-6 h-14 px-12 rounded-xl"
                    data-testid="button-start-scan"
                  >
                    <Camera className="mr-2 h-5 w-5" />
                    Start Camera
                  </Button>
                  {cameraError && (
                    <p className="mt-4 text-sm text-destructive">{cameraError}</p>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Scanning...</h3>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={stopScanning}
                      data-testid="button-stop-scan"
                    >
                      <X className="h-5 w-5" />
                    </Button>
                  </div>
                  <div 
                    id="qr-reader"
                    className="rounded-lg overflow-hidden bg-black"
                  />
                  <p className="text-center text-sm text-muted-foreground">
                    Position the QR code within the frame
                  </p>
                </div>
              )}

              <div className="mt-8 space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or enter manually</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter QR code data"
                    value={qrData}
                    onChange={(e) => setQrData(e.target.value)}
                    data-testid="input-qr-code"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleManualScan();
                      }
                    }}
                  />
                  <Button
                    onClick={handleManualScan}
                    disabled={scanMutation.isPending}
                    data-testid="button-verify"
                  >
                    {scanMutation.isPending ? "Verifying..." : "Verify"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">How to scan:</h3>
              <ol className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    1
                  </span>
                  <span>Find an advertisement with a Paid Attention QR code</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    2
                  </span>
                  <span>Click "Start Camera" and allow camera access when prompted</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    3
                  </span>
                  <span>Position your camera to clearly capture the QR code within the frame</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    4
                  </span>
                  <span>Wait for automatic verification and earn $0.25 instantly</span>
                </li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
