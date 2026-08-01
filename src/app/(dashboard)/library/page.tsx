import { Upload, Link2, PlayCircle } from "lucide-react";
import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDuration, formatCompactNumber } from "@/lib/utils";

const statusVariant = {
  READY: "success",
  ANALYZING: "signal",
  FAILED: "warning",
} as const;

// Replace with `db.video.findMany({ where: { workspaceId }, orderBy: { createdAt: "desc" } })`
const videos = [
  { id: "1", title: "Scaling a Next.js app to 1M users", duration: 842, status: "READY", views: 12400, category: "Tech" },
  { id: "2", title: "Behind the scenes: our AI pipeline", duration: 611, status: "ANALYZING", views: 0, category: "Tech" },
  { id: "3", title: "Founder interview — Series A lessons", duration: 1920, status: "READY", views: 8900, category: "Business" },
  { id: "4", title: "5-minute morning routine that works", duration: 300, status: "READY", views: 22100, category: "Lifestyle" },
  { id: "5", title: "Import failed — unsupported codec", duration: 0, status: "FAILED", views: 0, category: "Tech" },
  { id: "6", title: "Editing tips for faster b-roll", duration: 480, status: "READY", views: 5400, category: "Education" },
];

export default function LibraryPage() {
  return (
    <>
      <DashboardTopbar title="Library" />
      <div className="space-y-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-muted">{videos.length} videos in this workspace</p>
          <div className="flex gap-2">
            <Button variant="secondary"><Link2 className="mr-1.5 h-4 w-4" /> Connect channel</Button>
            <Button><Upload className="mr-1.5 h-4 w-4" /> Upload video</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v) => (
            <Card key={v.id} className="overflow-hidden">
              <div className="relative flex aspect-video items-center justify-center bg-gradient-to-br from-accent-indigo/20 via-accent-violet/15 to-accent-cyan/10">
                <PlayCircle className="h-10 w-10 text-ink-faint" />
                {v.duration > 0 && (
                  <span className="absolute bottom-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
                    {formatDuration(v.duration)}
                  </span>
                )}
              </div>
              <div className="space-y-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium leading-snug">{v.title}</p>
                </div>
                <div className="flex items-center justify-between text-xs text-ink-muted">
                  <span>{v.category} · {formatCompactNumber(v.views)} views</span>
                  <Badge variant={statusVariant[v.status as keyof typeof statusVariant]}>{v.status}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
