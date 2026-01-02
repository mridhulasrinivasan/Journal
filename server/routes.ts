import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJournalEntrySchema, updateJournalEntrySchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Get all journal entries
  app.get("/api/entries", async (req, res) => {
    try {
      const entries = await storage.getAllEntries();
      res.json(entries);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch entries" });
    }
  });

  // Get single entry by ID
  app.get("/api/entries/:id", async (req, res) => {
    try {
      const entry = await storage.getEntryById(req.params.id);
      if (!entry) {
        return res.status(404).json({ error: "Entry not found" });
      }
      res.json(entry);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch entry" });
    }
  });

  // Create new entry
  app.post("/api/entries", async (req, res) => {
    try {
      const parsed = insertJournalEntrySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid entry data", details: parsed.error.errors });
      }

      // Check if entry for this date already exists
      const existing = await storage.getEntryByDate(parsed.data.date);
      if (existing) {
        // Update existing entry instead
        const updated = await storage.updateEntry(existing.id, parsed.data);
        return res.json(updated);
      }

      const entry = await storage.createEntry(parsed.data);
      res.status(201).json(entry);
    } catch (error) {
      res.status(500).json({ error: "Failed to create entry" });
    }
  });

  // Update entry
  app.patch("/api/entries/:id", async (req, res) => {
    try {
      const parsed = updateJournalEntrySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid entry data", details: parsed.error.errors });
      }

      const updated = await storage.updateEntry(req.params.id, parsed.data);
      if (!updated) {
        return res.status(404).json({ error: "Entry not found" });
      }
      res.json(updated);
    } catch (error) {
      res.status(500).json({ error: "Failed to update entry" });
    }
  });

  // Delete entry
  app.delete("/api/entries/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteEntry(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Entry not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete entry" });
    }
  });

  // Get streak data
  app.get("/api/streak", async (req, res) => {
    try {
      const streakData = await storage.getStreakData();
      res.json(streakData);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch streak data" });
    }
  });

  return httpServer;
}
