/**
 * Safe Operations Utility
 * 
 * Provides safe operations for handling potentially undefined values
 * to prevent runtime errors like "Cannot read properties of undefined"
 */

/**
 * Safely splits a string, returning empty array if string is undefined or null
 */
export function safeSplit(str: string | undefined | null, separator: string = ' '): string[] {
  if (!str || typeof str !== 'string') {
    return [];
  }
  return str?.split(separator);
}

/**
 * Safely gets initials from a name string
 */
export function getInitials(name: string | undefined | null): string {
  if (!name || typeof name !== 'string') {
    return '??';
  }
  
  const words = safeSplit(name);
  return words?.map(word => word?.charAt(0)).join('').toUpperCase();
}

/**
 * Safely formats a number, returning 0 if undefined
 */
export function safeNumber(value: number | undefined | null): number {
  if (value === undefined || value === null || isNaN(value)) {
    return 0;
  }
  return value;
}

/**
 * Safely gets a string value, returning fallback if undefined
 */
export function safeString(value: string | undefined | null, fallback: string = ''): string {
  if (!value || typeof value !== 'string') {
    return fallback;
  }
  return value;
}

/**
 * Safely gets an array value, returning empty array if undefined
 */
export function safeArray<T>(value: T[] | undefined | null): T[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value;
}

/**
 * Safely gets an object value, returning empty object if undefined
 */
export function safeObject<T>(value: T | undefined | null): T {
  if (!value || typeof value !== 'object') {
    return {} as T;
  }
  return value;
}
