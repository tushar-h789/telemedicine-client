import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: (string | undefined | null | boolean)[]) {
  return twMerge(clsx(inputs));
}


/**
 * Strips HTML tags from a string
 */
export function stripHtml(html: string): string {
  if (!html) return ""

  // Create a temporary div element
  const tempDiv = document.createElement("div")
  tempDiv.innerHTML = html

  // Return the text content
  return tempDiv.textContent || tempDiv.innerText || ""
}

/**
 * Converts markdown-style formatting to plain text for previews
 */
export function stripMarkdown(text: string): string {
  if (!text) return ""

  return text
    .replace(/\*\*(.*?)\*\*/g, "$1") // Remove bold markers
    .replace(/\*(.*?)\*/g, "$1") // Remove italic markers
    .replace(/\n/g, " ") // Replace line breaks with spaces
    .trim()
}