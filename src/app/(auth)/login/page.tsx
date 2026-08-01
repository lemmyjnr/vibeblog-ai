import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-6">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-signal-radial" />
      <GlassCard className="w-full max-w-sm p-8">
        <Link href="/" className="font-display text-lg italic">
          VibeBlog <span className="text-gradient not-italic font-sans font-semibold">AI</span>
        </Link>
        <h1 className="mt-6 text-xl font-semibold">Welcome back</h1>
        <p className="mt-1 text-sm text-ink-muted">Log in to your workspace.</p>

        <form className="mt-6 space-y-4" action="/api/auth/callback/credentials" method="post">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
            <Input id="email" name="email" type="email" placeholder="you@company.com" required />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Password</label>
            <Input id="password" name="password" type="password" placeholder="••••••••" required />
          </div>
          <Button type="submit" className="w-full">Log in</Button>
        </form>

        <Button variant="secondary" className="mt-3 w-full">Continue with Google</Button>

        <p className="mt-6 text-center text-sm text-ink-muted">
          No account? <Link href="/register" className="text-signal hover:underline">Sign up</Link>
        </p>
      </GlassCard>
    </main>
  );
}
