/**
 * Runtime Safety Utilities
 * 
 * Comprehensive utilities to prevent common runtime errors
 * like "Cannot read properties of undefined"
 */

import { safeString, safeNumber, getInitials } from './safe-operations';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
/**
 * Type guard to check if a value is defined and not null
 */
export function isDefined<T>(value: T | undefined | null): value is T {
  return value !== undefined && value !== null;
}

/**
 * Type guard to check if a value is a non-empty string
 */
export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value?.length > 0;
}

/**
 * Type guard to check if a value is a valid number
 */
export function isValidNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

/**
 * Type guard to check if a value is a non-empty array
 */
export function isNonEmptyArray<T>(value: unknown): value is T[] {
  return Array.isArray(value) && value?.length > 0;
}

/**
 * Safely access nested object properties
 */
export function safeGet<T>(obj: any, path: string, defaultValue?: T): T | undefined {
  if (!obj || typeof obj !== 'object') {
    return defaultValue;
  }
  
  const keys = path?.split('.');
  let current = obj;
  
  for (const key of keys) {
    if (current == null || typeof current !== 'object' || !(key in current)) {
      return defaultValue;
    }
    current = current[key];
  }
  
  return current as T;
}

/**
 * Safely format user display name with initials fallback
 */
export function safeUserDisplay(user: { name?: string; email?: string; id?: string }): {
  name: string;
  initials: string;
} {
  const name = safeString(user?.name || user?.email || user?.id, 'Unknown User');
  const initials = getInitials(name);
  
  return { name, initials };
}

/**
 * Safely format vendor display info
 */
export function safeVendorDisplay(vendor: {
  name?: string;
  businessName?: string;
  id?: string;
}): {
  name: string;
  businessName: string;
  initials: string;
} {
  const name = safeString(vendor?.name || vendor?.businessName, 'Unknown Vendor');
  const businessName = safeString(vendor?.businessName || vendor?.name, 'No business info');
  const initials = getInitials(name);
  
  return { name, businessName, initials };
}

/**
 * Safely format product display info
 */
export function safeProductDisplay(product: {
  title?: string;
  name?: string;
  description?: string;
  price?: number;
}): {
  title: string;
  description: string;
  price: number;
  formattedPrice: string;
} {
  const title = safeString(product?.title || product?.name, 'Untitled Product');
  const description = safeString(product?.description, 'No description available');
  const price = safeNumber(product?.price);
  const formattedPrice = price > 0 ? `₹${price.toLocaleString()}` : 'Price not available';
  
  return { title, description, price, formattedPrice };
}

/**
 * Safely format rating display
 */
export function safeRatingDisplay(rating?: number): {
  rating: number;
  formatted: string;
  stars: string;
} {
  const safeRating = safeNumber(rating);
  const clamped = Math.max(0, Math.min(5, safeRating));
  const formatted = clamped > 0 ? clamped.toFixed(1) : 'No rating';
  const stars = '★'.repeat(Math.floor(clamped)) + '☆'.repeat(5 - Math.floor(clamped));
  
  return { rating: clamped, formatted, stars };
}

/**
 * Safely handle array operations with fallbacks
 */
export function safeArrayMap<T, R>(
  array: T[] | undefined | null,
  mapFn: (item: T, index: number) => R,
  fallback: R[] = []
): R[] {
  if (!Array.isArray(array)) {
    return fallback;
  }
  
  try {
    return array?.map(mapFn);
  } catch (error) {
    console.warn('Error in safeArrayMap:', error);
    return fallback;
  }
}

/**
 * Safely handle string operations
 */
export function safeStringOp<T>(
  str: string | undefined | null,
  operation: (str: string) => T,
  fallback: T
): T {
  if (!isNonEmptyString(str)) {
    return fallback;
  }
  
  try {
    return operation(str);
  } catch (error) {
    console.warn('Error in safeStringOp:', error);
    return fallback;
  }
}

/**
 * Safely handle filter text extraction (e.g., "category-electronics" -> "electronics")
 */
export function safeFilterText(filter: string | undefined | null): string {
  return safeStringOp(
    filter,
    (f) => {
      const parts = f?.split('-');
      return parts?.length > 1 ? parts[1] : f;
    },
    'Unknown'
  );
}

/**
 * Safely handle text truncation
 */
export function safeTruncate(
  text: string | undefined | null,
  length: number = 50,
  suffix: string = '...'
): string {
  const safeText = safeString(text);
  if (safeText?.length <= length) {
    return safeText;
  }
  return safeText?.substring(0, length) + suffix;
}

/**
 * Error boundary helper for component rendering
 */
export function renderSafely<T>(
  renderFn: () => T,
  fallback: T,
  errorMessage?: string
): T {
  try {
    return renderFn();
  } catch (error) {
    if (errorMessage) {
      console.warn(errorMessage, error);
    }
    return fallback;
  }
}
