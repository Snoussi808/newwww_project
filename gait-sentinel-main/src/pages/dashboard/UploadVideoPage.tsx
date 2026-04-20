import { useState } from "react";
import { Camera, CheckCircle, Upload, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { gaitAPI } from "@/lib/api";
import { toast } from "sonner";

type UploadResult = {
  _id: string;
  file_name: string;
  status: string;
  condition: string;
  createdAt: string;
};

export default function UploadVideoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState<"normal" | "bag" | "coat">("normal");
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [liveActive, setLiveActive] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const selected = e.dataTransfer.files[0];
    if (selected) setFile(selected);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const startUpload = async () => {
    if (!file) {
      toast.error("Please select a video file first");
      return;
    }

    const payload = new FormData();
    payload.append("video", file);
    payload.append("description", description);
    payload.append("condition", condition);

    setUploading(true);
    setResult(null);
    try {
      const response = await gaitAPI.uploadVideo(payload);
      setResult(response.data);
      toast.success("Video uploaded successfully. Analysis started in backend.");
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.response?.data?.error || "Upload failed";
      toast.error(message);
    } finally {
      setUploading(false);
    }
  };

  const reset = () => {
    setFile(null);
    setDescription("");
    setCondition("normal");
    setResult(null);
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
          {!result && (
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
              <p className="text-sm text-muted-foreground mb-4">or click to browse - MP4, AVI, MOV supported</p>
              {file && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm">
                  <Video className="w-4 h-4" /> {file.name}
                </div>
              )}
            </div>
          )}

          {!result && (
            <div className="card-glow p-6 space-y-4">
              <div>
                <label className="text-sm text-muted-foreground">Description</label>
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1 w-full bg-secondary border border-border rounded-md px-3 py-2 text-sm"
                  placeholder="Optional notes about the sample"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Condition</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as "normal" | "bag" | "coat")}
                  className="mt-1 w-full bg-secondary border border-border rounded-md px-3 py-2 text-sm"
                >
                  <option value="normal">Normal</option>
                  <option value="bag">Bag</option>
                  <option value="coat">Coat</option>
                </select>
              </div>
              <div className="flex justify-center">
                <Button variant="glow" size="lg" onClick={startUpload} disabled={uploading}>
                  {uploading ? "Uploading..." : "Upload To Backend"}
                </Button>
              </div>
            </div>
          )}

          {result && (
            <div className="card-glow p-8 max-w-xl mx-auto">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Upload Completed</h3>
                <p className="text-sm text-muted-foreground mt-2">Backend accepted the video and started analysis pipeline.</p>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Profile ID</span>
                  <span className="text-foreground font-mono">{result._id}</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">File</span>
                  <span className="text-foreground">{result.file_name}</span>
                </div>
                <div className="flex justify-between border-b border-border/50 pb-2">
                  <span className="text-muted-foreground">Condition</span>
                  <span className="text-foreground">{result.condition}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-primary">{result.status}</span>
                </div>
              </div>
              <div className="flex gap-3 pt-6">
                <Button variant="glow" className="flex-1" asChild>
                  <a href="/dashboard/profiles">View Profiles</a>
                </Button>
                <Button variant="outline-glow" className="flex-1" onClick={reset}>Upload Another</Button>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="live" className="space-y-6">
          <div className="card-glow p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Camera className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Live Camera Feed</h3>
            <p className="text-sm text-muted-foreground mb-6">Camera integration is UI-only in this version.</p>
            {!liveActive ? (
              <Button variant="glow" size="lg" onClick={() => setLiveActive(true)}>
                <Camera className="w-4 h-4 mr-2" /> Start Live Feed
              </Button>
            ) : (
              <Button variant="destructive" onClick={() => setLiveActive(false)}>Stop Feed</Button>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

