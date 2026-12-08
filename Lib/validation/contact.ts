import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  company: z.string().min(2).max(150).optional(),
  country: z.string().min(2).max(80),
  email: z.string().email(),
  phone: z.string().min(6).max(30),
  projectType: z.enum(['panels', 'inverters', 'storage', 'commercial', 'industrial', 'utility', 'epc']),
  capacity: z.string().optional(),
  interest: z.string().max(500).optional(),
  description: z.string().min(10).max(3000),
});

export type ContactFormData = z.infer<typeof contactSchema>;