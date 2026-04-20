import { motion } from "framer-motion";
import { User, Brain, Target, BarChart3 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const bodyParts = [
  { name: "Head", confidence: 92 },
  { name: "Chest", confidence: 88 },
  { name: "Waist", confidence: 95 },
  { name: "Thigh", confidence: 91 },
  { name: "Leg", confidence: 87 },
];

const matchHistory = [
  { date: "2026-03-22", score: 0.947, source: "corridor_cam_03.mp4" },
  { date: "2026-03-18", score: 0.921, source: "entrance_north.avi" },
  { date: "2026-03-14", score: 0.934, source: "lobby_cam_01.mp4" },
  { date: "2026-03-10", score: 0.889, source: "parking_lot_02.mp4" },
];

export default function GaitProfilePage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Gait Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-glow p-6">
          <div className="text-center mb-6">
            <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <User className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Subject #412</h2>
            <p className="text-sm text-muted-foreground">Ahmed Hassan</p>
            <p className="text-xs font-mono text-primary mt-1">ID: GID-2025-0412</p>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-border/50">
              <span className="text-muted-foreground">Registered</span>
              <span className="text-foreground">2025-11-03</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border/50">
              <span className="text-muted-foreground">Gallery Angles</span>
              <span className="text-foreground">0°, 36°, 54°, 90°</span>
            </div>
            <div className="flex justify-between py-2 border-b border-border/50">
              <span className="text-muted-foreground">Conditions</span>
              <span className="text-foreground">Normal, Bag</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-muted-foreground">Total Matches</span>
              <span className="text-primary font-mono">47</span>
            </div>
          </div>
        </motion.div>

        {/* GEI & Features */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="card-glow p-6 space-y-6">
          <div>
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <Brain className="w-4 h-4 text-primary" /> GEI Preview
            </h3>
            <div className="aspect-square bg-secondary rounded-xl border border-border flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-32 mx-auto mb-2 rounded-lg bg-primary/10 border border-primary/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent" />
                </div>
                <p className="text-xs text-muted-foreground">Gait Energy Image</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-3">Feature Vector</h3>
            <div className="p-3 rounded-lg bg-secondary font-mono text-xs text-muted-foreground break-all leading-relaxed">
              [0.234, 0.891, 0.456, 0.123, 0.789, 0.567, 0.345, 0.912, 0.678, 0.234, 0.556, 0.801, ...]
            </div>
            <p className="text-xs text-muted-foreground mt-2">256-dimensional feature vector</p>
          </div>
        </motion.div>

        {/* Body Part Segmentation */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="card-glow p-6 space-y-6">
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" /> Part-Based Segmentation
            </h3>
            <div className="space-y-4">
              {bodyParts.map((part) => (
                <div key={part.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-foreground">{part.name}</span>
                    <span className="font-mono text-primary">{part.confidence}%</span>
                  </div>
                  <Progress value={part.confidence} className="h-2" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" /> Match History
            </h3>
            <div className="space-y-2">
              {matchHistory.map((m) => (
                <div key={m.date} className="flex items-center justify-between p-2.5 rounded-lg bg-secondary text-sm">
                  <div>
                    <p className="text-foreground">{m.source}</p>
                    <p className="text-xs text-muted-foreground">{m.date}</p>
                  </div>
                  <span className="font-mono text-primary">{m.score}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
