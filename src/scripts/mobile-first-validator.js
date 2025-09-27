#!/usr/bin/env node

/**
 * Mobile-First Validation Script
 * 
 * This script validates that all components follow mobile-first design principles
 * following best practices from modern UI libraries like Material Design, Ant Design, etc.
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Mobile-first validation patterns
const MOBILE_FIRST_VALIDATIONS = {
  // Grid patterns - should start with mobile and scale up
  grid: {
    violations: [
      { pattern: /grid-cols-(2|3|4|5|6)(?!\s+md:|lg:|xl:)/g, severity: 'high', message: 'Desktop-first grid without mobile fallback' },
      { pattern: /grid-cols-1\s+(?!md:|lg:|xl:)/g, severity: 'info', message: 'Single column grid could be optimized' }
    ],
    recommendations: [
      'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
      'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
    ]
  },
  
  // Flex patterns - should start with mobile layout
  flex: {
    violations: [
      { pattern: /flex-row(?!\s+md:|lg:|xl:)/g, severity: 'high', message: 'Desktop-first flex-row without mobile fallback' },
      { pattern: /flex-wrap(?!\s+md:|lg:|xl:)/g, severity: 'medium', message: 'Flex wrap should be responsive' }
    ],
    recommendations: [
      'flex-col md:flex-row',
      'flex-col sm:flex-row md:flex-col lg:flex-row'
    ]
  },
  
  // Typography patterns - should scale appropriately
  typography: {
    violations: [
      { pattern: /text-(xl|2xl|3xl|4xl|5xl|6xl)(?!\s+md:|lg:|xl:)/g, severity: 'medium', message: 'Large text without responsive scaling' },
      { pattern: /text-xs\s+(?!md:|lg:|xl:)/g, severity: 'low', message: 'Very small text may be hard to read on mobile' }
    ],
    recommendations: [
      'text-sm md:text-base lg:text-lg',
      'text-base md:text-lg lg:text-xl',
      'text-lg md:text-xl lg:text-2xl'
    ]
  },
  
  // Spacing patterns - should be touch-friendly
  spacing: {
    violations: [
      { pattern: /p-(6|8|10|12|16|20|24)(?!\s+md:|lg:|xl:)/g, severity: 'medium', message: 'Large padding without responsive scaling' },
      { pattern: /m-(6|8|10|12|16|20|24)(?!\s+md:|lg:|xl:)/g, severity: 'medium', message: 'Large margin without responsive scaling' },
      { pattern: /gap-(6|8|10|12|16|20|24)(?!\s+md:|lg:|xl:)/g, severity: 'medium', message: 'Large gap without responsive scaling' }
    ],
    recommendations: [
      'p-4 md:p-6 lg:p-8',
      'm-4 md:m-6 lg:m-8',
      'gap-4 md:gap-6 lg:gap-8'
    ]
  },
  
  // Touch-friendly patterns
  touch: {
    violations: [
      { pattern: /h-[1-9]px|w-[1-9]px/g, severity: 'high', message: 'Touch target too small (minimum 40px recommended)' },
      { pattern: /h-([1-9]|1[0-9]|2[0-9]|3[0-9])px|w-([1-9]|1[0-9]|2[0-9]|3[0-9])px/g, severity: 'medium', message: 'Touch target may be too small' }
    ],
    recommendations: [
      'min-h-10 min-w-10', // 40px minimum
      'h-10 w-10', // 40px
      'h-12 w-12' // 48px
    ]
  },
  
  // Performance patterns
  performance: {
    violations: [
      { pattern: /transform(?!\s+md:|lg:|xl:)/g, severity: 'low', message: 'Transform without responsive consideration' },
      { pattern: /will-change(?!\s+md:|lg:|xl:)/g, severity: 'low', message: 'Will-change without responsive consideration' }
    ],
    recommendations: [
      'transform-gpu',
      'will-change-transform',
      'backface-hidden'
    ]
  }
};

// Modern UI patterns that should be present
const MODERN_UI_PATTERNS = {
  // Focus patterns
  focus: {
    required: [
      /focus:outline-none/g,
      /focus:ring-/g,
      /focus-visible:/g
    ],
    recommendations: [
      'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
    ]
  },
  
  // Transition patterns
  transitions: {
    required: [
      /transition-/g
    ],
    recommendations: [
      'transition-all duration-200 ease-in-out',
      'transition-colors duration-200',
      'transition-transform duration-200'
    ]
  },
  
  // Accessibility patterns
  accessibility: {
    required: [
      /sr-only|not-sr-only/g
    ],
    recommendations: [
      'sr-only', // Screen reader only
      'not-sr-only', // Not screen reader only
      'focus:outline-none focus:ring-2 focus:ring-ring'
    ]
  }
};

class MobileFirstValidator {
  constructor() {
    this.violations = [];
    this.recommendations = [];
    this.report = {
      totalFiles: 0,
      validatedFiles: 0,
      violations: {
        high: 0,
        medium: 0,
        low: 0,
        info: 0
      },
      patterns: {
        grid: 0,
        flex: 0,
        typography: 0,
        spacing: 0,
        touch: 0,
        performance: 0
      },
      modernUI: {
        focus: 0,
        transitions: 0,
        accessibility: 0
      }
    };
  }

  async run() {
    console.log('📱 Starting Mobile-First Validation...');
    
    try {
      await this.scanFiles();
      await this.validateFiles();
      await this.generateReport();
      await this.generateRecommendations();
      
      console.log('✅ Mobile-First Validation completed!');
      console.log(`📊 Validated ${this.report.validatedFiles} files`);
      console.log(`⚠️  Found ${this.report.violations.high} high severity issues`);
      console.log(`⚠️  Found ${this.report.violations.medium} medium severity issues`);
      
    } catch (error) {
      console.error('❌ Mobile-First Validation failed:', error);
      process.exit(1);
    }
  }

  async scanFiles() {
    console.log('📁 Scanning files for validation...');
    
    const srcDir = path.join(process.cwd(), 'src');
    const files = this.getAllFiles(srcDir, ['.tsx', '.ts']);
    
    this.report.totalFiles = files.length;
    console.log(`Found ${files.length} TypeScript files to validate`);
  }

  getAllFiles(dir, extensions) {
    let files = [];
    const items = fs.readdirSync(dir);
    
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
        files = files.concat(this.getAllFiles(fullPath, extensions));
      } else if (stat.isFile() && extensions.some(ext => item.endsWith(ext))) {
        files.push(fullPath);
      }
    }
    
    return files;
  }

  async validateFiles() {
    console.log('🔍 Validating mobile-first patterns...');
    
    const srcDir = path.join(process.cwd(), 'src');
    const files = this.getAllFiles(srcDir, ['.tsx', '.ts']);
    
    for (const file of files) {
      try {
        await this.validateFile(file);
        this.report.validatedFiles++;
      } catch (error) {
        console.warn(`⚠️  Failed to validate ${file}:`, error.message);
      }
    }
  }

  async validateFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Validate mobile-first patterns
    for (const [category, validations] of Object.entries(MOBILE_FIRST_VALIDATIONS)) {
      for (const violation of validations.violations) {
        const matches = content.match(violation.pattern);
        if (matches) {
          this.violations.push({
            file: filePath,
            category,
            severity: violation.severity,
            message: violation.message,
            matches: matches.length,
            examples: matches.slice(0, 3)
          });
          
          this.report.violations[violation.severity]++;
          this.report.patterns[category]++;
        }
      }
    }
    
    // Validate modern UI patterns
    for (const [category, patterns] of Object.entries(MODERN_UI_PATTERNS)) {
      for (const pattern of patterns.required) {
        if (pattern.test(content)) {
          this.report.modernUI[category]++;
        }
      }
    }
  }

  async generateReport() {
    console.log('📋 Generating validation report...');
    
    const reportPath = path.join(process.cwd(), 'MOBILE_FIRST_VALIDATION_REPORT.md');
    
    // Group violations by category
    const violationsByCategory = {};
    this.violations.forEach(violation => {
      if (!violationsByCategory[violation.category]) {
        violationsByCategory[violation.category] = [];
      }
      violationsByCategory[violation.category].push(violation);
    });
    
    const reportContent = `# Mobile-First Validation Report

Generated on: ${new Date().toISOString()}

## Summary
- **Total Files**: ${this.report.totalFiles}
- **Validated Files**: ${this.report.validatedFiles}
- **High Severity Issues**: ${this.report.violations.high}
- **Medium Severity Issues**: ${this.report.violations.medium}
- **Low Severity Issues**: ${this.report.violations.low}
- **Info Issues**: ${this.report.violations.info}

## Pattern Usage
- **Grid Patterns**: ${this.report.patterns.grid}
- **Flex Patterns**: ${this.report.patterns.flex}
- **Typography Patterns**: ${this.report.patterns.typography}
- **Spacing Patterns**: ${this.report.patterns.spacing}
- **Touch Patterns**: ${this.report.patterns.touch}
- **Performance Patterns**: ${this.report.patterns.performance}

## Modern UI Compliance
- **Focus Patterns**: ${this.report.modernUI.focus} files
- **Transition Patterns**: ${this.report.modernUI.transitions} files
- **Accessibility Patterns**: ${this.report.modernUI.accessibility} files

## Violations by Category

${Object.entries(violationsByCategory).map(([category, violations]) => `
### ${category.toUpperCase()}
${violations.map(v => `- **${path.basename(v.file)}** (${v.severity}): ${v.message}
  - Examples: ${v.examples.join(', ')}`).join('\n')}
`).join('\n')}

## Recommendations

### Grid Patterns
- Use responsive grid classes: \`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4\`
- Start with single column for mobile, scale up for larger screens
- Consider auto-fit for dynamic layouts: \`grid-cols-[repeat(auto-fit,minmax(250px,1fr))]\`

### Flex Patterns
- Use responsive flex direction: \`flex-col md:flex-row\`
- Start with column layout for mobile, row for larger screens
- Use flex-wrap appropriately: \`flex-wrap md:flex-nowrap\`

### Typography Patterns
- Use responsive text sizes: \`text-sm md:text-base lg:text-lg\`
- Ensure text is readable on mobile (minimum 14px)
- Use appropriate line heights: \`leading-relaxed\`

### Spacing Patterns
- Use responsive spacing: \`p-4 md:p-6 lg:p-8\`
- Ensure touch targets are at least 40px
- Use consistent spacing scale

### Touch-Friendly Patterns
- Minimum touch target: 40px (\`min-h-10 min-w-10\`)
- Recommended touch target: 48px (\`h-12 w-12\`)
- Add hover states for desktop: \`hover:bg-muted\`

### Performance Patterns
- Use GPU acceleration: \`transform-gpu\`
- Optimize for mobile: \`will-change-transform\`
- Use efficient animations: \`transition-all duration-200\`

## Next Steps

1. **High Priority**: Fix all high severity violations
2. **Medium Priority**: Address medium severity issues
3. **Low Priority**: Consider low severity improvements
4. **Testing**: Test on actual mobile devices
5. **Performance**: Monitor performance metrics
6. **Accessibility**: Test with screen readers

## Best Practices

1. **Mobile-First**: Always start with mobile design
2. **Progressive Enhancement**: Add features for larger screens
3. **Touch-Friendly**: Ensure all interactive elements are touch-friendly
4. **Performance**: Optimize for mobile performance
5. **Accessibility**: Follow WCAG guidelines
6. **Testing**: Test on real devices and screen readers
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  async generateRecommendations() {
    console.log('💡 Generating recommendations...');
    
    const recommendationsPath = path.join(process.cwd(), 'MOBILE_FIRST_RECOMMENDATIONS.md');
    
    const recommendationsContent = `# Mobile-First Recommendations

Generated on: ${new Date().toISOString()}

## Quick Fixes

### Replace Desktop-First Grids
\`\`\`diff
- className="grid-cols-3"
+ className="grid-cols-1 md:grid-cols-3"
\`\`\`

### Replace Desktop-First Flex
\`\`\`diff
- className="flex-row"
+ className="flex-col md:flex-row"
\`\`\`

### Replace Large Text Without Scaling
\`\`\`diff
- className="text-2xl"
+ className="text-lg md:text-2xl"
\`\`\`

### Replace Large Spacing Without Scaling
\`\`\`diff
- className="p-8"
+ className="p-4 md:p-8"
\`\`\`

## Component Templates

### Mobile-First Card Component
\`\`\`tsx
<div className="bg-card border border-border rounded-lg p-4 md:p-6 lg:p-8">
  <h3 className="text-lg md:text-xl lg:text-2xl font-semibold mb-2 md:mb-4">
    {title}
  </h3>
  <p className="text-sm md:text-base text-muted-foreground">
    {description}
  </p>
</div>
\`\`\`

### Mobile-First Grid Layout
\`\`\`tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
  {items.map(item => (
    <div key={item.id} className="bg-card rounded-lg p-4">
      {item.content}
    </div>
  ))}
</div>
\`\`\`

### Touch-Friendly Button
\`\`\`tsx
<button className="min-h-10 min-w-10 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors duration-200">
  {children}
</button>
\`\`\`

## Testing Checklist

- [ ] Test on mobile devices (320px width)
- [ ] Test on tablets (768px width)
- [ ] Test on desktop (1024px+ width)
- [ ] Verify touch targets are at least 40px
- [ ] Check text readability on mobile
- [ ] Test with screen readers
- [ ] Verify performance on mobile networks
- [ ] Test with reduced motion preferences
- [ ] Check high contrast mode
- [ ] Verify keyboard navigation

## Performance Tips

1. Use \`transform-gpu\` for animations
2. Implement lazy loading for images
3. Use efficient CSS transitions
4. Optimize bundle size for mobile
5. Implement service worker for offline support
6. Use modern image formats (WebP, AVIF)
7. Implement proper caching strategies

## Accessibility Tips

1. Use semantic HTML elements
2. Provide proper ARIA labels
3. Ensure keyboard navigation works
4. Test with screen readers
5. Provide alternative text for images
6. Use sufficient color contrast
7. Implement focus management
8. Support reduced motion preferences
`;
    
    fs.writeFileSync(recommendationsPath, recommendationsContent, 'utf8');
    console.log(`💡 Recommendations saved to: ${recommendationsPath}`);
  }
}

// Run the validator
if (import.meta.url === `file://${process.argv[1]}`) {
  const validator = new MobileFirstValidator();
  validator.run().catch(console.error);
}

export default MobileFirstValidator;
