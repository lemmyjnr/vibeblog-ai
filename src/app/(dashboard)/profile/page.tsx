import { DashboardTopbar } from "@/components/layout/dashboard-topbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return (
    <>
      <DashboardTopbar title="Profile" />
      <div className="mx-auto max-w-2xl space-y-6 p-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-signal-gradient" />
          <div>
            <p className="font-medium">Ada Lovelace</p>
            <p className="text-sm text-ink-muted">ada@acmemedia.com</p>
          </div>
        </div>
        <Card>
          <CardHeader><CardTitle>Personal info</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium">Name</label>
              <Input defaultValue="Ada Lovelace" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Email</label>
              <Input defaultValue="ada@acmemedia.com" type="email" />
            </div>
            <Button>Save changes</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Password</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Input type="password" placeholder="New password" />
            <Button variant="secondary">Update password</Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
