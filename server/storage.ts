import { 
  users, 
  initiatives,
  type User, 
  type InsertUser, 
  type Initiative, 
  type InsertInitiative, 
  type UpdateInitiative 
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Initiative methods
  getAllInitiatives(): Promise<Initiative[]>;
  getInitiative(id: string): Promise<Initiative | undefined>;
  createInitiative(initiative: InsertInitiative): Promise<Initiative>;
  updateInitiative(id: string, updates: UpdateInitiative): Promise<Initiative | undefined>;
  deleteInitiative(id: string): Promise<boolean>;
}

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
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getAllInitiatives(): Promise<Initiative[]> {
    return await db.select().from(initiatives);
  }

  async getInitiative(id: string): Promise<Initiative | undefined> {
    const [initiative] = await db.select().from(initiatives).where(eq(initiatives.id, id));
    return initiative || undefined;
  }

  async createInitiative(insertInitiative: InsertInitiative): Promise<Initiative> {
    const [initiative] = await db
      .insert(initiatives)
      .values(insertInitiative as any)
      .returning();
    return initiative;
  }

  async updateInitiative(id: string, updates: UpdateInitiative): Promise<Initiative | undefined> {
    const updateData = {
      ...updates,
      updatedAt: new Date(),
    } as any;
    const [updated] = await db
      .update(initiatives)
      .set(updateData)
      .where(eq(initiatives.id, id))
      .returning();
    return updated || undefined;
  }

  async deleteInitiative(id: string): Promise<boolean> {
    const result = await db.delete(initiatives).where(eq(initiatives.id, id));
    return (result.rowCount ?? 0) > 0;
  }
}

export const storage = new DatabaseStorage();
