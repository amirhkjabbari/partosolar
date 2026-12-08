export interface ContactFormData {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  country?: string;
  projectType?: string;
  capacity?: string;
  interest?: string;
  description?: string;
}

export function validateContactForm(data: ContactFormData): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Name is required (min 2 characters)';
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Valid email is required';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
