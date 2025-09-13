import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const initiatives = pgTable("initiatives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  priority: varchar("priority", { length: 10 }).notNull().$type<"high" | "medium" | "low">(),
  team: varchar("team", { length: 20 }).notNull().$type<"engineering" | "design" | "marketing" | "sales">(),
  quarter: varchar("quarter", { length: 20 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("not_started").$type<"not_started" | "in_progress" | "completed">(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const quarters = pgTable("quarters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  label: text("label").notNull(),
  year: varchar("year", { length: 4 }).notNull(),
  quarter_number: varchar("quarter_number", { length: 2 }).notNull(),
  start_date: timestamp("start_date"),
  end_date: timestamp("end_date"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertInitiativeSchema = createInsertSchema(initiatives).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateInitiativeSchema = insertInitiativeSchema.partial();

export const insertQuarterSchema = createInsertSchema(quarters).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateQuarterSchema = insertQuarterSchema.partial();

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Initiative = typeof initiatives.$inferSelect;
export type InsertInitiative = z.infer<typeof insertInitiativeSchema>;
export type UpdateInitiative = z.infer<typeof updateInitiativeSchema>;
export type Quarter = typeof quarters.$inferSelect;
export type InsertQuarter = z.infer<typeof insertQuarterSchema>;
export type UpdateQuarter = z.infer<typeof updateQuarterSchema>;
