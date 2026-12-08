import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required (min 2 characters)'),
  email: z.string().email('Valid email is required'),
  company: z.string().optional(),
  phone: z.string().optional(),
  country: z.string().optional(),
  projectType: z.string().optional(),
  capacity: z.string().optional(),
  interest: z.string().optional(),
  description: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export function validateContactForm(data: ContactFormData): { valid: boolean; errors: Record<string, string> } {
  const result = contactSchema.safeParse(data);
  if (result.success) {
    return { valid: true, errors: {} };
  }
  const errors: Record<string, string> = {};
  result.error.issues.forEach((issue) => {
    const key = String(issue.path[0] || 'form');
    errors[key] = issue.message;
  });
  return { valid: false, errors };
}
