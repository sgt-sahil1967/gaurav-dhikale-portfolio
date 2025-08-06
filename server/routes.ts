import type { Express } from "express";
import { createServer, type Server } from "http";
import { contactFormSchema, type ContactFormData, type ContactResponse } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData: ContactFormData = contactFormSchema.parse(req.body);
      
      // In a real implementation, this would send an email via Nodemailer
      // For now, we'll simulate a successful submission
      console.log("Contact form submission:", validatedData);
      
      const response: ContactResponse = {
        success: true,
        message: "Thank you for your message! I'll get back to you soon.",
      };
      
      res.json(response);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          message: "Invalid form data",
          errors: error.errors,
        });
      } else {
        res.status(500).json({
          success: false,
          message: "Internal server error",
        });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
