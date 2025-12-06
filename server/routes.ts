import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSubscriberSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const result = insertSubscriberSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: result.error.errors[0]?.message || "Invalid email" 
        });
      }

      const existingSubscriber = await storage.getSubscriberByEmail(result.data.email);
      if (existingSubscriber) {
        return res.status(200).json({ 
          message: "You're already subscribed!" 
        });
      }

      const subscriber = await storage.createSubscriber(result.data);
      return res.status(201).json({ 
        message: "Thanks for subscribing!",
        id: subscriber.id 
      });
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      return res.status(500).json({ error: "Something went wrong" });
    }
  });

  return httpServer;
}
