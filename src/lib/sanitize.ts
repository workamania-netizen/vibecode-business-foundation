/**
 * Strips HTML tags from a string to prevent XSS via form submissions.
 */
export function stripHtml(input: string): string {
  return input.replace(/<[^>]*>/g, "");
}

/**
 * Sanitizes a form field value: trims whitespace, strips HTML tags,
 * and enforces a maximum character length.
 */
export function sanitizeField(input: string, maxLength: number = 1000): string {
  return stripHtml(input).trim().slice(0, maxLength);
}
