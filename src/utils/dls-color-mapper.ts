/**
 * DLS Color Mapper - Design Language System Color Mapping Utility
 * 
 * This utility provides consistent mapping from hardcoded colors to design tokens
 * Following best product team practices for maintainable design systems
 */

export const DLS_COLOR_MAP = {
  // Status Colors
  'bg-success-container': 'bg-success-container',
  'text-success-foreground': 'text-success-foreground',
  'text-success-foreground': 'text-success-foreground',
  'text-success-foreground': 'text-success-foreground',
  'border-success': 'border-success',
  'border-success': 'border-success',
  
  'bg-warning-container': 'bg-warning-container',
  'text-warning-foreground': 'text-warning-foreground',
  'text-warning-foreground': 'text-warning-foreground',
  'text-warning-foreground': 'text-warning-foreground',
  'border-warning': 'border-warning',
  'border-warning': 'border-warning',
  
  'bg-error-container': 'bg-error-container',
  'text-error-foreground': 'text-error-foreground',
  'text-error-foreground': 'text-error-foreground',
  'text-error-foreground': 'text-error-foreground',
  'border-error': 'border-error',
  'border-error': 'border-error',
  
  'bg-info-container': 'bg-info-container',
  'text-info-foreground': 'text-info-foreground',
  'text-info-foreground': 'text-info-foreground',
  'text-info-foreground': 'text-info-foreground',
  'border-info': 'border-info',
  'border-info': 'border-info',
  
  // Neutral Colors
  'bg-surface-variant': 'bg-surface-variant',
  'bg-muted/50': 'bg-muted/50',
  'text-on-surface-variant': 'text-on-surface-variant',
  'text-muted-foreground': 'text-muted-foreground',
  'text-muted-foreground': 'text-muted-foreground',
  'text-muted-foreground': 'text-muted-foreground',
  'border-outline': 'border-outline',
  'border-outline': 'border-outline',
  
  // Brand Colors
  'bg-tertiary-container': 'bg-tertiary-container',
  'text-tertiary-foreground': 'text-tertiary-foreground',
  'text-tertiary-foreground': 'text-tertiary-foreground',
  'border-tertiary': 'border-tertiary',
  
  // Special Colors
  'fill-warning': 'fill-warning',
  'text-warning': 'text-warning',
  'bg-warning-container': 'bg-warning-container',
  'text-success-foreground': 'text-success-foreground',
  'bg-success-container': 'bg-success-container',
} as const;

export type HardcodedColor = keyof typeof DLS_COLOR_MAP;

/**
 * Maps hardcoded color classes to design token classes
 */
export function mapToDLSToken(hardcodedColor: string): string {
  return DLS_COLOR_MAP[hardcodedColor as HardcodedColor] || hardcodedColor;
}

/**
 * Maps multiple hardcoded colors in a className string
 */
export function mapClassNameToDLS(className: string): string {
  return className
    .split(' ')
    .map(cls => mapToDLSToken(cls))
    .join(' ');
}

/**
 * Common color patterns for different statuses
 */
export const STATUS_COLOR_PATTERNS = {
  success: {
    background: 'bg-success-container',
    text: 'text-success-foreground',
    border: 'border-success',
    icon: 'text-success-foreground'
  },
  warning: {
    background: 'bg-warning-container',
    text: 'text-warning-foreground',
    border: 'border-warning',
    icon: 'text-warning-foreground'
  },
  error: {
    background: 'bg-error-container',
    text: 'text-error-foreground',
    border: 'border-error',
    icon: 'text-error-foreground'
  },
  info: {
    background: 'bg-info-container',
    text: 'text-info-foreground',
    border: 'border-info',
    icon: 'text-info-foreground'
  },
  neutral: {
    background: 'bg-surface-variant',
    text: 'text-on-surface-variant',
    border: 'border-outline',
    icon: 'text-muted-foreground'
  }
} as const;

/**
 * Get status color pattern by status type
 */
export function getStatusColors(status: keyof typeof STATUS_COLOR_PATTERNS) {
  return STATUS_COLOR_PATTERNS[status];
}

/**
 * Common role-based color patterns
 */
export const ROLE_COLOR_PATTERNS = {
  seller: {
    background: 'bg-primary-container',
    text: 'text-primary-foreground',
    border: 'border-primary',
    icon: 'text-primary-foreground'
  },
  kam: {
    background: 'bg-tertiary-container',
    text: 'text-tertiary-foreground',
    border: 'border-tertiary',
    icon: 'text-tertiary-foreground'
  },
  admin: {
    background: 'bg-error-container',
    text: 'text-error-foreground',
    border: 'border-error',
    icon: 'text-error-foreground'
  }
} as const;

/**
 * Get role color pattern by role type
 */
export function getRoleColors(role: keyof typeof ROLE_COLOR_PATTERNS) {
  return ROLE_COLOR_PATTERNS[role];
}

/**
 * Priority-based color patterns
 */
export const PRIORITY_COLOR_PATTERNS = {
  low: {
    background: 'bg-surface-variant',
    text: 'text-on-surface-variant',
    border: 'border-outline',
    icon: 'text-muted-foreground'
  },
  medium: {
    background: 'bg-warning-container',
    text: 'text-warning-foreground',
    border: 'border-warning',
    icon: 'text-warning-foreground'
  },
  high: {
    background: 'bg-error-container',
    text: 'text-error-foreground',
    border: 'border-error',
    icon: 'text-error-foreground'
  }
} as const;

/**
 * Get priority color pattern by priority level
 */
export function getPriorityColors(priority: keyof typeof PRIORITY_COLOR_PATTERNS) {
  return PRIORITY_COLOR_PATTERNS[priority];
}

/**
 * Validation function to check if a color is using design tokens
 */
export function isDLSToken(color: string): boolean {
  return !Object.keys(DLS_COLOR_MAP).includes(color);
}

/**
 * Get all hardcoded colors that need to be replaced
 */
export function getHardcodedColors(): string[] {
  return Object.keys(DLS_COLOR_MAP);
}

/**
 * Batch replace hardcoded colors in a string
 */
export function replaceHardcodedColors(text: string): string {
  let result = text;
  Object.entries(DLS_COLOR_MAP).forEach(([hardcoded, dlsToken]) => {
    const regex = new RegExp(`\\b${hardcoded}\\b`, 'g');
    result = result?.replace(regex, dlsToken);
  });
  return result;
}
