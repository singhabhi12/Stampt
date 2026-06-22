import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { collections, stamps } from "@/lib/db/schema";
import { ensureUser } from "@/lib/db/utils";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureUser(userId);

  const result = await db.query.collections.findMany({
    where: eq(collections.userId, userId),
    with: { stamps: true },
    orderBy: [desc(collections.createdAt)],
  });

  return Response.json(result);
}

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureUser(userId);

  const { title, inkId, themeId, series } = await request.json();

  const [collection] = await db
    .insert(collections)
    .values({
      userId,
      title: title || "New Collection",
      inkId: inkId || "terra",
      themeId: themeId || "japanese",
      series: series || "Archive Series",
    })
    .returning();

  return Response.json(collection, { status: 201 });
}
