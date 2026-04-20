import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const subjects = [
  { id: "GID-001", name: "Ahmed Hassan", angles: "0°, 36°, 54°, 90°", conditions: ["Normal", "Bag"], geiCount: 4, lastSeen: "2026-03-22" },
  { id: "GID-002", name: "Sarah Chen", angles: "0°, 18°, 90°, 126°, 180°", conditions: ["Normal", "Coat"], geiCount: 5, lastSeen: "2026-03-21" },
  { id: "GID-003", name: "Omar Ali", angles: "0°, 54°, 90°", conditions: ["Normal"], geiCount: 3, lastSeen: "2026-03-20" },
  { id: "GID-004", name: "Fatima Noor", angles: "0°, 36°, 72°, 90°, 108°, 144°, 180°", conditions: ["Normal", "Bag", "Coat"], geiCount: 7, lastSeen: "2026-03-19" },
  { id: "GID-005", name: "Yuki Tanaka", angles: "0°, 90°, 180°", conditions: ["Normal", "Bag"], geiCount: 3, lastSeen: "2026-03-18" },
  { id: "GID-006", name: "John Smith", angles: "0°, 36°, 54°, 90°, 126°", conditions: ["Normal", "Coat"], geiCount: 5, lastSeen: "2026-03-17" },
  { id: "GID-007", name: "Maria Garcia", angles: "0°, 18°, 54°, 90°", conditions: ["Normal"], geiCount: 4, lastSeen: "2026-03-16" },
  { id: "GID-008", name: "Li Wei", angles: "0°, 36°, 90°, 144°, 180°", conditions: ["Normal", "Bag", "Coat"], geiCount: 5, lastSeen: "2026-03-15" },
];

const conditionColors: Record<string, string> = {
  Normal: "bg-success/10 text-success border-success/20",
  Bag: "bg-primary/10 text-primary border-primary/20",
  Coat: "bg-warning/10 text-warning border-warning/20",
};

export default function GalleryDatabasePage() {
  const [search, setSearch] = useState("");
  const filtered = subjects.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Gallery Database</h1>
          <p className="text-muted-foreground text-sm">{subjects.length} registered subjects in the system</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search subjects..." className="pl-10 bg-secondary border-border w-64" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Button variant="outline-glow" size="icon"><Filter className="w-4 h-4" /></Button>
        </div>
      </div>

      <div className="card-glow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">ID</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">View Angles</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Conditions</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">GEI Count</th>
                <th className="text-left py-3 px-4 font-medium text-muted-foreground">Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors cursor-pointer">
                  <td className="py-3 px-4 font-mono text-primary text-xs">{s.id}</td>
                  <td className="py-3 px-4 text-foreground font-medium">{s.name}</td>
                  <td className="py-3 px-4 text-muted-foreground text-xs font-mono">{s.angles}</td>
                  <td className="py-3 px-4">
                    <div className="flex gap-1.5 flex-wrap">
                      {s.conditions.map((c) => (
                        <Badge key={c} variant="outline" className={conditionColors[c]}>{c}</Badge>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-foreground font-mono">{s.geiCount}</td>
                  <td className="py-3 px-4 text-muted-foreground">{s.lastSeen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
