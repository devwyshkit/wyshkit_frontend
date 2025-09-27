/**
 * Modern UI Library Patterns
 * 
 * This utility provides patterns and best practices from modern UI libraries
 * like Material Design, Ant Design, Chakra UI, and Mantine
 */

// Design system tokens following modern UI library standards
export const MODERN_UI_TOKENS = {
  // Color system with semantic naming
  colors: {
    // Primary colors
    primary: {
      50: 'bg-primary-50',
      100: 'bg-primary-100',
      200: 'bg-primary-200',
      300: 'bg-primary-300',
      400: 'bg-primary-400',
      500: 'bg-primary-500',
      600: 'bg-primary-600',
      700: 'bg-primary-700',
      800: 'bg-primary-800',
      900: 'bg-primary-900',
    },
    // Semantic colors
    semantic: {
      success: 'bg-success-container text-success-foreground',
      warning: 'bg-warning-container text-warning-foreground',
      error: 'bg-error-container text-error-foreground',
      info: 'bg-info-container text-info-foreground',
    }
  },
  
  // Typography scale following modern UI libraries
  typography: {
    display: {
      large: 'text-5xl md:text-sm md:text-base md:text-6xl lg:text-7xl font-bold',
      medium: 'text-3xl md:text-4xl md:text-sm md:text-base md:text-5xl lg:text-sm md:text-base md:text-6xl font-bold',
      small: 'text-2xl md:text-3xl md:text-sm md:text-base md:text-3xl md:text-4xl lg:text-sm md:text-base md:text-5xl font-bold',
    },
    headline: {
      large: 'text-xl md:text-2xl md:text-sm md:text-base md:text-2xl md:text-3xl lg:text-sm md:text-base md:text-3xl md:text-4xl font-semibold',
      medium: 'text-lg md:text-xl md:text-sm md:text-base md:text-xl md:text-2xl lg:text-sm md:text-base md:text-2xl md:text-3xl font-semibold',
      small: 'text-base md:text-lg md:text-sm md:text-base md:text-lg md:text-xl lg:text-sm md:text-base md:text-xl md:text-2xl font-semibold',
    },
    title: {
      large: 'text-base md:text-lg md:text-sm md:text-base md:text-lg md:text-xl font-medium',
      medium: 'text-sm md:text-base md:text-base md:text-lg font-medium',
      small: 'text-sm md:text-sm md:text-base md:text-sm md:text-base font-medium',
    },
    body: {
      large: 'text-sm md:text-base md:text-base md:text-lg',
      medium: 'text-sm md:text-sm md:text-base md:text-sm md:text-base',
      small: 'text-xs md:text-sm md:text-sm md:text-base',
    },
    label: {
      large: 'text-sm md:text-sm md:text-base md:text-sm md:text-base font-medium',
      medium: 'text-xs md:text-sm md:text-sm md:text-base font-medium',
      small: 'text-xs font-medium',
    }
  },
  
  // Spacing scale following 8px grid system
  spacing: {
    xs: 'p-1', // 4px
    sm: 'p-2 md:p-4', // 8px
    md: 'p-4', // 16px
    lg: 'p-4 md:p-4 md:p-6', // 24px
    xl: 'p-4 md:p-4 md:p-6 lg:p-8', // 32px
    '2xl': 'p-4 md:p-4 md:p-6 lg:p-8 xl:p-12', // 48px
    '3xl': 'p-4 md:p-16', // 64px
  },
  
  // Border radius scale
  radius: {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
    full: 'rounded-full',
  },
  
  // Shadow scale
  shadow: {
    none: 'shadow-none',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    '2xl': 'shadow-2xl',
  }
};

// Component patterns following modern UI library standards
export const MODERN_COMPONENT_PATTERNS = {
  // Card patterns
  card: {
    base: 'bg-card border border-border rounded-lg shadow-sm',
    elevated: 'bg-card border border-border rounded-lg shadow-md',
    interactive: 'bg-card border border-border rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer',
    flat: 'bg-card rounded-lg',
    outlined: 'bg-card border-2 border-border rounded-lg',
  },
  
  // Button patterns
  button: {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus:ring-2 focus:ring-secondary focus:ring-offset-2',
    outline: 'border border-border bg-transparent hover:bg-muted focus:ring-2 focus:ring-ring focus:ring-offset-2',
    ghost: 'bg-transparent hover:bg-muted focus:ring-2 focus:ring-ring focus:ring-offset-2',
    link: 'text-primary underline-offset-4 hover:underline focus:ring-2 focus:ring-primary focus:ring-offset-2',
  },
  
  // Input patterns
  input: {
    base: 'border border-border bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2',
    error: 'border-error bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-error focus:ring-offset-2',
    success: 'border-success bg-background text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-success focus:ring-offset-2',
  },
  
  // Badge patterns
  badge: {
    base: 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
    solid: 'bg-primary text-primary-foreground',
    outline: 'border border-border bg-transparent text-foreground',
    soft: 'bg-primary/10 text-primary',
  },
  
  // Alert patterns
  alert: {
    base: 'rounded-lg border p-4',
    success: 'bg-success-container text-success-foreground border-success',
    warning: 'bg-warning-container text-warning-foreground border-warning',
    error: 'bg-error-container text-error-foreground border-error',
    info: 'bg-info-container text-info-foreground border-info',
  }
};

// Layout patterns following modern UI library standards
export const MODERN_LAYOUT_PATTERNS = {
  // Container patterns
  container: {
    base: 'container mx-auto px-4',
    fluid: 'w-full px-4',
    centered: 'container mx-auto px-4 max-w-7xl',
    narrow: 'container mx-auto px-4 max-w-4xl',
    wide: 'container mx-auto px-4 max-w-7xl',
  },
  
  // Grid patterns
  grid: {
    responsive: 'grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4',
    auto: 'grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4',
    masonry: 'columns-1 md:columns-2 lg:columns-3 gap-4',
  },
  
  // Flex patterns
  flex: {
    center: 'flex items-center justify-center',
    between: 'flex items-center justify-between',
    start: 'flex items-center justify-start',
    end: 'flex items-center justify-end',
    column: 'flex flex-col',
    row: 'flex flex-col md:flex-col md:flex-row',
    wrap: 'flex flex-wrap',
    nowrap: 'flex flex-nowrap',
  },
  
  // Stack patterns (vertical spacing)
  stack: {
    xs: 'space-y-1',
    sm: 'space-y-2',
    md: 'space-y-4',
    lg: 'space-y-6',
    xl: 'space-y-8',
  }
};

// Animation patterns following modern UI library standards
export const MODERN_ANIMATION_PATTERNS = {
  // Transition patterns
  transition: {
    fast: 'transition-all duration-150 ease-in-out',
    normal: 'transition-all duration-200 ease-in-out',
    slow: 'transition-all duration-300 ease-in-out',
  },
  
  // Hover patterns
  hover: {
    lift: 'hover:scale-105 hover:shadow-lg transition-all duration-200',
    glow: 'hover:shadow-lg hover:shadow-primary/25 transition-all duration-200',
    slide: 'hover:translate-x-1 transition-transform duration-200',
  },
  
  // Focus patterns
  focus: {
    ring: 'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
    scale: 'focus:scale-105 transition-transform duration-200',
  },
  
  // Loading patterns
  loading: {
    pulse: 'animate-pulse',
    spin: 'animate-spin',
    bounce: 'animate-bounce',
    ping: 'animate-ping',
  }
};

// Accessibility patterns following modern UI library standards
export const MODERN_ACCESSIBILITY_PATTERNS = {
  // Focus management
  focus: {
    visible: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    hidden: 'focus:outline-none',
    custom: 'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
  },
  
  // Screen reader support
  screenReader: {
    only: 'sr-only',
    not: 'not-sr-only',
  },
  
  // High contrast support
  contrast: {
    more: 'contrast-more:',
    less: 'contrast-less:',
  },
  
  // Reduced motion support
  motion: {
    reduce: 'motion-reduce:',
    safe: 'motion-safe:',
  }
};

// Performance patterns following modern UI library standards
export const MODERN_PERFORMANCE_PATTERNS = {
  // GPU acceleration
  gpu: {
    transform: 'transform-gpu',
    willChange: 'will-change-transform',
    backface: 'backface-hidden',
  },
  
  // Optimized rendering
  rendering: {
    contain: 'contain-layout',
    paint: 'contain-paint',
    style: 'contain-style',
  },
  
  // Memory optimization
  memory: {
    isolation: 'isolation-auto',
    stacking: 'isolation-isolate',
  }
};

// Responsive patterns following modern UI library standards
export const MODERN_RESPONSIVE_PATTERNS = {
  // Breakpoint system
  breakpoints: {
    mobile: 'sm:', // 640px
    tablet: 'md:', // 768px
    desktop: 'lg:', // 1024px
    wide: 'xl:', // 1280px
    ultra: '2xl:', // 1536px
  },
  
  // Responsive utilities
  utilities: {
    hide: {
      mobile: 'hidden sm:block',
      tablet: 'hidden md:block',
      desktop: 'hidden lg:block',
    },
    show: {
      mobile: 'block sm:hidden',
      tablet: 'block md:hidden',
      desktop: 'block lg:hidden',
    }
  }
};

// Validation functions
export function validateModernUIPattern(pattern: string): {
  isValid: boolean;
  violations: string[];
  suggestions: string[];
} {
  const violations: string[] = [];
  const suggestions: string[] = [];
  
  // Check for modern UI patterns
  const modernPatterns = [
    /focus-visible:ring-2/, // Modern focus patterns
    /transition-all duration-200/, // Modern transition patterns
    /touch-manipulation/, // Touch optimization
    /will-change-transform/, // Performance optimization
  ];
  
  const hasModernPatterns = modernPatterns?.some(p => p.test(pattern));
  
  if (!hasModernPatterns) {
    violations.push('Missing modern UI patterns');
    suggestions.push('Add focus-visible, transition, and performance patterns');
  }
  
  return {
    isValid: violations?.length === 0,
    violations,
    suggestions
  };
}

// Generate modern UI classes
export function generateModernUIClasses(pattern: keyof typeof MODERN_COMPONENT_PATTERNS, variant?: string): string {
  const patternGroup = MODERN_COMPONENT_PATTERNS[pattern];
  
  if (typeof patternGroup === 'object' && variant && patternGroup[variant as keyof typeof patternGroup]) {
    return patternGroup[variant as keyof typeof patternGroup] as string;
  }
  
  if (typeof patternGroup === 'string') {
    return patternGroup;
  }
  
  return '';
}

// Export all patterns and utilities
export const MODERN_UI_PATTERNS = {
  tokens: MODERN_UI_TOKENS,
  components: MODERN_COMPONENT_PATTERNS,
  layout: MODERN_LAYOUT_PATTERNS,
  animation: MODERN_ANIMATION_PATTERNS,
  accessibility: MODERN_ACCESSIBILITY_PATTERNS,
  performance: MODERN_PERFORMANCE_PATTERNS,
  responsive: MODERN_RESPONSIVE_PATTERNS,
  validate: validateModernUIPattern,
  generate: generateModernUIClasses,
};
