import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { stamps as stampsTable } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { notFound } from "next/navigation";
import StampDetailClient from "./StampDetailClient";

export default async function StampDetailPage({
  params,
}: {
  params: Promise<{ id: string; stampId: string }>;
}) {
  const { id, stampId } = await params;
  const { userId } = await auth();
  if (!userId) return null;

  const stamp = await db.query.stamps.findFirst({
    where: and(eq(stampsTable.id, stampId), eq(stampsTable.userId, userId)),
  });

  if (!stamp) notFound();

  return <StampDetailClient stamp={stamp} collectionId={id} />;
}
