import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/stat-card";
import { Eye, Users, TrendingUp, Clock } from "lucide-react";

const topContent = [
  { title: "5-Minute Morning Routine That Actually Works", views: 22100, seoScore: 96 },
  { title: "Scaling a Next.js App to 1M Monthly Users", views: 12400, seoScore: 94 },
  { title: "Series A Lessons From 12 Founders", views: 8900, seoScore: 91 },
];

export default function AnalyticsPage() {
  return (
    <>
      <DashboardTopbar title="Analytics" />
      <div className="space-y-6 p-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Views (30d)" value="212K" delta="+21%" icon={Eye} />
          <StatCard label="Unique visitors" value="48.2K" delta="+8.4%" icon={Users} />
          <StatCard label="Avg. SEO score" value="87" delta="+3" icon={TrendingUp} />
          <StatCard label="Avg. time on page" value="4m 12s" delta="+18s" icon={Clock} />
        </div>
        <Card>
          <CardHeader><CardTitle>Traffic over time</CardTitle></CardHeader>
          <CardContent><PerformanceChart /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Top performing content</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {topContent.map((c, i) => (
              <div key={c.title} className="flex items-center justify-between rounded-xl border border-border p-3">
                <div className="flex items-center gap-3">
                  <span className="font-display text-lg italic text-ink-faint">{i + 1}</span>
                  <p className="text-sm font-medium">{c.title}</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-ink-muted">
                  <span>{c.views.toLocaleString()} views</span>
                  <span>SEO {c.seoScore}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
