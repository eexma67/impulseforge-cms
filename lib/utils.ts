/**
 * lib/utils.ts
 * General-purpose helpers used across the application.
 */

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Generate a URL-safe slug from a string */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

/** Truncate text to a max length with ellipsis */
export function truncate(text: string, max = 160): string {
  return text.length > max ? `${text.slice(0, max)}…` : text
}

/** Format a date string for display */
export function formatDate(date: string | Date, locale = 'en-GB'): string {
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric', month: 'long', year: 'numeric',
  }).format(new Date(date))
}

/** Estimate reading time in minutes */
export function readingTime(content: string): number {
  const words = content.trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}

/** Build a consistent JSON API response */
export function apiResponse<T>(
  data: T,
  message = 'Success',
  status = 200
) {
  return Response.json({ success: true, message, data }, { status })
}

/** Build a consistent JSON API error */
export function apiError(message: string, status = 400) {
  return Response.json({ success: false, message, data: null }, { status })
}

/** Strip HTML tags from a string (for excerpts) */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
}

/** Validate email format */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

/** Convert bytes to human-readable size */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}
