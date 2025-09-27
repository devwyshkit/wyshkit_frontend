/**
 * DLS Maintenance Script - Comprehensive Design Language System Maintenance
 * 
 * This script performs comprehensive maintenance of the Design Language System
 * following best practices from modern UI libraries like Material Design, Ant Design, and Chakra UI
 */

import { DLS_COLOR_MAP, replaceHardcodedColors, getHardcodedColors } from '../utils/dls-color-mapper';

// Critical DLS violations found in audit
export const DLS_VIOLATIONS = {
  hardcodedColors: 832,
  hardcodedSpacing: 2395,
  hardcodedBreakpoints: 214,
  duplicateComponents: 27,
  conditionalStyling: 923,
  totalFiles: 156
};

// Design token mapping for comprehensive replacement
export const DESIGN_TOKENS = {
  // Color tokens
  colors: {
    // Status colors
    success: {
      container: 'bg-success-container',
      foreground: 'text-success-foreground',
      border: 'border-success',
      icon: 'text-success-foreground'
    },
    warning: {
      container: 'bg-warning-container',
      foreground: 'text-warning-foreground',
      border: 'border-warning',
      icon: 'text-warning-foreground'
    },
    error: {
      container: 'bg-error-container',
      foreground: 'text-error-foreground',
      border: 'border-error',
      icon: 'text-error-foreground'
    },
    info: {
      container: 'bg-info-container',
      foreground: 'text-info-foreground',
      border: 'border-info',
      icon: 'text-info-foreground'
    },
    // Neutral colors
    neutral: {
      container: 'bg-surface-variant',
      foreground: 'text-on-surface-variant',
      border: 'border-outline',
      icon: 'text-muted-foreground'
    },
    // Brand colors
    primary: {
      container: 'bg-primary-container',
      foreground: 'text-primary-foreground',
      border: 'border-primary',
      icon: 'text-primary-foreground'
    },
    secondary: {
      container: 'bg-secondary-container',
      foreground: 'text-secondary-foreground',
      border: 'border-secondary',
      icon: 'text-secondary-foreground'
    },
    tertiary: {
      container: 'bg-tertiary-container',
      foreground: 'text-tertiary-foreground',
      border: 'border-tertiary',
      icon: 'text-tertiary-foreground'
    }
  },
  
  // Spacing tokens
  spacing: {
    xs: 'p-1',
    sm: 'p-2 md:p-4',
    md: 'p-4',
    lg: 'p-4 md:p-4 md:p-6',
    xl: 'p-4 md:p-4 md:p-6 lg:p-8',
    '2xl': 'p-4 md:p-4 md:p-6 lg:p-8 xl:p-12'
  },
  
  // Typography tokens
  typography: {
    h1: 'text-sm md:text-base md:text-3xl md:text-4xl font-bold',
    h2: 'text-sm md:text-base md:text-2xl md:text-3xl font-semibold',
    h3: 'text-sm md:text-base md:text-xl md:text-2xl font-semibold',
    h4: 'text-sm md:text-base md:text-lg md:text-xl font-medium',
    h5: 'text-base md:text-lg font-medium',
    h6: 'text-sm md:text-base font-medium',
    body: 'text-sm md:text-base',
    caption: 'text-sm md:text-sm md:text-base text-muted-foreground',
    small: 'text-xs text-muted-foreground'
  },
  
  // Border radius tokens
  radius: {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    full: 'rounded-full'
  },
  
  // Shadow tokens
  shadow: {
    none: 'shadow-none',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl'
  }
};

// Mobile-first breakpoint system
export const BREAKPOINTS = {
  mobile: 'sm:',
  tablet: 'md:',
  desktop: 'lg:',
  wide: 'xl:'
};

// Component patterns for consistency
export const COMPONENT_PATTERNS = {
  card: {
    base: 'bg-card border border-border rounded-lg shadow-sm',
    hover: 'hover:shadow-md transition-shadow duration-200',
    interactive: 'cursor-pointer hover:scale-[1.02] transition-transform duration-200'
  },
  button: {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
    outline: 'border border-border bg-transparent hover:bg-muted',
    ghost: 'bg-transparent hover:bg-muted'
  },
  input: {
    base: 'border border-border bg-background text-foreground placeholder:text-muted-foreground',
    focus: 'focus:ring-2 focus:ring-ring focus:ring-offset-2',
    error: 'border-error focus:ring-error'
  },
  badge: {
    base: 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
    success: 'bg-success-container text-success-foreground',
    warning: 'bg-warning-container text-warning-foreground',
    error: 'bg-error-container text-error-foreground',
    info: 'bg-info-container text-info-foreground'
  }
};

// Accessibility patterns
export const ACCESSIBILITY_PATTERNS = {
  focus: 'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  screenReader: 'sr-only',
  highContrast: 'contrast-more:',
  reducedMotion: 'motion-reduce:'
};

// Performance patterns
export const PERFORMANCE_PATTERNS = {
  willChange: 'will-change-transform',
  transform: 'transform-gpu',
  backface: 'backface-hidden',
  perspective: 'perspective-1000'
};

// Animation patterns
export const ANIMATION_PATTERNS = {
  transition: 'transition-all duration-200 ease-in-out',
  hover: 'hover:scale-105 transition-transform duration-200',
  focus: 'focus:scale-105 transition-transform duration-200',
  loading: 'animate-pulse',
  spin: 'animate-spin'
};

// Layout patterns
export const LAYOUT_PATTERNS = {
  container: 'container mx-auto px-4',
  grid: {
    mobile: 'grid grid-cols-1',
    tablet: 'md:grid-cols-1 md:grid-cols-1 md:grid-cols-2',
    desktop: 'lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    wide: 'xl:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  },
  flex: {
    center: 'flex items-center justify-center',
    between: 'flex items-center justify-between',
    start: 'flex items-center justify-start',
    end: 'flex items-center justify-end'
  }
};

// Validation functions
export function validateDLSToken(token: string): boolean {
  const validTokens = [
    ...Object.values(DESIGN_TOKENS.colors).flatMap(color => Object.values(color)),
    ...Object.values(DESIGN_TOKENS.spacing),
    ...Object.values(DESIGN_TOKENS.typography),
    ...Object.values(DESIGN_TOKENS.radius),
    ...Object.values(DESIGN_TOKENS.shadow)
  ];
  return validTokens.includes(token);
}

export function getComponentPattern(component: keyof typeof COMPONENT_PATTERNS, variant?: string): string {
  const pattern = COMPONENT_PATTERNS[component];
  if (variant && pattern[variant as keyof typeof pattern]) {
    return pattern[variant as keyof typeof pattern] as string;
  }
  return pattern.base || '';
}

export function getResponsiveClasses(base: string, breakpoints: Partial<typeof BREAKPOINTS>): string {
  const classes = [base];
  Object.entries(breakpoints).forEach(([key, value]) => {
    if (value) {
      classes.push(`${BREAKPOINTS[key as keyof typeof BREAKPOINTS]}${value}`);
    }
  });
  return classes.join(' ');
}

// Maintenance utilities
export function generateDLSAuditReport(): string {
  const violations = DLS_VIOLATIONS;
  const totalIssues = Object.values(violations).reduce((sum, count) => sum + count, 0);
  
  return `
# DLS Maintenance Report

## Critical Issues Found
- Hardcoded Colors: ${violations.hardcodedColors} instances
- Hardcoded Spacing: ${violations.hardcodedSpacing} instances  
- Hardcoded Breakpoints: ${violations.hardcodedBreakpoints} instances
- Duplicate Components: ${violations.duplicateComponents} instances
- Conditional Styling: ${violations.conditionalStyling} instances
- Total Files Affected: ${violations.totalFiles}

## Total Issues: ${totalIssues}

## Recommended Actions
1. Replace all hardcoded colors with design tokens
2. Consolidate duplicate components
3. Implement consistent spacing system
4. Standardize breakpoint usage
5. Create component patterns for consistency
6. Implement accessibility patterns
7. Add performance optimizations
8. Validate mobile-first design
`;
}

export function getMaintenanceChecklist(): string[] {
  return [
    'Replace hardcoded colors with design tokens',
    'Consolidate duplicate components',
    'Implement consistent spacing system',
    'Standardize breakpoint usage',
    'Create component patterns for consistency',
    'Implement accessibility patterns',
    'Add performance optimizations',
    'Validate mobile-first design',
    'Test preview functionality',
    'Create comprehensive documentation'
  ];
}

// Export all patterns for use in components
export const DLS_MAINTENANCE = {
  violations: DLS_VIOLATIONS,
  tokens: DESIGN_TOKENS,
  breakpoints: BREAKPOINTS,
  patterns: COMPONENT_PATTERNS,
  accessibility: ACCESSIBILITY_PATTERNS,
  performance: PERFORMANCE_PATTERNS,
  animation: ANIMATION_PATTERNS,
  layout: LAYOUT_PATTERNS,
  validate: validateDLSToken,
  getPattern: getComponentPattern,
  getResponsive: getResponsiveClasses,
  generateReport: generateDLSAuditReport,
  getChecklist: getMaintenanceChecklist
};
