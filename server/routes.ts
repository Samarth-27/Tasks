import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertInitiativeSchema, updateInitiativeSchema, insertQuarterSchema, updateQuarterSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all initiatives
  app.get("/api/initiatives", async (req, res) => {
    try {
      const initiatives = await storage.getAllInitiatives();
      res.json(initiatives);
    } catch (error) {
      console.error("Error fetching initiatives:", error);
      res.status(500).json({ error: "Failed to fetch initiatives" });
    }
  });

  // Get initiative by ID
  app.get("/api/initiatives/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const initiative = await storage.getInitiative(id);
      
      if (!initiative) {
        return res.status(404).json({ error: "Initiative not found" });
      }
      
      res.json(initiative);
    } catch (error) {
      console.error("Error fetching initiative:", error);
      res.status(500).json({ error: "Failed to fetch initiative" });
    }
  });

  // Create new initiative
  app.post("/api/initiatives", async (req, res) => {
    try {
      const validatedData = insertInitiativeSchema.parse(req.body);
      const initiative = await storage.createInitiative(validatedData);
      res.status(201).json(initiative);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error creating initiative:", error);
      res.status(500).json({ error: "Failed to create initiative" });
    }
  });

  // Update initiative
  app.put("/api/initiatives/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateInitiativeSchema.parse(req.body);
      const updated = await storage.updateInitiative(id, validatedData);
      
      if (!updated) {
        return res.status(404).json({ error: "Initiative not found" });
      }
      
      res.json(updated);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error updating initiative:", error);
      res.status(500).json({ error: "Failed to update initiative" });
    }
  });

  // Delete initiative
  app.delete("/api/initiatives/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteInitiative(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Initiative not found" });
      }
      
      res.json({ message: "Initiative deleted successfully" });
    } catch (error) {
      console.error("Error deleting initiative:", error);
      res.status(500).json({ error: "Failed to delete initiative" });
    }
  });

  // QUARTER ROUTES

  // Get all quarters
  app.get("/api/quarters", async (req, res) => {
    try {
      const quarters = await storage.getAllQuarters();
      res.json(quarters);
    } catch (error) {
      console.error("Error fetching quarters:", error);
      res.status(500).json({ error: "Failed to fetch quarters" });
    }
  });

  // Get quarter by ID
  app.get("/api/quarters/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const quarter = await storage.getQuarter(id);
      
      if (!quarter) {
        return res.status(404).json({ error: "Quarter not found" });
      }
      
      res.json(quarter);
    } catch (error) {
      console.error("Error fetching quarter:", error);
      res.status(500).json({ error: "Failed to fetch quarter" });
    }
  });

  // Create new quarter
  app.post("/api/quarters", async (req, res) => {
    try {
      const validatedData = insertQuarterSchema.parse(req.body);
      const quarter = await storage.createQuarter(validatedData);
      res.status(201).json(quarter);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error creating quarter:", error);
      res.status(500).json({ error: "Failed to create quarter" });
    }
  });

  // Update quarter
  app.put("/api/quarters/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateQuarterSchema.parse(req.body);
      const updated = await storage.updateQuarter(id, validatedData);
      
      if (!updated) {
        return res.status(404).json({ error: "Quarter not found" });
      }
      
      res.json(updated);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid data", details: error.errors });
      }
      console.error("Error updating quarter:", error);
      res.status(500).json({ error: "Failed to update quarter" });
    }
  });

  // Delete quarter
  app.delete("/api/quarters/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteQuarter(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Quarter not found" });
      }
      
      res.json({ message: "Quarter deleted successfully" });
    } catch (error) {
      console.error("Error deleting quarter:", error);
      res.status(500).json({ error: "Failed to delete quarter" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
