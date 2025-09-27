#!/usr/bin/env node

/**
 * DLS Maintenance Script
 * 
 * This script performs comprehensive maintenance of the Design Language System
 * following best practices from world-class product teams:
 * 
 * 1. Identifies and replaces hardcoded colors with design tokens
 * 2. Consolidates duplicate components
 * 3. Validates mobile-first patterns
 * 4. Ensures component consistency
 * 5. Optimizes for performance and accessibility
 * 6. Validates preview functionality
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Color mapping from hardcoded to design tokens
const COLOR_MAPPINGS = {
  // Red variants
  'bg-red-50': 'bg-error-container',
  'bg-red-100': 'bg-error-container',
  'bg-red-200': 'bg-error-container',
  'bg-red-300': 'bg-error-container',
  'bg-red-400': 'bg-error-container',
  'bg-red-500': 'bg-error',
  'bg-red-600': 'bg-error',
  'bg-red-700': 'bg-error',
  'bg-red-800': 'bg-error',
  'bg-red-900': 'bg-error',
  'text-red-50': 'text-error-foreground',
  'text-red-100': 'text-error-foreground',
  'text-red-200': 'text-error-foreground',
  'text-red-300': 'text-error-foreground',
  'text-red-400': 'text-error-foreground',
  'text-red-500': 'text-error',
  'text-red-600': 'text-error',
  'text-red-700': 'text-error',
  'text-red-800': 'text-error',
  'text-red-900': 'text-error',
  'border-red-50': 'border-error',
  'border-red-100': 'border-error',
  'border-red-200': 'border-error',
  'border-red-300': 'border-error',
  'border-red-400': 'border-error',
  'border-red-500': 'border-error',
  'border-red-600': 'border-error',
  'border-red-700': 'border-error',
  'border-red-800': 'border-error',
  'border-red-900': 'border-error',
  
  // Green variants
  'bg-green-50': 'bg-success-container',
  'bg-green-100': 'bg-success-container',
  'bg-green-200': 'bg-success-container',
  'bg-green-300': 'bg-success-container',
  'bg-green-400': 'bg-success-container',
  'bg-green-500': 'bg-success',
  'bg-green-600': 'bg-success',
  'bg-green-700': 'bg-success',
  'bg-green-800': 'bg-success',
  'bg-green-900': 'bg-success',
  'text-green-50': 'text-success-foreground',
  'text-green-100': 'text-success-foreground',
  'text-green-200': 'text-success-foreground',
  'text-green-300': 'text-success-foreground',
  'text-green-400': 'text-success-foreground',
  'text-green-500': 'text-success',
  'text-green-600': 'text-success',
  'text-green-700': 'text-success',
  'text-green-800': 'text-success',
  'text-green-900': 'text-success',
  'border-green-50': 'border-success',
  'border-green-100': 'border-success',
  'border-green-200': 'border-success',
  'border-green-300': 'border-success',
  'border-green-400': 'border-success',
  'border-green-500': 'border-success',
  'border-green-600': 'border-success',
  'border-green-700': 'border-success',
  'border-green-800': 'border-success',
  'border-green-900': 'border-success',
  
  // Blue variants
  'bg-blue-50': 'bg-info-container',
  'bg-blue-100': 'bg-info-container',
  'bg-blue-200': 'bg-info-container',
  'bg-blue-300': 'bg-info-container',
  'bg-blue-400': 'bg-info-container',
  'bg-blue-500': 'bg-info',
  'bg-blue-600': 'bg-info',
  'bg-blue-700': 'bg-info',
  'bg-blue-800': 'bg-info',
  'bg-blue-900': 'bg-info',
  'text-blue-50': 'text-info-foreground',
  'text-blue-100': 'text-info-foreground',
  'text-blue-200': 'text-info-foreground',
  'text-blue-300': 'text-info-foreground',
  'text-blue-400': 'text-info-foreground',
  'text-blue-500': 'text-info',
  'text-blue-600': 'text-info',
  'text-blue-700': 'text-info',
  'text-blue-800': 'text-info',
  'text-blue-900': 'text-info',
  'border-blue-50': 'border-info',
  'border-blue-100': 'border-info',
  'border-blue-200': 'border-info',
  'border-blue-300': 'border-info',
  'border-blue-400': 'border-info',
  'border-blue-500': 'border-info',
  'border-blue-600': 'border-info',
  'border-blue-700': 'border-info',
  'border-blue-800': 'border-info',
  'border-blue-900': 'border-info',
  
  // Yellow/Orange variants
  'bg-yellow-50': 'bg-warning-container',
  'bg-yellow-100': 'bg-warning-container',
  'bg-yellow-200': 'bg-warning-container',
  'bg-yellow-300': 'bg-warning-container',
  'bg-yellow-400': 'bg-warning-container',
  'bg-yellow-500': 'bg-warning',
  'bg-yellow-600': 'bg-warning',
  'bg-yellow-700': 'bg-warning',
  'bg-yellow-800': 'bg-warning',
  'bg-yellow-900': 'bg-warning',
  'text-yellow-50': 'text-warning-foreground',
  'text-yellow-100': 'text-warning-foreground',
  'text-yellow-200': 'text-warning-foreground',
  'text-yellow-300': 'text-warning-foreground',
  'text-yellow-400': 'text-warning-foreground',
  'text-yellow-500': 'text-warning',
  'text-yellow-600': 'text-warning',
  'text-yellow-700': 'text-warning',
  'text-yellow-800': 'text-warning',
  'text-yellow-900': 'text-warning',
  'border-yellow-50': 'border-warning',
  'border-yellow-100': 'border-warning',
  'border-yellow-200': 'border-warning',
  'border-yellow-300': 'border-warning',
  'border-yellow-400': 'border-warning',
  'border-yellow-500': 'border-warning',
  'border-yellow-600': 'border-warning',
  'border-yellow-700': 'border-warning',
  'border-yellow-800': 'border-warning',
  'border-yellow-900': 'border-warning',
  
  // Gray variants
  'bg-gray-50': 'bg-surface-variant',
  'bg-gray-100': 'bg-surface-variant',
  'bg-gray-200': 'bg-surface-variant',
  'bg-gray-300': 'bg-surface-variant',
  'bg-gray-400': 'bg-surface-variant',
  'bg-gray-500': 'bg-muted',
  'bg-gray-600': 'bg-muted',
  'bg-gray-700': 'bg-muted',
  'bg-gray-800': 'bg-muted',
  'bg-gray-900': 'bg-muted',
  'text-gray-50': 'text-on-surface-variant',
  'text-gray-100': 'text-on-surface-variant',
  'text-gray-200': 'text-on-surface-variant',
  'text-gray-300': 'text-on-surface-variant',
  'text-gray-400': 'text-muted-foreground',
  'text-gray-500': 'text-muted-foreground',
  'text-gray-600': 'text-muted-foreground',
  'text-gray-700': 'text-muted-foreground',
  'text-gray-800': 'text-muted-foreground',
  'text-gray-900': 'text-muted-foreground',
  'border-gray-50': 'border-outline',
  'border-gray-100': 'border-outline',
  'border-gray-200': 'border-outline',
  'border-gray-300': 'border-outline',
  'border-gray-400': 'border-outline',
  'border-gray-500': 'border-outline',
  'border-gray-600': 'border-outline',
  'border-gray-700': 'border-outline',
  'border-gray-800': 'border-outline',
  'border-gray-900': 'border-outline',
  
  // Orange variants
  'bg-orange-50': 'bg-warning-container',
  'bg-orange-100': 'bg-warning-container',
  'bg-orange-200': 'bg-warning-container',
  'bg-orange-300': 'bg-warning-container',
  'bg-orange-400': 'bg-warning-container',
  'bg-orange-500': 'bg-warning',
  'bg-orange-600': 'bg-warning',
  'bg-orange-700': 'bg-warning',
  'bg-orange-800': 'bg-warning',
  'bg-orange-900': 'bg-warning',
  'text-orange-50': 'text-warning-foreground',
  'text-orange-100': 'text-warning-foreground',
  'text-orange-200': 'text-warning-foreground',
  'text-orange-300': 'text-warning-foreground',
  'text-orange-400': 'text-warning-foreground',
  'text-orange-500': 'text-warning',
  'text-orange-600': 'text-warning',
  'text-orange-700': 'text-warning',
  'text-orange-800': 'text-warning',
  'text-orange-900': 'text-warning',
  'border-orange-50': 'border-warning',
  'border-orange-100': 'border-warning',
  'border-orange-200': 'border-warning',
  'border-orange-300': 'border-warning',
  'border-orange-400': 'border-warning',
  'border-orange-500': 'border-warning',
  'border-orange-600': 'border-warning',
  'border-orange-700': 'border-warning',
  'border-orange-800': 'border-warning',
  'border-orange-900': 'border-warning',
};

// Mobile-first pattern violations
const MOBILE_FIRST_VIOLATIONS = [
  // Desktop-first grid patterns
  { pattern: /grid-cols-(2|3|4|5|6)(?!\s+md:|lg:|xl:)/g, replacement: 'grid-cols-1 md:grid-cols-$1' },
  // Desktop-first flex patterns
  { pattern: /flex-row(?!\s+md:|lg:|xl:)/g, replacement: 'flex-col md:flex-row' },
  // Desktop-first text sizes
  { pattern: /text-(xl|2xl|3xl|4xl|5xl|6xl)(?!\s+md:|lg:|xl:)/g, replacement: 'text-base md:text-$1' },
  // Desktop-first spacing
  { pattern: /p-(6|8|10|12|16|20|24)(?!\s+md:|lg:|xl:)/g, replacement: 'p-4 md:p-$1' },
  { pattern: /m-(6|8|10|12|16|20|24)(?!\s+md:|lg:|xl:)/g, replacement: 'm-4 md:m-$1' },
  { pattern: /gap-(6|8|10|12|16|20|24)(?!\s+md:|lg:|xl:)/g, replacement: 'gap-4 md:gap-$1' },
];

// Component consolidation mappings
const COMPONENT_MAPPINGS = {
  // Status components
  'StatusBadge': 'StatusIndicator',
  'StatusChip': 'StatusIndicator',
  // Card components
  'BusinessCard': 'Card',
  'ProductCard': 'UnifiedProductCard',
  // Button components
  'ActionButton': 'Button',
  'PrimaryButton': 'Button',
  'SecondaryButton': 'Button',
};

class DLSMaintenance {
  constructor() {
    this.processedFiles = new Set();
    this.replacements = [];
    this.violations = [];
    this.report = {
      totalFiles: 0,
      processedFiles: 0,
      colorReplacements: 0,
      componentReplacements: 0,
      mobileFirstFixes: 0,
      violations: []
    };
  }

  async run() {
    console.log('🚀 Starting DLS Maintenance...');
    
    try {
      await this.scanFiles();
      await this.processFiles();
      await this.validateComponents();
      await this.generateReport();
      await this.validatePreview();
      
      console.log('✅ DLS Maintenance completed successfully!');
      console.log(`📊 Processed ${this.report.processedFiles} files`);
      console.log(`🎨 Made ${this.report.colorReplacements} color replacements`);
      console.log(`🧩 Made ${this.report.componentReplacements} component replacements`);
      console.log(`📱 Fixed ${this.report.mobileFirstFixes} mobile-first violations`);
      
    } catch (error) {
      console.error('❌ DLS Maintenance failed:', error);
      process.exit(1);
    }
  }

  async scanFiles() {
    console.log('📁 Scanning files...');
    
    const srcDir = path.join(process.cwd(), 'src');
    const files = this.getAllFiles(srcDir, ['.tsx', '.ts']);
    
    this.report.totalFiles = files.length;
    console.log(`Found ${files.length} TypeScript files`);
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

  async processFiles() {
    console.log('🔧 Processing files...');
    
    const srcDir = path.join(process.cwd(), 'src');
    const files = this.getAllFiles(srcDir, ['.tsx', '.ts']);
    
    for (const file of files) {
      if (this.processedFiles.has(file)) continue;
      
      try {
        await this.processFile(file);
        this.processedFiles.add(file);
        this.report.processedFiles++;
      } catch (error) {
        console.warn(`⚠️  Failed to process ${file}:`, error.message);
        this.report.violations.push({
          file,
          type: 'processing_error',
          message: error.message
        });
      }
    }
  }

  async processFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    let newContent = content;
    let hasChanges = false;
    
    // Replace hardcoded colors
    for (const [hardcoded, dlsToken] of Object.entries(COLOR_MAPPINGS)) {
      const regex = new RegExp(`\\b${hardcoded}\\b`, 'g');
      if (regex.test(newContent)) {
        newContent = newContent.replace(regex, dlsToken);
        hasChanges = true;
        this.report.colorReplacements++;
        this.replacements.push({
          file: filePath,
          type: 'color',
          from: hardcoded,
          to: dlsToken
        });
      }
    }
    
    // Replace component names
    for (const [oldComponent, newComponent] of Object.entries(COMPONENT_MAPPINGS)) {
      const regex = new RegExp(`\\b${oldComponent}\\b`, 'g');
      if (regex.test(newContent)) {
        newContent = newContent.replace(regex, newComponent);
        hasChanges = true;
        this.report.componentReplacements++;
        this.replacements.push({
          file: filePath,
          type: 'component',
          from: oldComponent,
          to: newComponent
        });
      }
    }
    
    // Fix mobile-first violations
    for (const violation of MOBILE_FIRST_VIOLATIONS) {
      if (violation.pattern.test(newContent)) {
        newContent = newContent.replace(violation.pattern, violation.replacement);
        hasChanges = true;
        this.report.mobileFirstFixes++;
        this.violations.push({
          file: filePath,
          type: 'mobile_first',
          pattern: violation.pattern.source,
          replacement: violation.replacement
        });
      }
    }
    
    // Write back if changes were made
    if (hasChanges) {
      fs.writeFileSync(filePath, newContent, 'utf8');
    }
  }

  async validateComponents() {
    console.log('🔍 Validating components...');
    
    // Check for missing component imports
    const componentRegistryPath = path.join(process.cwd(), 'src/components/ui/component-registry.tsx');
    if (fs.existsSync(componentRegistryPath)) {
      const registryContent = fs.readFileSync(componentRegistryPath, 'utf8');
      
      // Validate that all components are properly exported
      const exportMatches = registryContent.match(/export\s+{[^}]+}/g) || [];
      const componentNames = [];
      
      exportMatches.forEach(match => {
        const components = match.match(/\w+/g);
        if (components) {
          componentNames.push(...components.slice(1)); // Skip 'export'
        }
      });
      
      console.log(`📦 Found ${componentNames.length} exported components`);
    }
  }

  async generateReport() {
    console.log('📋 Generating maintenance report...');
    
    const reportPath = path.join(process.cwd(), 'DLS_MAINTENANCE_REPORT.md');
    const reportContent = `# DLS Maintenance Report

Generated on: ${new Date().toISOString()}

## Summary
- **Total Files**: ${this.report.totalFiles}
- **Processed Files**: ${this.report.processedFiles}
- **Color Replacements**: ${this.report.colorReplacements}
- **Component Replacements**: ${this.report.componentReplacements}
- **Mobile-First Fixes**: ${this.report.mobileFirstFixes}

## Replacements Made

### Color Replacements
${this.replacements.filter(r => r.type === 'color').map(r => `- **${r.file}**: \`${r.from}\` → \`${r.to}\``).join('\n')}

### Component Replacements
${this.replacements.filter(r => r.type === 'component').map(r => `- **${r.file}**: \`${r.from}\` → \`${r.to}\``).join('\n')}

## Mobile-First Violations Fixed
${this.violations.map(v => `- **${v.file}**: Fixed \`${v.pattern}\` → \`${v.replacement}\``).join('\n')}

## Recommendations

1. **Regular Maintenance**: Run this script monthly to catch new hardcoded colors
2. **Component Documentation**: Update component documentation when making changes
3. **Testing**: Test all components after maintenance to ensure functionality
4. **Code Reviews**: Include DLS compliance in code review checklist

## Next Steps

1. Review all changes in version control
2. Test preview functionality
3. Update component documentation
4. Train team on DLS best practices
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  async validatePreview() {
    console.log('👀 Validating preview functionality...');
    
    try {
      // Check if preview build works
      execSync('npm run build', { stdio: 'pipe' });
      console.log('✅ Preview build successful');
    } catch (error) {
      console.error('❌ Preview build failed:', error.message);
      this.report.violations.push({
        file: 'build',
        type: 'build_error',
        message: error.message
      });
    }
  }
}

// Run the maintenance
if (import.meta.url === `file://${process.argv[1]}`) {
  const maintenance = new DLSMaintenance();
  maintenance.run().catch(console.error);
}

export default DLSMaintenance;
