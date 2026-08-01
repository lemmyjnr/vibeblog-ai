import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { runPipeline } from "@/lib/ai/pipeline";
import { rateLimit } from "@/lib/rate-limit";

const RegenerateSchema = z.object({ videoId: z.string(), audioUrl: z.string().url() });

/**
 * Manually (re)triggers the AI pipeline for a video — e.g. from the admin
 * panel's "Regenerate AI" action, or after a failed job.
 */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const limited = await rateLimit(`ai:generate:${session.user.id}`, 5, 60);
  if (!limited.allowed) return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });

  const body = RegenerateSchema.safeParse(await req.json());
  if (!body.success) return NextResponse.json({ error: body.error.flatten() }, { status: 422 });

  const video = await db.video.findUnique({ where: { id: body.data.videoId } });
  if (!video) return NextResponse.json({ error: "Video not found" }, { status: 404 });

  const workspace = await db.workspace.findUniqueOrThrow({ where: { id: video.workspaceId } });
  if (workspace.aiCreditsUsed >= workspace.aiCreditsLimit) {
    return NextResponse.json({ error: "AI credit limit reached — upgrade your plan" }, { status: 402 });
  }

  const article = await runPipeline(body.data.videoId, body.data.audioUrl);

  await db.workspace.update({
    where: { id: workspace.id },
    data: { aiCreditsUsed: { increment: 1 } },
  });
  await db.usageRecord.create({
    data: { workspaceId: workspace.id, metric: "ai_credits", amount: 1 },
  });

  return NextResponse.json({ article });
}
