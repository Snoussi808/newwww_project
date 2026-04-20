import { Camera, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function LiveCameraPage() {
  const [active, setActive] = useState(false);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Live Camera Feed</h1>
        <p className="text-muted-foreground text-sm">Real-time gait recognition from connected cameras</p>
      </div>

      <div className="card-glow p-6">
        {!active ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Camera className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">No Active Camera</h3>
            <p className="text-sm text-muted-foreground mb-6">Connect to a surveillance camera to start real-time analysis</p>
            <Button variant="glow" size="lg" onClick={() => setActive(true)}>
              <Camera className="w-4 h-4 mr-2" /> Connect Camera
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                <span className="text-sm font-mono text-destructive">LIVE</span>
                <span className="text-sm text-muted-foreground">— Camera 01 (Main Corridor)</span>
              </div>
              <Button variant="destructive" size="sm" onClick={() => setActive(false)}>Disconnect</Button>
            </div>
            <div className="aspect-video bg-secondary rounded-xl border border-border flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-20" />
              <div className="text-center z-10">
                <ScanLine className="w-16 h-16 text-primary/30 mx-auto mb-3 animate-pulse" />
                <p className="text-muted-foreground text-sm">Analyzing gait patterns in real-time...</p>
                <p className="text-xs text-primary font-mono mt-2">Subjects detected: 3 | Identified: 2</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
