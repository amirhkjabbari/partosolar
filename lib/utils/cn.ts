export type ClassValue = string | number | null | undefined | boolean;

export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).map(String).join(' ');
}
