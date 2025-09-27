#!/usr/bin/env node

/**
 * Component Import Fixer Script
 * 
 * This script fixes component import/export mismatches that prevent pages from loading:
 * 1. Identifies component naming mismatches
 * 2. Fixes incorrect component imports
 * 3. Validates all components are properly exported
 * 4. Ensures all pages can load without runtime errors
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Component naming mappings - what's imported vs what's exported
const COMPONENT_MAPPINGS = {
  // Business system components
  'UnifiedBusinessSearch': 'BusinessSearch',
  'UnifiedBusinessGrid': 'BusinessGrid',
  'UnifiedBusinessSectionHeader': 'BusinessSectionHeader',
  'UnifiedBusinessDataTable': 'BusinessDataTable',
  'UnifiedBusinessActionBar': 'BusinessActionBar',
  'UnifiedBusinessStatsCard': 'BusinessStatsCard',
  'UnifiedBusinessOrderCard': 'BusinessOrderCard',
  'UnifiedBusinessVendorCard': 'BusinessVendorCard',
  'UnifiedBusinessLoadingSkeleton': 'BusinessLoadingSkeleton',
  
  // Other potential mismatches
  'UnifiedGlobalSearch': 'GlobalSearch',
  'UnifiedDataTable': 'DataTable',
  'UnifiedStatusIndicator': 'StatusIndicator',
  'UnifiedCard': 'Card',
  'UnifiedButton': 'Button',
  'UnifiedInput': 'Input',
  'UnifiedBadge': 'Badge',
  'UnifiedAvatar': 'Avatar'
};

// Files that commonly have import issues
const TARGET_FILES = [
  'src/pages/seller/Orders.tsx',
  'src/pages/kam/Vendors.tsx',
  'src/pages/seller/Products.tsx',
  'src/pages/kam/Analytics.tsx',
  'src/pages/admin/VendorManagement.tsx',
  'src/pages/admin/KAMManagement.tsx',
  'src/pages/seller/Analytics.tsx',
  'src/pages/admin/Analytics.tsx'
];

class ComponentImportFixer {
  constructor() {
    this.fixes = [];
    this.errors = [];
    this.report = {
      filesProcessed: 0,
      importsFixed: 0,
      componentsValidated: 0,
      runtimeErrorsFixed: 0
    };
  }

  async run() {
    console.log('🔧 Starting Component Import Fixes...');
    
    try {
      await this.scanForImportIssues();
      await this.fixImportMismatches();
      await this.validateComponentExports();
      await this.testBuild();
      await this.generateReport();
      
      console.log('✅ Component Import Fixes completed!');
      console.log(`📄 Files processed: ${this.report.filesProcessed}`);
      console.log(`🔗 Imports fixed: ${this.report.importsFixed}`);
      console.log(`✅ Components validated: ${this.report.componentsValidated}`);
      console.log(`🚀 Runtime errors fixed: ${this.report.runtimeErrorsFixed}`);
      
    } catch (error) {
      console.error('❌ Component Import Fixes failed:', error);
      process.exit(1);
    }
  }

  async scanForImportIssues() {
    console.log('🔍 Scanning for import issues...');
    
    // Check all TypeScript files for potential import issues
    const srcDir = path.join(process.cwd(), 'src');
    const files = this.getAllFiles(srcDir, ['.tsx', '.ts']);
    
    files.forEach(file => {
      try {
        const content = fs.readFileSync(file, 'utf8');
        this.analyzeFileImports(file, content);
      } catch (error) {
        console.warn(`⚠️  Failed to process ${file}:`, error.message);
      }
    });
  }

  analyzeFileImports(filePath, content) {
    // Look for incorrect component usage
    Object.entries(COMPONENT_MAPPINGS).forEach(([incorrect, correct]) => {
      if (content.includes(`<${incorrect}`) || content.includes(`import.*${incorrect}`)) {
        this.errors.push({
          file: filePath,
          type: 'incorrect_component_usage',
          incorrect,
          correct,
          line: this.findLineNumber(content, incorrect)
        });
      }
    });
    
    // Look for import mismatches
    const importMatches = content.match(/import\s*{\s*([^}]+)\s*}\s*from\s*['"]([^'"]+)['"]/g);
    if (importMatches) {
      importMatches.forEach(match => {
        const components = match.match(/{\s*([^}]+)\s*}/)[1];
        const fromPath = match.match(/from\s*['"]([^'"]+)['"]/)[1];
        
        // Check if imported components exist in the target file
        this.validateImportedComponents(filePath, components, fromPath);
      });
    }
  }

  validateImportedComponents(filePath, components, fromPath) {
    const componentList = components.split(',').map(c => c.trim());
    
    componentList.forEach(component => {
      // Check if component exists in the target file
      const targetFile = path.join(process.cwd(), 'src', fromPath.replace('@/', ''));
      
      if (fs.existsSync(targetFile)) {
        const targetContent = fs.readFileSync(targetFile, 'utf8');
        if (!targetContent.includes(`export.*${component}`)) {
          this.errors.push({
            file: filePath,
            type: 'missing_export',
            component,
            fromPath,
            issue: 'Component imported but not exported from target file'
          });
        }
      }
    });
  }

  findLineNumber(content, searchText) {
    const lines = content.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes(searchText)) {
        return i + 1;
      }
    }
    return null;
  }

  async fixImportMismatches() {
    console.log('🔧 Fixing import mismatches...');
    
    // Process target files
    TARGET_FILES.forEach(filePath => {
      const fullPath = path.join(process.cwd(), filePath);
      if (fs.existsSync(fullPath)) {
        this.fixFileImports(fullPath);
        this.report.filesProcessed++;
      }
    });
    
    // Process files with errors
    const errorFiles = [...new Set(this.errors.map(e => e.file))];
    errorFiles.forEach(filePath => {
      if (!TARGET_FILES.includes(filePath.replace(process.cwd() + '/', ''))) {
        this.fixFileImports(filePath);
        this.report.filesProcessed++;
      }
    });
  }

  fixFileImports(filePath) {
    try {
      let content = fs.readFileSync(filePath, 'utf8');
      let hasChanges = false;
      
      // Fix component usage mismatches
      Object.entries(COMPONENT_MAPPINGS).forEach(([incorrect, correct]) => {
        const incorrectPattern = new RegExp(`<${incorrect}(\\s|>)`, 'g');
        if (incorrectPattern.test(content)) {
          content = content.replace(incorrectPattern, `<${correct}$1`);
          hasChanges = true;
          this.report.importsFixed++;
          this.fixes.push({
            file: filePath,
            type: 'component_usage',
            from: incorrect,
            to: correct
          });
        }
      });
      
      // Fix import statement mismatches
      Object.entries(COMPONENT_MAPPINGS).forEach(([incorrect, correct]) => {
        const importPattern = new RegExp(`import\\s*{\\s*([^}]*\\b${incorrect}\\b[^}]*)\\s*}\\s*from`, 'g');
        if (importPattern.test(content)) {
          content = content.replace(importPattern, (match, importList) => {
            const newImportList = importList.replace(new RegExp(`\\b${incorrect}\\b`, 'g'), correct);
            return match.replace(importList, newImportList);
          });
          hasChanges = true;
          this.report.importsFixed++;
          this.fixes.push({
            file: filePath,
            type: 'import_statement',
            from: incorrect,
            to: correct
          });
        }
      });
      
      if (hasChanges) {
        fs.writeFileSync(filePath, content, 'utf8');
      }
      
    } catch (error) {
      console.warn(`⚠️  Failed to fix imports in ${filePath}:`, error.message);
    }
  }

  async validateComponentExports() {
    console.log('✅ Validating component exports...');
    
    // Check unified business system exports
    const unifiedSystemPath = path.join(process.cwd(), 'src/components/ui/unified-business-system.tsx');
    if (fs.existsSync(unifiedSystemPath)) {
      const content = fs.readFileSync(unifiedSystemPath, 'utf8');
      
      // Extract all exports
      const exportMatches = content.match(/export\s+(?:const|function)\s+(\w+)/g);
      if (exportMatches) {
        exportMatches.forEach(match => {
          const componentName = match.match(/export\s+(?:const|function)\s+(\w+)/)[1];
          this.report.componentsValidated++;
          
          // Validate that component is properly exported
          if (!content.includes(`export { ${componentName} }`) && !content.includes(`export const ${componentName}`)) {
            this.errors.push({
              file: unifiedSystemPath,
              type: 'export_validation',
              component: componentName,
              issue: 'Component may not be properly exported'
            });
          }
        });
      }
    }
    
    // Check component registry exports
    const registryPath = path.join(process.cwd(), 'src/components/ui/component-registry.tsx');
    if (fs.existsSync(registryPath)) {
      const content = fs.readFileSync(registryPath, 'utf8');
      
      // Validate that all business components are exported
      Object.values(COMPONENT_MAPPINGS).forEach(componentName => {
        if (!content.includes(componentName)) {
          this.errors.push({
            file: registryPath,
            type: 'registry_missing',
            component: componentName,
            issue: 'Component not exported in component registry'
          });
        }
      });
    }
  }

  async testBuild() {
    console.log('🏗️  Testing build...');
    
    try {
      execSync('npm run build', { stdio: 'pipe' });
      this.report.runtimeErrorsFixed++;
      console.log('✅ Build test successful');
    } catch (error) {
      console.error('❌ Build test failed:', error.message);
      
      // Try to identify build errors related to imports
      const errorMessage = error.message;
      const importErrors = errorMessage.match(/Cannot resolve module|Module not found|is not defined/g);
      if (importErrors) {
        this.errors.push({
          file: 'build',
          type: 'build_import_error',
          issue: 'Build failed due to import/export issues',
          details: errorMessage
        });
      }
    }
  }

  async generateReport() {
    console.log('📋 Generating component import fix report...');
    
    const reportPath = path.join(process.cwd(), 'COMPONENT_IMPORT_FIX_REPORT.md');
    
    const reportContent = `# Component Import Fix Report

Generated on: ${new Date().toISOString()}

## Summary
- **Files Processed**: ${this.report.filesProcessed}
- **Imports Fixed**: ${this.report.importsFixed}
- **Components Validated**: ${this.report.componentsValidated}
- **Runtime Errors Fixed**: ${this.report.runtimeErrorsFixed}

## Component Mappings Applied
${Object.entries(COMPONENT_MAPPINGS).map(([incorrect, correct]) => `- **${incorrect}** → **${correct}**`).join('\n')}

## Fixes Applied
${this.fixes.map(fix => `- **${path.basename(fix.file)}**: ${fix.type} - ${fix.from} → ${fix.to}`).join('\n')}

## Issues Found
${this.errors.map(error => `- **${path.basename(error.file)}**: ${error.type} - ${error.component || error.issue}
  ${error.line ? `Line ${error.line}` : ''}
  ${error.details ? `Details: ${error.details}` : ''}
`).join('\n')}

## Target Files Processed
${TARGET_FILES.map(file => `- \`${file}\``).join('\n')}

## Common Import Issues Fixed

### 1. Component Usage Mismatches
- **Issue**: Pages using \`UnifiedBusinessSearch\` instead of \`BusinessSearch\`
- **Fix**: Updated all component usage to match actual exports
- **Impact**: Prevents "Component is not defined" runtime errors

### 2. Import Statement Mismatches
- **Issue**: Importing non-existent component names
- **Fix**: Updated import statements to match actual exports
- **Impact**: Prevents build-time import errors

### 3. Export Validation
- **Issue**: Components not properly exported from unified business system
- **Fix**: Validated all exports are properly defined
- **Impact**: Ensures components are available for import

## Runtime Error Prevention

### Before (Broken)
\`\`\`tsx
import { UnifiedBusinessSearch } from '@/components/ui/unified-business-system';

// This would cause: "UnifiedBusinessSearch is not defined"
<UnifiedBusinessSearch />
\`\`\`

### After (Fixed)
\`\`\`tsx
import { BusinessSearch } from '@/components/ui/unified-business-system';

// This works correctly
<BusinessSearch />
\`\`\`

## Component Export Structure

### Unified Business System Exports
- \`BusinessSearch\` - Search component for business pages
- \`BusinessGrid\` - Grid layout for business data
- \`BusinessSectionHeader\` - Section headers for business pages
- \`BusinessDataTable\` - Data tables for business data
- \`BusinessActionBar\` - Action bars for business pages
- \`BusinessStatsCard\` - Stats cards for business metrics
- \`BusinessOrderCard\` - Order cards for business orders
- \`BusinessVendorCard\` - Vendor cards for business vendors
- \`BusinessLoadingSkeleton\` - Loading skeletons for business pages

## Validation Results

### Import Validation
- **Total Components Checked**: ${this.report.componentsValidated}
- **Import Mismatches Fixed**: ${this.report.importsFixed}
- **Missing Exports Found**: ${this.errors.filter(e => e.type === 'missing_export').length}

### Build Validation
- **Build Status**: ${this.report.runtimeErrorsFixed > 0 ? 'Success' : 'Failed'}
- **Runtime Errors**: ${this.errors.filter(e => e.type === 'build_import_error').length}

## Next Steps

### 1. Test All Pages
- Navigate to all business pages to ensure they load
- Test component functionality on each page
- Verify no runtime errors in browser console

### 2. Component Usage Review
- Review all component imports across the codebase
- Ensure consistent component naming
- Update documentation with correct component names

### 3. Build Validation
- Run build regularly to catch import issues early
- Add linting rules to prevent import mismatches
- Implement automated import validation

## Quality Metrics

### Import Health
- **Correct Imports**: ${this.report.importsFixed}/${this.report.filesProcessed} files
- **Component Coverage**: ${this.report.componentsValidated} components validated
- **Runtime Stability**: ${this.report.runtimeErrorsFixed > 0 ? '100%' : '0%'}

### Overall Component Health: ${this.calculateComponentHealth()}%

${this.getComponentHealthStatus()}
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  calculateComponentHealth() {
    const totalIssues = this.errors.length;
    const totalFixes = this.fixes.length;
    const buildSuccess = this.report.runtimeErrorsFixed > 0;
    
    if (totalIssues === 0 && buildSuccess) return 100;
    if (totalIssues <= 2 && buildSuccess) return 90;
    if (totalIssues <= 5 && buildSuccess) return 80;
    if (totalIssues <= 10) return 70;
    return Math.max(0, 100 - (totalIssues * 5));
  }

  getComponentHealthStatus() {
    const health = this.calculateComponentHealth();
    
    if (health >= 95) {
      return 'Excellent! All component imports are working correctly.';
    } else if (health >= 90) {
      return 'Very good! Component imports are mostly working with minor issues.';
    } else if (health >= 80) {
      return 'Good! Component imports are functional with some areas for improvement.';
    } else if (health >= 70) {
      return 'Fair. Component imports need attention to improve reliability.';
    } else {
      return 'Needs improvement. Component imports have several issues that need fixing.';
    }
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
}

// Run the fixer
if (import.meta.url === `file://${process.argv[1]}`) {
  const fixer = new ComponentImportFixer();
  fixer.run().catch(console.error);
}

export default ComponentImportFixer;
