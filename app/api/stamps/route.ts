import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { collections, stamps } from "@/lib/db/schema";
import { ensureUser } from "@/lib/db/utils";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureUser(userId);

  const body = await request.json();
  const {
    collectionId,
    newCollectionTitle,
    inkId,
    themeId,
    sourceImageUrl,
    finalImageUrl,
    subject,
    series,
    location,
    year,
  } = body;

  let targetCollectionId = collectionId;

  if (!targetCollectionId && newCollectionTitle) {
    const [newCol] = await db
      .insert(collections)
      .values({
        userId,
        title: newCollectionTitle,
        inkId: inkId || "terra",
        themeId: themeId || "japanese",
        series: series || "Archive Series",
      })
      .returning();
    targetCollectionId = newCol.id;
  }

  if (!targetCollectionId) {
    const existing = await db.query.collections.findFirst({
      where: eq(collections.userId, userId),
    });

    if (existing) {
      targetCollectionId = existing.id;
    } else {
      const [newCol] = await db
        .insert(collections)
        .values({
          userId,
          title: "Recent Stamps",
          inkId: inkId || "terra",
          themeId: themeId || "japanese",
        })
        .returning();
      targetCollectionId = newCol.id;
    }
  }

  const serial = "00" + (Math.floor(Math.random() * 9) + 1);

  const [stamp] = await db
    .insert(stamps)
    .values({
      collectionId: targetCollectionId,
      userId,
      inkId: inkId || "terra",
      themeId: themeId || "japanese",
      sourceImageUrl,
      finalImageUrl,
      subject: subject || "Untitled",
      series,
      location,
      year: year || "2026",
      denom: "1",
      serial,
    })
    .returning();

  const collection = await db.query.collections.findFirst({
    where: eq(collections.id, targetCollectionId),
  });
  if (collection && !collection.coverStampId) {
    await db
      .update(collections)
      .set({ coverStampId: stamp.id })
      .where(eq(collections.id, targetCollectionId));
  }

  return Response.json({ stamp, collectionId: targetCollectionId }, { status: 201 });
}
