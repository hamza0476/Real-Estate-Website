import { z } from "zod";

export const propertySchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  location: z.string().min(1, "Location is required").max(255),
  size: z.string().min(1, "Size is required").max(100),
  price: z.string().min(1, "Price is required").max(100),
  description: z.string().min(1, "Description is required"),
  imageUrl: z.string().url("Image URL must be valid").min(1, "Image URL is required"),
  featured: z.boolean().optional().default(false),
  propertyType: z.string().max(50).optional().default("residential"),
});

export const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  email: z.string().email("Email must be valid").max(255),
  phone: z.string().max(50).optional(),
  message: z.string().min(1, "Message is required"),
});

export const appointmentSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  email: z.string().email("Email must be valid").max(255).optional().or(z.literal("")),
  phone: z.string().min(1, "Phone is required").max(50),
  service: z.string().min(1, "Service is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  message: z.string().optional(),
});

export const reviewSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  rating: z.number().int().min(1, "Rating must be at least 1").max(5, "Rating must be at most 5"),
  review: z.string().min(1, "Review is required"),
});

export const idParamSchema = z.object({
  id: z.string().regex(/^\d+$/, "ID must be a number"),
});
