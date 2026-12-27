import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(200),
  company: z.string().trim().max(160),
  services: z.array(z.string().max(60)).max(10),
  message: z.string().trim().min(10, "A sentence or two helps us reply well").max(4000),
  /** Hidden field a person leaves empty. */
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
