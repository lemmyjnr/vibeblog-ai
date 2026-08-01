import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const user = await db.user.upsert({
    where: { email: "ada@acmemedia.com" },
    update: {},
    create: {
      email: "ada@acmemedia.com",
      name: "Ada Lovelace",
      passwordHash,
      role: "OWNER",
    },
  });

  const workspace = await db.workspace.upsert({
    where: { slug: "acme-media" },
    update: {},
    create: {
      name: "Acme Media",
      slug: "acme-media",
      plan: "PRO",
      aiCreditsLimit: 1000,
      members: { create: { userId: user.id, role: "OWNER" } },
    },
  });

  const categories = ["Business", "Finance", "Tech", "Comedy", "Education", "Lifestyle", "Gaming", "Music", "Sports", "Fashion", "News", "Travel"];
  for (const name of categories) {
    await db.category.upsert({
      where: { slug: name.toLowerCase() },
      update: {},
      create: { name, slug: name.toLowerCase() },
    });
  }

  const techCategory = await db.category.findUniqueOrThrow({ where: { slug: "tech" } });

  const video = await db.video.upsert({
    where: { slug: "scaling-nextjs-1m-users" },
    update: {},
    create: {
      workspaceId: workspace.id,
      userId: user.id,
      sourceType: "UPLOAD",
      title: "Scaling a Next.js App to 1M Monthly Users",
      slug: "scaling-nextjs-1m-users",
      description: "A walkthrough of the caching, ISR, and edge strategies behind our biggest traffic spike yet.",
      durationSeconds: 842,
      status: "READY",
      categoryId: techCategory.id,
      publishedAt: new Date(),
      views: 12400,
    },
  });

  await db.article.upsert({
    where: { videoId: video.id },
    update: {},
    create: {
      videoId: video.id,
      seoTitle: "How We Scaled Next.js to 1M Monthly Users",
      metaDescription: "The caching, ISR, and edge strategies that kept our Next.js app fast under a 40x overnight traffic spike.",
      slug: "scaling-nextjs-1m-users",
      bodyMarkdown: "# How We Scaled Next.js to 1M Monthly Users\n\nWhen a launch post went viral overnight...",
      faq: [{ question: "What caused the traffic spike?", answer: "A launch post was shared by a large account." }],
      readingTimeMins: 8,
      keywords: ["Next.js scaling", "ISR", "edge caching"],
      jsonLd: {},
      ogTags: {},
      twitterCard: {},
      relatedArticleIds: [],
      internalLinks: [],
      externalRefs: [],
      seoScore: 94,
      status: "published",
      publishedAt: new Date(),
    },
  });

  console.log("Seed complete:", { user: user.email, workspace: workspace.slug });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
