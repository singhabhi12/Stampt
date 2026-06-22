import { pgTable, text, timestamp, varchar, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email"),
  displayName: text("display_name").default("The Archivist"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const collections = pgTable("collections", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 255 }).notNull(),
  inkId: varchar("ink_id", { length: 20 }).notNull().default("terra"),
  themeId: varchar("theme_id", { length: 20 }).notNull().default("japanese"),
  series: varchar("series", { length: 255 }).default("Archive Series"),
  coverStampId: uuid("cover_stamp_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const stamps = pgTable("stamps", {
  id: uuid("id").defaultRandom().primaryKey(),
  collectionId: uuid("collection_id")
    .notNull()
    .references(() => collections.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  inkId: varchar("ink_id", { length: 20 }).notNull(),
  themeId: varchar("theme_id", { length: 20 }).notNull(),
  sourceImageUrl: text("source_image_url"),
  finalImageUrl: text("final_image_url"),
  subject: varchar("subject", { length: 255 }).notNull().default("Untitled"),
  series: varchar("series", { length: 255 }),
  location: varchar("location", { length: 255 }),
  year: varchar("year", { length: 10 }).default("2026"),
  denom: varchar("denom", { length: 10 }).default("1"),
  serial: varchar("serial", { length: 10 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  collections: many(collections),
  stamps: many(stamps),
}));

export const collectionsRelations = relations(collections, ({ one, many }) => ({
  user: one(users, { fields: [collections.userId], references: [users.id] }),
  stamps: many(stamps),
}));

export const stampsRelations = relations(stamps, ({ one }) => ({
  collection: one(collections, {
    fields: [stamps.collectionId],
    references: [collections.id],
  }),
  user: one(users, { fields: [stamps.userId], references: [users.id] }),
}));
