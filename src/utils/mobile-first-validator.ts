/**
 * Mobile-First Design Validator
 * 
 * This utility validates that components follow mobile-first design principles
 * following best practices from modern UI libraries
 */

// Mobile-first breakpoint system
export const MOBILE_FIRST_BREAKPOINTS = {
  mobile: 'base', // 0px and up
  tablet: 'md:', // 768px and up
  desktop: 'lg:', // 1024px and up
  wide: 'xl:', // 1280px and up
  ultra: '2xl:' // 1536px and up
};

// Mobile-first patterns
export const MOBILE_FIRST_PATTERNS = {
  // Grid patterns - mobile first
  grid: {
    single: 'grid-cols-1',
    double: 'grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2',
    triple: 'grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    quadruple: 'grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  },
  
  // Flex patterns - mobile first
  flex: {
    column: 'flex-col',
    row: 'flex-col md:flex-col md:flex-col md:flex-row',
    wrap: 'flex-wrap',
    nowrap: 'flex-nowrap'
  },
  
  // Spacing patterns - mobile first
  spacing: {
    tight: 'gap-2 md:gap-4',
    normal: 'gap-4',
    loose: 'gap-4 md:p-4 md:p-6',
    responsive: 'gap-2 md:gap-4 md:gap-4 lg:gap-4 md:p-4 md:p-6'
  },
  
  // Typography patterns - mobile first
  typography: {
    h1: 'text-xl md:text-2xl md:text-sm md:text-base md:text-2xl md:text-3xl lg:text-sm md:text-base md:text-3xl md:text-4xl',
    h2: 'text-lg md:text-xl md:text-sm md:text-base md:text-xl md:text-2xl lg:text-sm md:text-base md:text-2xl md:text-3xl',
    h3: 'text-base md:text-lg md:text-sm md:text-base md:text-lg md:text-xl lg:text-sm md:text-base md:text-xl md:text-2xl',
    body: 'text-sm md:text-sm md:text-base md:text-sm md:text-base',
    caption: 'text-xs md:text-sm md:text-sm md:text-base'
  },
  
  // Padding patterns - mobile first
  padding: {
    tight: 'p-2 md:p-4',
    normal: 'p-4',
    loose: 'p-4 md:p-4 md:p-6',
    responsive: 'p-2 md:p-4 md:p-4 lg:p-4 md:p-4 md:p-6'
  },
  
  // Margin patterns - mobile first
  margin: {
    tight: 'm-2 md:m-4',
    normal: 'm-4',
    loose: 'm-4 md:m-4 md:m-6',
    responsive: 'm-2 md:m-4 md:m-4 lg:m-4 md:m-4 md:m-6'
  }
};

// Validation functions
export function validateMobileFirst(className: string): {
  isValid: boolean;
  violations: string[];
  suggestions: string[];
} {
  const violations: string[] = [];
  const suggestions: string[] = [];
  
  // Check for desktop-first patterns
  const desktopFirstPatterns = [
    /grid-cols-\d+(?!\s+md:|lg:|xl:)/, // grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 without responsive prefixes
    /flex-col md:flex-col md:flex-row(?!\s+md:|lg:|xl:)/, // flex-col md:flex-col md:flex-row without responsive prefixes
    /text-\d+xl(?!\s+md:|lg:|xl:)/, // large text without responsive prefixes
    /p-\d+(?!\s+md:|lg:|xl:)/, // large padding without responsive prefixes
    /m-\d+(?!\s+md:|lg:|xl:)/, // large margin without responsive prefixes
    /gap-\d+(?!\s+md:|lg:|xl:)/, // large gap without responsive prefixes
  ];
  
  desktopFirstPatterns?.forEach(pattern => {
    if (pattern.test(className)) {
      violations.push(`Desktop-first pattern found: ${pattern.source}`);
      suggestions.push('Use mobile-first responsive prefixes (md:, lg:, xl:)');
    }
  });
  
  // Check for proper mobile-first patterns
  const mobileFirstPatterns = [
    /grid-cols-1\s+md:grid-cols-\d+/, // proper mobile-first grid
    /flex-col\s+md:flex-col md:flex-col md:flex-row/, // proper mobile-first flex
    /text-\w+\s+md:text-\w+/, // proper mobile-first typography
    /p-\d+\s+md:p-\d+/, // proper mobile-first padding
    /m-\d+\s+md:m-\d+/, // proper mobile-first margin
    /gap-\d+\s+md:gap-\d+/, // proper mobile-first gap
  ];
  
  const hasMobileFirstPatterns = mobileFirstPatterns?.some(pattern => pattern.test(className));
  
  return {
    isValid: violations?.length === 0,
    violations,
    suggestions: hasMobileFirstPatterns ? suggestions : [...suggestions, 'Consider using mobile-first responsive patterns']
  };
}

// Generate mobile-first classes
export function generateMobileFirstClasses(pattern: keyof typeof MOBILE_FIRST_PATTERNS, variant?: string): string {
  const patternGroup = MOBILE_FIRST_PATTERNS[pattern];
  
  if (typeof patternGroup === 'object' && variant && patternGroup[variant as keyof typeof patternGroup]) {
    return patternGroup[variant as keyof typeof patternGroup] as string;
  }
  
  if (typeof patternGroup === 'string') {
    return patternGroup;
  }
  
  return '';
}

// Responsive utility generator
export function generateResponsiveClasses(base: string, breakpoints: Partial<typeof MOBILE_FIRST_BREAKPOINTS>): string {
  const classes = [base];
  
  Object.entries(breakpoints).forEach(([key, value]) => {
    if (value && key !== 'mobile') {
      classes.push(`${MOBILE_FIRST_BREAKPOINTS[key as keyof typeof MOBILE_FIRST_BREAKPOINTS]}${value}`);
    }
  });
  
  return classes.join(' ');
}

// Touch-friendly sizing
export const TOUCH_FRIENDLY_SIZING = {
  button: {
    min: 'min-h-10 min-w-10', // 40px minimum for touch targets
    normal: 'h-10 w-10',
    large: 'h-12 w-12'
  },
  input: {
    min: 'min-h-10', // 40px minimum height
    normal: 'h-10',
    large: 'h-12'
  },
  icon: {
    small: 'h-4 w-4',
    normal: 'h-5 w-5',
    large: 'h-6 w-6'
  }
};

// Accessibility patterns for mobile
export const MOBILE_ACCESSIBILITY = {
  focus: 'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  touch: 'touch-manipulation', // Optimize for touch
  tap: 'tap-highlight-transparent', // Remove tap highlight on iOS
  zoom: 'text-sm md:text-base', // Prevent zoom on iOS
  contrast: 'contrast-more:', // High contrast mode
  motion: 'motion-reduce:' // Reduced motion
};

// Performance patterns for mobile
export const MOBILE_PERFORMANCE = {
  willChange: 'will-change-transform',
  transform: 'transform-gpu',
  backface: 'backface-hidden',
  perspective: 'perspective-1000'
};

// Animation patterns for mobile
export const MOBILE_ANIMATIONS = {
  transition: 'transition-all duration-200 ease-in-out',
  hover: 'hover:scale-105 transition-transform duration-200',
  focus: 'focus:scale-105 transition-transform duration-200',
  loading: 'animate-pulse',
  spin: 'animate-spin'
};

// Layout patterns for mobile
export const MOBILE_LAYOUT = {
  container: 'container mx-auto px-4',
  safeArea: 'pb-safe-area-inset-bottom', // iOS safe area
  scroll: 'overflow-y-auto overscroll-behavior-contain',
  sticky: 'sticky top-0 z-50'
};

// Validation report generator
export function generateMobileFirstReport(components: string[]): string {
  const report = {
    totalComponents: components?.length,
    violations: 0,
    suggestions: [] as string[],
    patterns: {
      grid: 0,
      flex: 0,
      typography: 0,
      spacing: 0
    }
  };
  
  components?.forEach(component => {
    const validation = validateMobileFirst(component);
    if (!validation.isValid) {
      report.violations++;
      report.suggestions.push(...validation.suggestions);
    }
    
    // Count patterns
    if (component.includes('grid-cols')) report.patterns.grid++;
    if (component.includes('flex')) report.patterns.flex++;
    if (component.includes('text-')) report.patterns.typography++;
    if (component.includes('gap-') || component.includes('p-') || component.includes('m-')) report.patterns.spacing++;
  });
  
  return `
# Mobile-First Design Report

## Summary
- Total Components: ${report.totalComponents}
- Violations: ${report.violations}
- Compliance Rate: ${((report.totalComponents - report.violations) / report.totalComponents * 100).toFixed(1)}%

## Pattern Usage
- Grid Patterns: ${report.patterns.grid}
- Flex Patterns: ${report.patterns.flex}
- Typography Patterns: ${report.patterns.typography}
- Spacing Patterns: ${report.patterns.spacing}

## Recommendations
${report.suggestions?.map(suggestion => `- ${suggestion}`).join('\n')}

## Best Practices
1. Always start with mobile-first classes
2. Use responsive prefixes (md:, lg:, xl:) for larger screens
3. Ensure touch targets are at least 40px
4. Test on actual mobile devices
5. Consider performance implications
`;
}

// Export all patterns and utilities
export const MOBILE_FIRST_VALIDATOR = {
  breakpoints: MOBILE_FIRST_BREAKPOINTS,
  patterns: MOBILE_FIRST_PATTERNS,
  touchSizing: TOUCH_FRIENDLY_SIZING,
  accessibility: MOBILE_ACCESSIBILITY,
  performance: MOBILE_PERFORMANCE,
  animations: MOBILE_ANIMATIONS,
  layout: MOBILE_LAYOUT,
  validate: validateMobileFirst,
  generate: generateMobileFirstClasses,
  responsive: generateResponsiveClasses,
  report: generateMobileFirstReport
};
