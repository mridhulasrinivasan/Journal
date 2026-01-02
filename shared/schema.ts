import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, date, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Mood types for the mood tracker
export const moodTypes = ["great", "good", "okay", "low", "bad"] as const;
export type MoodType = typeof moodTypes[number];

// Journal entry schema
export const journalEntries = pgTable("journal_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  content: text("content").notNull(),
  mood: text("mood").$type<MoodType>(),
  date: text("date").notNull(), // YYYY-MM-DD format
  wordCount: integer("word_count").default(0),
});

export const insertJournalEntrySchema = createInsertSchema(journalEntries).omit({
  id: true,
});

// Update schema for PATCH requests - all fields are optional
export const updateJournalEntrySchema = z.object({
  title: z.string().optional(),
  content: z.string().optional(),
  mood: z.enum(moodTypes).nullable().optional(),
  date: z.string().optional(),
  wordCount: z.number().nullable().optional(),
});

export type InsertJournalEntry = z.infer<typeof insertJournalEntrySchema>;
export type UpdateJournalEntry = z.infer<typeof updateJournalEntrySchema>;
export type JournalEntry = typeof journalEntries.$inferSelect;

// Streak tracking
export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  totalEntries: number;
  writingDays: string[]; // Array of dates in YYYY-MM-DD format
}
