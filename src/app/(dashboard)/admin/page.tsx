import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/stat-card";
import { Users, Video, AlertTriangle, Activity } from "lucide-react";

const users = [
  { name: "Ada Lovelace", email: "ada@acmemedia.com", plan: "Pro", status: "active" },
  { name: "Grace Hopper", email: "grace@navship.com", plan: "Free", status: "active" },
  { name: "Alan Turing", email: "alan@bletchley.io", plan: "Enterprise", status: "suspended" },
];

const moderationQueue = [
  { title: "unauthorized_reupload.mp4", reason: "Rights verification failed", severity: "high" },
  { title: "spam_link_article.md", reason: "Flagged by AI content filter", severity: "medium" },
];

export default function AdminPage() {
  return (
    <>
      <DashboardTopbar title="Admin" />
      <div className="space-y-6 p-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Total users" value="4,821" delta="+142" icon={Users} />
          <StatCard label="Total videos" value="18,204" delta="+890" icon={Video} />
          <StatCard label="Moderation queue" value="2" icon={AlertTriangle} />
          <StatCard label="System health" value="99.98%" icon={Activity} />
        </div>

        <Card>
          <CardHeader><CardTitle>Users</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {users.map((u) => (
              <div key={u.email} className="flex items-center justify-between rounded-xl border border-border p-3">
                <div>
                  <p className="text-sm font-medium">{u.name}</p>
                  <p className="text-xs text-ink-muted">{u.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="outline">{u.plan}</Badge>
                  <Badge variant={u.status === "active" ? "success" : "warning"}>{u.status}</Badge>
                  <Button size="sm" variant="ghost">Manage</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Moderation queue</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {moderationQueue.map((m) => (
              <div key={m.title} className="flex items-center justify-between rounded-xl border border-border p-3">
                <div>
                  <p className="text-sm font-medium">{m.title}</p>
                  <p className="text-xs text-ink-muted">{m.reason}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary">Approve</Button>
                  <Button size="sm" variant="destructive">Remove</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Feature flags</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {["ai-chapters-v2", "team-workspaces", "referral-program"].map((f) => (
              <div key={f} className="flex items-center justify-between rounded-xl border border-border p-3">
                <p className="font-mono text-sm">{f}</p>
                <Badge variant="success">Enabled</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
