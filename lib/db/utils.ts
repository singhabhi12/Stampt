import { eq } from "drizzle-orm";
import { db } from "./index";
import { users } from "./schema";

export async function ensureUser(userId: string, email?: string | null) {
  const existing = await db.query.users.findFirst({
    where: eq(users.id, userId),
  });
  if (existing) return existing;
  const [created] = await db
    .insert(users)
    .values({ id: userId, email: email ?? undefined })
    .returning();
  return created;
}
