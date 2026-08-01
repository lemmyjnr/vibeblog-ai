import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  return (
    <>
      <DashboardTopbar title="Settings" />
      <div className="mx-auto max-w-3xl space-y-6 p-6">
        <Card>
          <CardHeader>
            <CardTitle>Workspace</CardTitle>
            <CardDescription>General settings for this workspace.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium">Workspace name</label>
              <Input defaultValue="Acme Media" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Workspace slug</label>
              <Input defaultValue="acme-media" />
            </div>
            <Button>Save changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API keys</CardTitle>
            <CardDescription>Use these to call the VibeBlog AI REST API.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-border p-3">
              <div>
                <p className="text-sm font-medium">Production key</p>
                <p className="font-mono text-xs text-ink-faint">vb_live_••••••••3fA2</p>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            <Button variant="secondary" size="sm">Create new key</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Webhooks</CardTitle>
            <CardDescription>Get notified when a video finishes processing or an article publishes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="https://yourapp.com/webhooks/vibeblog" />
            <Button variant="secondary" size="sm">Add webhook</Button>
          </CardContent>
        </Card>

        <Card className="border-danger/40">
          <CardHeader>
            <CardTitle className="text-danger">Danger zone</CardTitle>
            <CardDescription>Delete this workspace and all of its content. This cannot be undone.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="destructive">Delete workspace</Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
