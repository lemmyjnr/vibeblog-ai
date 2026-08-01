import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const pipeline = [
  { step: "01", title: "Import", body: "Upload a file or connect a channel you're authorized to publish from." },
  { step: "02", title: "Transcribe & analyze", body: "Whisper transcribes the audio; GPT-4o reads it for topics, entities, and sentiment." },
  { step: "03", title: "Write", body: "A 1,000–2,000 word article is drafted with an SEO title, FAQ, and schema markup." },
  { step: "04", title: "Publish", body: "A dedicated video + article page goes live, sitemapped and ready for indexing." },
];

const features = [
  { title: "Full SEO package", body: "Meta tags, canonical URLs, Open Graph, Twitter Cards, and JSON-LD generated per video." },
  { title: "Real transcripts", body: "Searchable, timestamped transcripts with auto-generated chapters and highlights." },
  { title: "Team workspaces", body: "Shared libraries, roles, and usage limits for the whole team." },
  { title: "Usage-based credits", body: "Every plan includes AI credits that scale with how much you publish." },
];

export default function LandingPage() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pb-20 pt-24 text-center">
        <Badge variant="signal" className="mb-6">For creators with the rights to their footage</Badge>
        <h1 className="font-display text-5xl italic leading-[1.05] sm:text-7xl">
          Paste a video.
          <br />
          <span className="text-gradient not-italic font-sans font-semibold">Ship an article.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-muted">
          VibeBlog AI turns authorized video into a transcript, a full SEO article, and a published page —
          in the time it takes to make coffee.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" asChild>
            <Link href="/register">Start free — no card required</Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/pricing">See pricing</Link>
          </Button>
        </div>

        {/* Signature element: the signal, visualized as it moves through the pipeline */}
        <GlassCard className="mx-auto mt-16 flex max-w-3xl items-center justify-between gap-4 px-8 py-6">
          <div className="flex items-center gap-3 text-left">
            <div className="waveform-bars h-8">
              {Array.from({ length: 6 }).map((_, i) => <span key={i} />)}
            </div>
            <div>
              <p className="text-sm font-medium">Analyzing raw_interview_04.mp4</p>
              <p className="text-xs text-ink-muted">Transcribing → detecting topics → drafting article</p>
            </div>
          </div>
          <Badge variant="success">92% SEO score</Badge>
        </GlassCard>
      </section>

      {/* Pipeline — a real ordered sequence, so numbering earns its place */}
      <section id="pipeline" className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl italic">How a video becomes a page</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pipeline.map((p, i) => (
              <div key={p.step} className="relative rounded-2xl border border-border p-6">
                <span className="font-display text-4xl italic text-ink-faint">{p.step}</span>
                <h3 className="mt-3 font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{p.body}</p>
                {i < pipeline.length - 1 && (
                  <div className="absolute right-[-14px] top-1/2 hidden h-px w-7 bg-signal-gradient lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl italic">Everything after the upload</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl bg-canvas-subtle p-6">
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-6 py-24 text-center">
        <h2 className="font-display text-3xl italic">Ready to publish your first video?</h2>
        <Button size="lg" className="mt-6" asChild>
          <Link href="/register">Create your workspace</Link>
        </Button>
      </section>
    </main>
  );
}
