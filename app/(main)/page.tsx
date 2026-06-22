import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { collections } from "@/lib/db/schema";
import { ensureUser } from "@/lib/db/utils";
import { eq, desc } from "drizzle-orm";
import HomeClient from "./HomeClient";

export default async function HomePage() {
  const { userId } = await auth();
  if (!userId) return null;

  await ensureUser(userId);

  const userCollections = await db.query.collections.findMany({
    where: eq(collections.userId, userId),
    with: { stamps: true },
    orderBy: [desc(collections.createdAt)],
  });

  return <HomeClient collections={userCollections} />;
}
