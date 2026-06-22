import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { stamps } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import StampsGalleryClient from "./StampsGalleryClient";

export default async function StampsPage() {
  const { userId } = await auth();
  if (!userId) return null;

  const allStamps = await db.query.stamps.findMany({
    where: eq(stamps.userId, userId),
    orderBy: [desc(stamps.createdAt)],
  });

  return <StampsGalleryClient stamps={allStamps} />;
}
