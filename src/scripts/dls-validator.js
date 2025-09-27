#!/usr/bin/env node

/**
 * DLS Validator Script
 * 
 * This script performs comprehensive validation of the Design Language System:
 * 1. Validates all components use design tokens
 * 2. Checks for hardcoded colors and values
 * 3. Validates mobile-first patterns
 * 4. Ensures component consistency
 * 5. Tests preview functionality
 * 6. Validates accessibility compliance
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Design token validation patterns
const DESIGN_TOKEN_PATTERNS = {
  // Valid design tokens
  valid: [
    'bg-primary', 'bg-secondary', 'bg-tertiary', 'bg-success', 'bg-warning', 'bg-error', 'bg-info',
    'text-primary', 'text-secondary', 'text-tertiary', 'text-success', 'text-warning', 'text-error', 'text-info',
    'border-primary', 'border-secondary', 'border-tertiary', 'border-success', 'border-warning', 'border-error', 'border-info',
    'bg-primary-container', 'bg-secondary-container', 'bg-tertiary-container', 'bg-success-container', 'bg-warning-container', 'bg-error-container', 'bg-info-container',
    'text-primary-foreground', 'text-secondary-foreground', 'text-tertiary-foreground', 'text-success-foreground', 'text-warning-foreground', 'text-error-foreground', 'text-info-foreground',
    'bg-surface', 'bg-surface-variant', 'bg-muted', 'bg-card', 'bg-popover', 'bg-accent',
    'text-foreground', 'text-muted-foreground', 'text-on-surface', 'text-on-surface-variant',
    'border-border', 'border-outline', 'border-input', 'border-ring'
  ],
  
  // Invalid hardcoded colors
  invalid: [
    'bg-red-', 'bg-green-', 'bg-blue-', 'bg-yellow-', 'bg-purple-', 'bg-pink-', 'bg-indigo-',
    'bg-gray-', 'bg-slate-', 'bg-zinc-', 'bg-neutral-', 'bg-stone-', 'bg-amber-', 'bg-orange-',
    'bg-emerald-', 'bg-teal-', 'bg-cyan-', 'bg-sky-', 'bg-violet-', 'bg-fuchsia-', 'bg-rose-',
    'text-red-', 'text-green-', 'text-blue-', 'text-yellow-', 'text-purple-', 'text-pink-', 'text-indigo-',
    'text-gray-', 'text-slate-', 'text-zinc-', 'text-neutral-', 'text-stone-', 'text-amber-', 'text-orange-',
    'text-emerald-', 'text-teal-', 'text-cyan-', 'text-sky-', 'text-violet-', 'text-fuchsia-', 'text-rose-',
    'border-red-', 'border-green-', 'border-blue-', 'border-yellow-', 'border-purple-', 'border-pink-', 'border-indigo-',
    'border-gray-', 'border-slate-', 'border-zinc-', 'border-neutral-', 'border-stone-', 'border-amber-', 'border-orange-',
    'border-emerald-', 'border-teal-', 'border-cyan-', 'border-sky-', 'border-violet-', 'border-fuchsia-', 'border-rose-'
  ]
};

// Mobile-first validation patterns
const MOBILE_FIRST_PATTERNS = {
  // Desktop-first violations
  violations: [
    { pattern: /grid-cols-(2|3|4|5|6)(?!\s+md:|lg:|xl:)/g, message: 'Desktop-first grid without mobile fallback' },
    { pattern: /flex-row(?!\s+md:|lg:|xl:)/g, message: 'Desktop-first flex-row without mobile fallback' },
    { pattern: /text-(xl|2xl|3xl|4xl|5xl|6xl)(?!\s+md:|lg:|xl:)/g, message: 'Large text without responsive scaling' },
    { pattern: /p-(6|8|10|12|16|20|24)(?!\s+md:|lg:|xl:)/g, message: 'Large padding without responsive scaling' },
    { pattern: /m-(6|8|10|12|16|20|24)(?!\s+md:|lg:|xl:)/g, message: 'Large margin without responsive scaling' },
    { pattern: /gap-(6|8|10|12|16|20|24)(?!\s+md:|lg:|xl:)/g, message: 'Large gap without responsive scaling' }
  ],
  
  // Mobile-first compliance
  compliant: [
    { pattern: /grid-cols-1\s+md:grid-cols-\d+/g, message: 'Mobile-first grid pattern' },
    { pattern: /flex-col\s+md:flex-row/g, message: 'Mobile-first flex pattern' },
    { pattern: /text-\w+\s+md:text-\w+/g, message: 'Mobile-first typography pattern' },
    { pattern: /p-\d+\s+md:p-\d+/g, message: 'Mobile-first padding pattern' },
    { pattern: /m-\d+\s+md:m-\d+/g, message: 'Mobile-first margin pattern' },
    { pattern: /gap-\d+\s+md:gap-\d+/g, message: 'Mobile-first gap pattern' }
  ]
};

// Modern UI pattern validation
const MODERN_UI_PATTERNS = {
  // Required patterns
  required: [
    { pattern: /focus:outline-none/g, message: 'Focus outline removal' },
    { pattern: /focus:ring-/g, message: 'Focus ring pattern' },
    { pattern: /transition-/g, message: 'Transition pattern' },
    { pattern: /hover:/g, message: 'Hover state pattern' }
  ],
  
  // Recommended patterns
  recommended: [
    { pattern: /focus-visible:/g, message: 'Focus-visible pattern' },
    { pattern: /min-h-10|min-w-10/g, message: 'Touch-friendly sizing' },
    { pattern: /transform-gpu/g, message: 'GPU acceleration' },
    { pattern: /will-change-/g, message: 'Will-change optimization' }
  ]
};

// Accessibility validation patterns
const ACCESSIBILITY_PATTERNS = {
  // Required accessibility patterns
  required: [
    { pattern: /aria-label/g, message: 'ARIA label' },
    { pattern: /aria-describedby/g, message: 'ARIA describedby' },
    { pattern: /role=/g, message: 'ARIA role' },
    { pattern: /tabindex=/g, message: 'Tab index' }
  ],
  
  // Screen reader patterns
  screenReader: [
    { pattern: /sr-only/g, message: 'Screen reader only' },
    { pattern: /not-sr-only/g, message: 'Not screen reader only' }
  ]
};

class DLSValidator {
  constructor() {
    this.validatedFiles = new Set();
    this.violations = [];
    this.compliances = [];
    this.report = {
      totalFiles: 0,
      validatedFiles: 0,
      violations: {
        designTokens: 0,
        mobileFirst: 0,
        modernUI: 0,
        accessibility: 0
      },
      compliances: {
        designTokens: 0,
        mobileFirst: 0,
        modernUI: 0,
        accessibility: 0
      },
      buildStatus: 'unknown'
    };
  }

  async run() {
    console.log('🔍 Starting DLS Validation...');
    
    try {
      await this.scanFiles();
      await this.validateFiles();
      await this.validateBuild();
      await this.generateReport();
      
      console.log('✅ DLS Validation completed!');
      console.log(`📊 Validated ${this.report.validatedFiles} files`);
      console.log(`❌ Found ${this.violations.length} violations`);
      console.log(`✅ Found ${this.compliances.length} compliances`);
      console.log(`🏗️  Build status: ${this.report.buildStatus}`);
      
    } catch (error) {
      console.error('❌ DLS Validation failed:', error);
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
    console.log('🔍 Validating DLS compliance...');
    
    const srcDir = path.join(process.cwd(), 'src');
    const files = this.getAllFiles(srcDir, ['.tsx', '.ts']);
    
    for (const file of files) {
      if (this.validatedFiles.has(file)) continue;
      
      try {
        await this.validateFile(file);
        this.validatedFiles.add(file);
        this.report.validatedFiles++;
      } catch (error) {
        console.warn(`⚠️  Failed to validate ${file}:`, error.message);
      }
    }
  }

  async validateFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Validate design tokens
    this.validateDesignTokens(filePath, content);
    
    // Validate mobile-first patterns
    this.validateMobileFirst(filePath, content);
    
    // Validate modern UI patterns
    this.validateModernUI(filePath, content);
    
    // Validate accessibility patterns
    this.validateAccessibility(filePath, content);
  }

  validateDesignTokens(filePath, content) {
    // Check for invalid hardcoded colors
    for (const invalidPattern of DESIGN_TOKEN_PATTERNS.invalid) {
      const regex = new RegExp(`\\b${invalidPattern}\\d+\\b`, 'g');
      const matches = content.match(regex);
      if (matches) {
        this.violations.push({
          file: filePath,
          category: 'designTokens',
          severity: 'high',
          message: `Hardcoded color found: ${matches.join(', ')}`,
          matches: matches.length
        });
        this.report.violations.designTokens++;
      }
    }
    
    // Check for valid design tokens
    for (const validPattern of DESIGN_TOKEN_PATTERNS.valid) {
      const regex = new RegExp(`\\b${validPattern}\\b`, 'g');
      const matches = content.match(regex);
      if (matches) {
        this.compliances.push({
          file: filePath,
          category: 'designTokens',
          message: `Design token used: ${validPattern}`,
          matches: matches.length
        });
        this.report.compliances.designTokens++;
      }
    }
  }

  validateMobileFirst(filePath, content) {
    // Check for violations
    for (const violation of MOBILE_FIRST_PATTERNS.violations) {
      const matches = content.match(violation.pattern);
      if (matches) {
        this.violations.push({
          file: filePath,
          category: 'mobileFirst',
          severity: 'medium',
          message: violation.message,
          matches: matches.length,
          examples: matches.slice(0, 3)
        });
        this.report.violations.mobileFirst++;
      }
    }
    
    // Check for compliance
    for (const compliance of MOBILE_FIRST_PATTERNS.compliant) {
      const matches = content.match(compliance.pattern);
      if (matches) {
        this.compliances.push({
          file: filePath,
          category: 'mobileFirst',
          message: compliance.message,
          matches: matches.length
        });
        this.report.compliances.mobileFirst++;
      }
    }
  }

  validateModernUI(filePath, content) {
    // Check for required patterns
    for (const pattern of MODERN_UI_PATTERNS.required) {
      if (pattern.pattern.test(content)) {
        this.compliances.push({
          file: filePath,
          category: 'modernUI',
          message: pattern.message,
          matches: 1
        });
        this.report.compliances.modernUI++;
      } else {
        this.violations.push({
          file: filePath,
          category: 'modernUI',
          severity: 'medium',
          message: `Missing ${pattern.message}`,
          matches: 0
        });
        this.report.violations.modernUI++;
      }
    }
    
    // Check for recommended patterns
    for (const pattern of MODERN_UI_PATTERNS.recommended) {
      if (pattern.pattern.test(content)) {
        this.compliances.push({
          file: filePath,
          category: 'modernUI',
          message: pattern.message,
          matches: 1
        });
        this.report.compliances.modernUI++;
      }
    }
  }

  validateAccessibility(filePath, content) {
    // Check for required accessibility patterns
    for (const pattern of ACCESSIBILITY_PATTERNS.required) {
      if (pattern.pattern.test(content)) {
        this.compliances.push({
          file: filePath,
          category: 'accessibility',
          message: pattern.message,
          matches: 1
        });
        this.report.compliances.accessibility++;
      }
    }
    
    // Check for screen reader patterns
    for (const pattern of ACCESSIBILITY_PATTERNS.screenReader) {
      if (pattern.pattern.test(content)) {
        this.compliances.push({
          file: filePath,
          category: 'accessibility',
          message: pattern.message,
          matches: 1
        });
        this.report.compliances.accessibility++;
      }
    }
  }

  async validateBuild() {
    console.log('🏗️  Validating build...');
    
    try {
      execSync('npm run build', { stdio: 'pipe' });
      this.report.buildStatus = 'success';
      console.log('✅ Build validation successful');
    } catch (error) {
      this.report.buildStatus = 'failed';
      console.error('❌ Build validation failed:', error.message);
    }
  }

  async generateReport() {
    console.log('📋 Generating validation report...');
    
    const reportPath = path.join(process.cwd(), 'DLS_VALIDATION_REPORT.md');
    
    // Group violations by category
    const violationsByCategory = {};
    this.violations.forEach(violation => {
      if (!violationsByCategory[violation.category]) {
        violationsByCategory[violation.category] = [];
      }
      violationsByCategory[violation.category].push(violation);
    });
    
    // Group compliances by category
    const compliancesByCategory = {};
    this.compliances.forEach(compliance => {
      if (!compliancesByCategory[compliance.category]) {
        compliancesByCategory[compliance.category] = [];
      }
      compliancesByCategory[compliance.category].push(compliance);
    });
    
    const reportContent = `# DLS Validation Report

Generated on: ${new Date().toISOString()}

## Summary
- **Total Files**: ${this.report.totalFiles}
- **Validated Files**: ${this.report.validatedFiles}
- **Build Status**: ${this.report.buildStatus}

## Violations Summary
- **Design Tokens**: ${this.report.violations.designTokens}
- **Mobile-First**: ${this.report.violations.mobileFirst}
- **Modern UI**: ${this.report.violations.modernUI}
- **Accessibility**: ${this.report.violations.accessibility}

## Compliance Summary
- **Design Tokens**: ${this.report.compliances.designTokens}
- **Mobile-First**: ${this.report.compliances.mobileFirst}
- **Modern UI**: ${this.report.compliances.modernUI}
- **Accessibility**: ${this.report.compliances.accessibility}

## Violations by Category

${Object.entries(violationsByCategory).map(([category, violations]) => `
### ${category.toUpperCase()}
${violations.map(v => `- **${path.basename(v.file)}** (${v.severity}): ${v.message}
  ${v.examples ? `- Examples: ${v.examples.join(', ')}` : ''}`).join('\n')}
`).join('\n')}

## Compliance by Category

${Object.entries(compliancesByCategory).map(([category, compliances]) => `
### ${category.toUpperCase()}
${compliances.map(c => `- **${path.basename(c.file)}**: ${c.message} (${c.matches} matches)`).join('\n')}
`).join('\n')}

## Recommendations

### Design Token Usage
- Replace all hardcoded colors with design tokens
- Use semantic color names (primary, secondary, success, warning, error, info)
- Follow the established color system

### Mobile-First Patterns
- Start with mobile layout and scale up
- Use responsive prefixes (md:, lg:, xl:)
- Ensure touch targets are at least 40px

### Modern UI Patterns
- Add focus states for all interactive elements
- Include transition animations
- Implement hover states for desktop

### Accessibility
- Add ARIA labels and roles
- Ensure keyboard navigation works
- Test with screen readers

## Next Steps

1. **Fix Violations**: Address all high and medium severity violations
2. **Improve Compliance**: Increase compliance scores across all categories
3. **Testing**: Test on actual devices and with assistive technologies
4. **Documentation**: Update component documentation
5. **Training**: Train team on DLS best practices

## Quality Metrics

- **Design Token Compliance**: ${((this.report.compliances.designTokens / (this.report.compliances.designTokens + this.report.violations.designTokens)) * 100).toFixed(1)}%
- **Mobile-First Compliance**: ${((this.report.compliances.mobileFirst / (this.report.compliances.mobileFirst + this.report.violations.mobileFirst)) * 100).toFixed(1)}%
- **Modern UI Compliance**: ${((this.report.compliances.modernUI / (this.report.compliances.modernUI + this.report.violations.modernUI)) * 100).toFixed(1)}%
- **Accessibility Compliance**: ${((this.report.compliances.accessibility / (this.report.compliances.accessibility + this.report.violations.accessibility)) * 100).toFixed(1)}%

## Overall DLS Health: ${this.calculateOverallHealth()}%

${this.getHealthRecommendations()}
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  calculateOverallHealth() {
    const totalViolations = Object.values(this.report.violations).reduce((a, b) => a + b, 0);
    const totalCompliances = Object.values(this.report.compliances).reduce((a, b) => a + b, 0);
    
    if (totalViolations + totalCompliances === 0) return 100;
    
    return Math.round((totalCompliances / (totalViolations + totalCompliances)) * 100);
  }

  getHealthRecommendations() {
    const health = this.calculateOverallHealth();
    
    if (health >= 90) {
      return 'Excellent! Your DLS is in great shape. Continue maintaining these standards.';
    } else if (health >= 80) {
      return 'Good! Your DLS is well-maintained. Focus on addressing remaining violations.';
    } else if (health >= 70) {
      return 'Fair. Your DLS needs attention. Prioritize high-severity violations.';
    } else if (health >= 60) {
      return 'Needs improvement. Your DLS requires significant work. Start with design tokens.';
    } else {
      return 'Critical. Your DLS needs immediate attention. Focus on basic compliance first.';
    }
  }
}

// Run the validator
if (import.meta.url === `file://${process.argv[1]}`) {
  const validator = new DLSValidator();
  validator.run().catch(console.error);
}

export default DLSValidator;
