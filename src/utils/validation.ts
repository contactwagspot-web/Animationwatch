export interface InquiryFormData {
  name: string;
  email: string;
  model: string;
  message: string;
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function validateInquiryForm(data: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Please share a brief note regarding your inquiry (at least 10 characters).';
  }

  return errors;
}

export function generateInquiryReference(seed: number = Date.now()): string {
  const code = Math.abs(Math.floor(seed)) % 900000 + 100000;
  return `CHR-${code}`;
}
