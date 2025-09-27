// Security utilities for frontend protection

// XSS Prevention
export const sanitizeHTML = (html: string): string => {
  const div = document.createElement('div');
  div.textContent = html;
  return div.innerHTML;
};

export const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/onw+=/gi, '') // Remove event handlers
    .trim();
};

// CSRF Protection
export const getCSRFToken = (): string | null => {
  const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
  return token || null;
};

export const addCSRFToken = (options: RequestInit): RequestInit => {
  const token = getCSRFToken();
  if (token) {
    return {
      ...options,
      headers: {
        ...options.headers,
        'X-CSRF-Token': token
      }
    };
  }
  return options;
};

// Secure Storage
export const secureStorage = {
  setItem: (key: string, value: string): void => {
    try {
      // Encrypt sensitive data before storing
      const encrypted = btoa(value); // Simple base64 encoding (use proper encryption in production)
      localStorage.setItem(key, encrypted);
    } catch (error) {
      console.error('Failed to store secure item:', error);
    }
  },

  getItem: (key: string): string | null => {
    try {
      const encrypted = localStorage.getItem(key);
      if (!encrypted) return null;
      
      // Decrypt data
      return atob(encrypted); // Simple base64 decoding
    } catch (error) {
      console.error('Failed to retrieve secure item:', error);
      return null;
    }
  },

  removeItem: (key: string): void => {
    localStorage.removeItem(key);
  }
};

// Input Validation
export const validators = {
  email: (email: string): boolean => {
    const emailRegex = /^[^s@]+@[^s@]+.[^s@]+$/;
    return emailRegex.test(email);
  },

  password: (password: string): boolean => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*d)[a-zA-Zd@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  },

  phone: (phone: string): boolean => {
    const phoneRegex = /^+?[ds-()]{10,}$/;
    return phoneRegex.test(phone);
  },

  url: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }
};

// Content Security Policy helpers
export const cspHelpers = {
  createNonce: (): string => {
    return Math.random().toString(36).substr(2, 9);
  },

  sanitizeScript: (script: string): string => {
    // Remove potentially dangerous script content
    return script
      .replace(/eval(/g, '')
      .replace(/Function(/g, '')
      .replace(/setTimeout(/g, '')
      .replace(/setInterval(/g, '');
  }
};

// Rate Limiting (client-side)
export class RateLimiter {
  private requests: Map<string, number[]> = new Map();
  private windowMs: number;
  private maxRequests: number;

  constructor(windowMs: number = 60000, maxRequests: number = 100) {
    this.windowMs = windowMs;
    this.maxRequests = maxRequests;
  }

  isAllowed(key: string): boolean {
    const now = Date.now();
    const requests = this.requests.get(key) || [];
    
    // Remove old requests outside the window
    const validRequests = requests?.filter(time => now - time < this.windowMs);
    
    if (validRequests?.length >= this.maxRequests) {
      return false;
    }
    
    validRequests.push(now);
    this.requests.set(key, validRequests);
    return true;
  }

  reset(key: string): void {
    this.requests.delete(key);
  }
}

export default {
  sanitizeHTML,
  sanitizeInput,
  getCSRFToken,
  addCSRFToken,
  secureStorage,
  validators,
  cspHelpers,
  RateLimiter
};
