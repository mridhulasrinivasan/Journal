import { users, journalEntries, type User, type InsertUser, type JournalEntry, type InsertJournalEntry, type StreakData } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Journal entries
  getAllEntries(): Promise<JournalEntry[]>;
  getEntryById(id: string): Promise<JournalEntry | undefined>;
  getEntryByDate(date: string): Promise<JournalEntry | undefined>;
  createEntry(entry: InsertJournalEntry): Promise<JournalEntry>;
  updateEntry(id: string, entry: Partial<InsertJournalEntry>): Promise<JournalEntry | undefined>;
  deleteEntry(id: string): Promise<boolean>;
  
  // Streak data
  getStreakData(): Promise<StreakData>;
}

// DatabaseStorage implementation using PostgreSQL via Drizzle
export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getAllEntries(): Promise<JournalEntry[]> {
    return db.select().from(journalEntries).orderBy(desc(journalEntries.date));
  }

  async getEntryById(id: string): Promise<JournalEntry | undefined> {
    const [entry] = await db.select().from(journalEntries).where(eq(journalEntries.id, id));
    return entry || undefined;
  }

  async getEntryByDate(date: string): Promise<JournalEntry | undefined> {
    const [entry] = await db.select().from(journalEntries).where(eq(journalEntries.date, date));
    return entry || undefined;
  }

  async createEntry(insertEntry: InsertJournalEntry): Promise<JournalEntry> {
    const [entry] = await db.insert(journalEntries).values(insertEntry).returning();
    return entry;
  }

  async updateEntry(id: string, updates: Partial<InsertJournalEntry>): Promise<JournalEntry | undefined> {
    const [updated] = await db
      .update(journalEntries)
      .set(updates)
      .where(eq(journalEntries.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteEntry(id: string): Promise<boolean> {
    const result = await db.delete(journalEntries).where(eq(journalEntries.id, id)).returning();
    return result.length > 0;
  }

  async getStreakData(): Promise<StreakData> {
    const entries = await db.select().from(journalEntries);
    const writingDays = entries.map(e => e.date).sort();
    
    if (writingDays.length === 0) {
      return {
        currentStreak: 0,
        longestStreak: 0,
        totalEntries: 0,
        writingDays: [],
      };
    }

    // Calculate current streak (consecutive days including today or yesterday)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const todayStr = today.toISOString().split('T')[0];
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    let currentStreak = 0;
    let checkDate = writingDays.includes(todayStr) ? new Date(today) : 
                    writingDays.includes(yesterdayStr) ? new Date(yesterday) : null;

    if (checkDate) {
      const sortedDays = [...writingDays].sort().reverse();
      for (const dayStr of sortedDays) {
        const checkStr = checkDate.toISOString().split('T')[0];
        if (dayStr === checkStr) {
          currentStreak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else if (dayStr < checkStr) {
          break;
        }
      }
    }

    // Calculate longest streak
    let longestStreak = 0;
    let tempStreak = 0;
    const sortedUniqueDays = [...new Set(writingDays)].sort();

    for (let i = 0; i < sortedUniqueDays.length; i++) {
      if (i === 0) {
        tempStreak = 1;
      } else {
        const prevDate = new Date(sortedUniqueDays[i - 1]);
        const currDate = new Date(sortedUniqueDays[i]);
        const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          tempStreak++;
        } else {
          tempStreak = 1;
        }
      }
      longestStreak = Math.max(longestStreak, tempStreak);
    }

    return {
      currentStreak,
      longestStreak,
      totalEntries: entries.length,
      writingDays: sortedUniqueDays,
    };
  }
}

export const storage = new DatabaseStorage();
