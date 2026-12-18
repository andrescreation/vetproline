import xss from "xss";

const xssOptions = {
  whiteList: {},
  stripIgnoreTag: true,
  stripIgnoreTagBody: ["script", "style"],
};

/**
 * Strips HTML tags, scripts, styles, and trims whitespace from user text inputs.
 */
export function sanitizeText(input: string): string {
  return xss(input, xssOptions).replace(/[\r\n]+/g, " ").trim();
}

/**
 * Sanitizes email addresses: strips HTML, removes CRLF characters, trims, and lowercases.
 */
export function sanitizeEmail(input: string): string {
  return xss(input, xssOptions)
    .replace(/[\r\n\s]+/g, "")
    .trim()
    .toLowerCase();
}

/**
 * Sanitizes phone numbers: strips HTML and non-phone characters while preserving +, digits, spaces, and hyphens.
 */
export function sanitizePhone(input: string): string {
  return xss(input, xssOptions)
    .replace(/[^\d\s+\-]/g, "")
    .trim();
}
