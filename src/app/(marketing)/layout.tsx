import { MarketingNav } from "@/components/layout/marketing-nav";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-signal-radial" />
      <MarketingNav />
      {children}
      <footer className="border-t border-border px-6 py-10 text-sm text-ink-muted">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p>© {new Date().getFullYear()} VibeBlog AI. Built for authorized content only.</p>
          <div className="flex gap-6">
            <a href="/pricing" className="hover:text-ink">Pricing</a>
            <a href="/categories" className="hover:text-ink">Explore</a>
            <a href="/login" className="hover:text-ink">Log in</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
