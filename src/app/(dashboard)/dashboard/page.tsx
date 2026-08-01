import { Video, FileText, Users, TrendingUp, Eye, Sparkles, HardDrive } from "lucide-react";
import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { StatCard } from "@/components/dashboard/stat-card";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCompactNumber } from "@/lib/utils";

// Replace with real Prisma aggregate queries, e.g.:
// const stats = await db.video.count({ where: { workspaceId } })
const stats = [
  { label: "Total videos", value: "184", delta: "+12 this week", icon: Video },
  { label: "Total articles", value: "179", delta: "+11 this week", icon: FileText },
  { label: "Monthly visitors", value: formatCompactNumber(48200), delta: "+8.4%", icon: Users },
  { label: "Avg. SEO score", value: "87", delta: "+3", icon: TrendingUp },
  { label: "Views (30d)", value: formatCompactNumber(212000), delta: "+21%", icon: Eye },
  { label: "AI credits used", value: "32 / 50", icon: Sparkles },
  { label: "Storage used", value: "6.2 GB / 20 GB", icon: HardDrive },
];

const latestVideos = [
  { title: "Scaling a Next.js app to 1M users", status: "READY", views: 12400 },
  { title: "Behind the scenes: our AI pipeline", status: "ANALYZING", views: 0 },
  { title: "Founder interview — Series A lessons", status: "READY", views: 8900 },
];

const latestArticles = [
  { title: "How We Scaled Next.js to 1M Monthly Users", seoScore: 94 },
  { title: "Inside VibeBlog's AI Content Pipeline", seoScore: 88 },
  { title: "Series A Lessons From 12 Founders", seoScore: 91 },
];

export default function DashboardPage() {
  return (
    <>
      <DashboardTopbar title="Dashboard" />
      <div className="space-y-6 p-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Views &amp; visitors — last 7 days</CardTitle>
          </CardHeader>
          <CardContent>
            <PerformanceChart />
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Latest videos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {latestVideos.map((v) => (
                <div key={v.title} className="flex items-center justify-between rounded-xl border border-border p-3">
                  <div>
                    <p className="text-sm font-medium">{v.title}</p>
                    <p className="text-xs text-ink-muted">{formatCompactNumber(v.views)} views</p>
                  </div>
                  <Badge variant={v.status === "READY" ? "success" : "signal"}>{v.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Latest articles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {latestArticles.map((a) => (
                <div key={a.title} className="flex items-center justify-between rounded-xl border border-border p-3">
                  <p className="text-sm font-medium">{a.title}</p>
                  <Badge variant="outline">SEO {a.seoScore}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
