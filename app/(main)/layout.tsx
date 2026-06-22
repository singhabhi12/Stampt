import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { collections } from "@/lib/db/schema";
import { ensureUser } from "@/lib/db/utils";
import { eq, desc } from "drizzle-orm";
import AppShell from "@/components/AppShell";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();
  if (!userId) return null;

  await ensureUser(userId);

  const userCollections = await db.query.collections.findMany({
    where: eq(collections.userId, userId),
    orderBy: [desc(collections.createdAt)],
  });

  const collectionsData = userCollections.map((c) => ({
    id: c.id,
    title: c.title,
    inkId: c.inkId,
  }));

  return <AppShell collections={collectionsData}>{children}</AppShell>;
}
