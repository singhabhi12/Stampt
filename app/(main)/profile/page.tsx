import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { collections, stamps } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import ProfileClient from "./ProfileClient";

export default async function ProfilePage() {
  const { userId } = await auth();
  if (!userId) return null;

  const user = await currentUser();

  const userCollections = await db.query.collections.findMany({
    where: eq(collections.userId, userId),
  });
  const userStamps = await db.query.stamps.findMany({
    where: eq(stamps.userId, userId),
  });

  return (
    <ProfileClient
      email={user?.emailAddresses?.[0]?.emailAddress || ""}
      displayName={user?.firstName || "The Archivist"}
      collectionCount={userCollections.length}
      stampCount={userStamps.length}
    />
  );
}
