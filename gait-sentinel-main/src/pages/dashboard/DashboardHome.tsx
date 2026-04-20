import { motion } from "framer-motion";
import { Users, Video, Target, Activity, Upload, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const stats = [
  { icon: Users, label: "Total Subjects", value: "1,247", change: "+12%", color: "text-primary" },
  { icon: Video, label: "Processed Videos", value: "3,891", change: "+8%", color: "text-accent" },
  { icon: Target, label: "Recognition Accuracy", value: "94.7%", change: "+2.3%", color: "text-success" },
  { icon: Activity, label: "Active Sessions", value: "23", change: "+5", color: "text-warning" },
];

const recentUploads = [
  { id: "VID-001", name: "corridor_cam_03.mp4", date: "2026-03-22", status: "Completed", match: "Subject #412" },
  { id: "VID-002", name: "entrance_north.avi", date: "2026-03-22", status: "Processing", match: "—" },
  { id: "VID-003", name: "parking_lot_07.mp4", date: "2026-03-21", status: "Completed", match: "Subject #089" },
  { id: "VID-004", name: "lobby_cam_01.mp4", date: "2026-03-21", status: "Completed", match: "Subject #235" },
  { id: "VID-005", name: "hallway_west.avi", date: "2026-03-20", status: "Failed", match: "—" },
];

const chartData = [
  { day: "Mon", recognized: 45, unrecognized: 8 },
  { day: "Tue", recognized: 52, unrecognized: 5 },
  { day: "Wed", recognized: 38, unrecognized: 12 },
  { day: "Thu", recognized: 61, unrecognized: 7 },
  { day: "Fri", recognized: 55, unrecognized: 9 },
  { day: "Sat", recognized: 30, unrecognized: 4 },
  { day: "Sun", recognized: 22, unrecognized: 3 },
];

export default function DashboardHome() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground text-sm">Overview of gait recognition system</p>
        </div>
        <Button variant="glow" asChild>
          <Link to="/dashboard/upload"><Upload className="w-4 h-4 mr-2" /> Quick Upload</Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card-glow p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <span className="text-xs font-mono text-success">{s.change}</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Chart */}
        <div className="lg:col-span-3 card-glow p-6">
          <h3 className="font-semibold text-foreground mb-4">Recognition Activity</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
              <XAxis dataKey="day" stroke="hsl(215 20% 55%)" fontSize={12} />
              <YAxis stroke="hsl(215 20% 55%)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: "hsl(222 44% 9%)", border: "1px solid hsl(222 30% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
              <Bar dataKey="recognized" fill="hsl(192 95% 55%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="unrecognized" fill="hsl(222 30% 25%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Uploads */}
        <div className="lg:col-span-2 card-glow p-6">
          <h3 className="font-semibold text-foreground mb-4">Recent Uploads</h3>
          <div className="space-y-3">
            {recentUploads.slice(0, 4).map((u) => (
              <div key={u.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-foreground">{u.name}</p>
                  <p className="text-xs text-muted-foreground">{u.date}</p>
                </div>
                <span className={`text-xs font-mono px-2 py-1 rounded-full ${
                  u.status === "Completed" ? "bg-success/10 text-success" :
                  u.status === "Processing" ? "bg-primary/10 text-primary" :
                  "bg-destructive/10 text-destructive"
                }`}>{u.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Table */}
      <div className="card-glow p-6">
        <h3 className="font-semibold text-foreground mb-4">All Recent Uploads</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="text-left py-3 font-medium">ID</th>
                <th className="text-left py-3 font-medium">File Name</th>
                <th className="text-left py-3 font-medium">Date</th>
                <th className="text-left py-3 font-medium">Status</th>
                <th className="text-left py-3 font-medium">Match</th>
                <th className="text-right py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {recentUploads.map((u) => (
                <tr key={u.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="py-3 font-mono text-primary text-xs">{u.id}</td>
                  <td className="py-3 text-foreground">{u.name}</td>
                  <td className="py-3 text-muted-foreground">{u.date}</td>
                  <td className="py-3">
                    <span className={`text-xs font-mono px-2 py-1 rounded-full ${
                      u.status === "Completed" ? "bg-success/10 text-success" :
                      u.status === "Processing" ? "bg-primary/10 text-primary" :
                      "bg-destructive/10 text-destructive"
                    }`}>{u.status}</span>
                  </td>
                  <td className="py-3 text-foreground">{u.match}</td>
                  <td className="py-3 text-right">
                    <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
