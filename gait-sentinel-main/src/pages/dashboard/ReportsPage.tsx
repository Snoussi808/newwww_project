import { motion } from "framer-motion";
import { Download, Target, BarChart3, PieChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const accuracyData = [
  { angle: "0°", rank1: 96, rank5: 99 },
  { angle: "18°", rank1: 94, rank5: 98 },
  { angle: "36°", rank1: 92, rank5: 97 },
  { angle: "54°", rank1: 95, rank5: 99 },
  { angle: "72°", rank1: 91, rank5: 96 },
  { angle: "90°", rank1: 97, rank5: 99 },
  { angle: "108°", rank1: 93, rank5: 97 },
  { angle: "126°", rank1: 90, rank5: 95 },
  { angle: "144°", rank1: 88, rank5: 94 },
  { angle: "162°", rank1: 86, rank5: 93 },
  { angle: "180°", rank1: 95, rank5: 98 },
];

const conditionData = [
  { condition: "Normal", accuracy: 96.2, samples: 4820 },
  { condition: "Bag", accuracy: 91.5, samples: 2340 },
  { condition: "Coat", accuracy: 87.3, samples: 1890 },
];

const trendData = [
  { month: "Oct", accuracy: 89.2 },
  { month: "Nov", accuracy: 91.5 },
  { month: "Dec", accuracy: 92.8 },
  { month: "Jan", accuracy: 93.1 },
  { month: "Feb", accuracy: 94.0 },
  { month: "Mar", accuracy: 94.7 },
];

const tooltipStyle = {
  backgroundColor: "hsl(222 44% 9%)",
  border: "1px solid hsl(222 30% 18%)",
  borderRadius: 8,
  color: "hsl(210 40% 95%)",
};

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground text-sm">Detailed accuracy metrics and system performance</p>
        </div>
        <Button variant="glow"><Download className="w-4 h-4 mr-2" /> Download Report</Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Target, label: "Overall Rank-1 Accuracy", value: "94.7%", sub: "Across all conditions" },
          { icon: BarChart3, label: "Dataset Size", value: "9,050", sub: "Total GEI samples" },
          { icon: PieChart, label: "Best View Angle", value: "90°", sub: "97% accuracy" },
        ].map((card, i) => (
          <motion.div key={card.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card-glow p-5">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <card.icon className="w-5 h-5 text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">{card.value}</p>
            <p className="text-sm text-foreground font-medium">{card.label}</p>
            <p className="text-xs text-muted-foreground">{card.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rank-1 by Angle */}
        <div className="card-glow p-6">
          <h3 className="font-semibold text-foreground mb-4">Rank-1 Accuracy by View Angle</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={accuracyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
              <XAxis dataKey="angle" stroke="hsl(215 20% 55%)" fontSize={11} />
              <YAxis stroke="hsl(215 20% 55%)" fontSize={11} domain={[80, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="rank1" fill="hsl(192 95% 55%)" radius={[3, 3, 0, 0]} name="Rank-1" />
              <Bar dataKey="rank5" fill="hsl(192 95% 55% / 0.3)" radius={[3, 3, 0, 0]} name="Rank-5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Accuracy Trend */}
        <div className="card-glow p-6">
          <h3 className="font-semibold text-foreground mb-4">Accuracy Trend Over Time</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
              <XAxis dataKey="month" stroke="hsl(215 20% 55%)" fontSize={11} />
              <YAxis stroke="hsl(215 20% 55%)" fontSize={11} domain={[85, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="accuracy" stroke="hsl(192 95% 55%)" strokeWidth={2} dot={{ fill: "hsl(192 95% 55%)", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Condition Breakdown */}
      <div className="card-glow p-6">
        <h3 className="font-semibold text-foreground mb-4">Dataset Distribution by Condition</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {conditionData.map((c) => (
            <div key={c.condition} className="p-4 rounded-xl bg-secondary text-center">
              <p className="text-xs text-muted-foreground mb-1">{c.condition}</p>
              <p className="text-3xl font-bold text-foreground">{c.accuracy}%</p>
              <p className="text-xs text-muted-foreground mt-1">{c.samples.toLocaleString()} samples</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
