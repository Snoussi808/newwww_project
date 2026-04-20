import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function SettingsPage() {
  const [profile, setProfile] = useState({ name: "Ahmed Hassan", email: "ahmed@university.edu" });

  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your account and preferences</p>
      </div>

      <div className="card-glow p-6 space-y-6">
        <h3 className="font-semibold text-foreground">Profile</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input className="bg-secondary border-border" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input className="bg-secondary border-border" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
          </div>
        </div>
        <Button variant="glow" onClick={() => toast.success("Profile updated!")}>Save Changes</Button>
      </div>

      <div className="card-glow p-6 space-y-6">
        <h3 className="font-semibold text-foreground">Notifications</h3>
        <div className="space-y-4">
          {[
            { label: "Email notifications", desc: "Receive match alerts via email", default: true },
            { label: "Processing updates", desc: "Get notified when video processing completes", default: true },
            { label: "Weekly reports", desc: "Receive weekly accuracy summaries", default: false },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <Switch defaultChecked={item.default} />
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-border" />

      <div className="card-glow p-6 border-destructive/30">
        <h3 className="font-semibold text-destructive mb-2">Danger Zone</h3>
        <p className="text-sm text-muted-foreground mb-4">Permanently delete your account and all associated data.</p>
        <Button variant="destructive">Delete Account</Button>
      </div>
    </div>
  );
}
