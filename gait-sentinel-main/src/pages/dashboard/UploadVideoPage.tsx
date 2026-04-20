import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Video, ScanLine, Brain, ShieldCheck, CheckCircle, User, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const aiSteps = [
  { icon: ScanLine, label: "Silhouette Extraction", duration: 2000 },
  { icon: Video, label: "GEI Generation", duration: 1500 },
  { icon: Brain, label: "Feature Extraction", duration: 2500 },
  { icon: ShieldCheck, label: "Matching & Identification", duration: 2000 },
];

export default function UploadVideoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [complete, setComplete] = useState(false);
  const [liveActive, setLiveActive] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) setFile(f);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const startProcessing = () => {
    setProcessing(true);
    setCurrentStep(0);
    let step = 0;
    const runStep = () => {
      if (step < aiSteps.length - 1) {
        setTimeout(() => {
          step++;
          setCurrentStep(step);
          runStep();
        }, aiSteps[step].duration);
      } else {
        setTimeout(() => {
          setProcessing(false);
          setComplete(true);
        }, aiSteps[step].duration);
      }
    };
    runStep();
  };

  const reset = () => {
    setFile(null);
    setProcessing(false);
    setCurrentStep(-1);
    setComplete(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Upload & Analyze</h1>
        <p className="text-muted-foreground text-sm">Upload surveillance footage or use live camera for gait analysis</p>
      </div>

      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList className="bg-secondary">
          <TabsTrigger value="upload"><Upload className="w-4 h-4 mr-2" /> Upload Video</TabsTrigger>
          <TabsTrigger value="live"><Camera className="w-4 h-4 mr-2" /> Live Camera</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-6">
          {!processing && !complete && (
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="card-glow p-12 text-center border-2 border-dashed border-border hover:border-primary/40 transition-colors cursor-pointer"
              onClick={() => document.getElementById("file-input")?.click()}
            >
              <input id="file-input" type="file" accept="video/*" className="hidden" onChange={handleFileSelect} />
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Drag & drop video file here</h3>
              <p className="text-sm text-muted-foreground mb-4">or click to browse • MP4, AVI, MOV supported</p>
              {file && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm">
                  <Video className="w-4 h-4" /> {file.name}
                </div>
              )}
            </div>
          )}

          {file && !processing && !complete && (
            <div className="flex justify-center">
              <Button variant="glow" size="lg" onClick={startProcessing}>Start AI Analysis</Button>
            </div>
          )}

          {/* Processing Steps */}
          <AnimatePresence>
            {processing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card-glow p-8">
                <h3 className="font-semibold text-foreground text-center mb-8">Processing Video...</h3>
                <div className="max-w-lg mx-auto space-y-4">
                  {aiSteps.map((step, i) => (
                    <div key={step.label} className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                        i < currentStep ? "bg-success/20" :
                        i === currentStep ? "bg-primary/20 animate-pulse" :
                        "bg-secondary"
                      }`}>
                        {i < currentStep ? (
                          <CheckCircle className="w-5 h-5 text-success" />
                        ) : (
                          <step.icon className={`w-5 h-5 ${i === currentStep ? "text-primary" : "text-muted-foreground"}`} />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${
                          i <= currentStep ? "text-foreground" : "text-muted-foreground"
                        }`}>{step.label}</p>
                        {i === currentStep && (
                          <Progress value={65} className="h-1 mt-2" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result */}
          <AnimatePresence>
            {complete && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card-glow p-8 max-w-xl mx-auto">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-success" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Match Found!</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary">
                    <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                      <User className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Subject #412 — Ahmed Hassan</p>
                      <p className="text-sm text-muted-foreground">Registered: 2025-11-03</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-secondary text-center">
                      <p className="text-xs text-muted-foreground mb-1">Similarity Score</p>
                      <p className="text-2xl font-bold text-primary font-mono">0.947</p>
                      <p className="text-xs text-muted-foreground">Cosine Similarity</p>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary text-center">
                      <p className="text-xs text-muted-foreground mb-1">Rank-1 Match</p>
                      <p className="text-2xl font-bold text-success">✓ Yes</p>
                      <p className="text-xs text-muted-foreground">Highest Confidence</p>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button variant="glow" className="flex-1" asChild>
                      <a href="/dashboard/profiles">View Gait Profile</a>
                    </Button>
                    <Button variant="outline-glow" className="flex-1" onClick={reset}>Upload Another</Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </TabsContent>

        <TabsContent value="live" className="space-y-6">
          <div className="card-glow p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Camera className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Live Camera Feed</h3>
            <p className="text-sm text-muted-foreground mb-6">Connect to a surveillance camera for real-time gait recognition</p>

            {!liveActive ? (
              <Button variant="glow" size="lg" onClick={() => setLiveActive(true)}>
                <Camera className="w-4 h-4 mr-2" /> Start Live Feed
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="aspect-video bg-secondary rounded-xl border border-border flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-grid-pattern opacity-20" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
                    <span className="text-xs font-mono text-destructive">LIVE</span>
                  </div>
                  <div className="text-center z-10">
                    <ScanLine className="w-12 h-12 text-primary/40 mx-auto mb-2 animate-pulse" />
                    <p className="text-sm text-muted-foreground">Camera feed active — analyzing gait patterns...</p>
                  </div>
                </div>
                <Button variant="destructive" onClick={() => setLiveActive(false)}>Stop Feed</Button>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
