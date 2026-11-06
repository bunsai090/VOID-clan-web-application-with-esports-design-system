export type FieldErrors<T extends string> = Partial<Record<T, string>>;

export interface ApplicationFormValues {
  ign: string;
  age: string;
  previousClan: string;
  experience: string;
  reason: string;
  contact: string;
}

export function validateApplication(v: ApplicationFormValues): FieldErrors<keyof ApplicationFormValues> {
  const errors: FieldErrors<keyof ApplicationFormValues> = {};
  if (!v.ign.trim()) errors.ign = 'In-game name is required.';else
  if (v.ign.trim().length < 2 || v.ign.trim().length > 24) errors.ign = 'IGN must be 2–24 characters.';
  if (v.age.trim()) {
    const n = Number(v.age);
    if (!Number.isInteger(n) || n < 10 || n > 99) errors.age = 'Enter a valid age between 10 and 99.';
  }
  if (v.previousClan.length > 40) errors.previousClan = 'Keep this under 40 characters.';
  if (v.experience.trim().length < 10) errors.experience = 'Tell us a bit more (at least 10 characters).';
  if (v.reason.trim().length < 10) errors.reason = 'Tell us a bit more (at least 10 characters).';
  if (!v.contact.trim()) errors.contact = 'Add a way for us to reach you (Discord or Facebook).';
  return errors;
}

export function requireText(value: string, label: string, min = 1): string | undefined {
  if (value.trim().length < min) return min > 1 ? `${label} must be at least ${min} characters.` : `${label} is required.`;
  return undefined;
}