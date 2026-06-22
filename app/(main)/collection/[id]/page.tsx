import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { collections, stamps } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { notFound } from "next/navigation";
import CollectionClient from "./CollectionClient";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { userId } = await auth();
  if (!userId) return null;

  const collection = await db.query.collections.findFirst({
    where: and(eq(collections.id, id), eq(collections.userId, userId)),
    with: { stamps: true },
  });

  if (!collection) notFound();

  return <CollectionClient collection={collection} />;
}
