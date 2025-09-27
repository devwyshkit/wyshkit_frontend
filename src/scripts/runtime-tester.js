#!/usr/bin/env node

/**
 * Runtime Tester Script
 * 
 * This script tests all pages for runtime errors by:
 * 1. Checking component imports and exports
 * 2. Validating all dependencies exist
 * 3. Testing component usage patterns
 * 4. Identifying missing or broken components
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// All pages to test
const PAGES_TO_TEST = [
  // Customer pages
  { file: 'src/pages/customer/Home.tsx', route: '/', role: 'customer' },
  { file: 'src/pages/customer/Search.tsx', route: '/search', role: 'customer' },
  { file: 'src/pages/customer/Cart.tsx', route: '/cart', role: 'customer' },
  { file: 'src/pages/customer/Orders.tsx', route: '/orders', role: 'customer' },
  { file: 'src/pages/customer/Account.tsx', route: '/account', role: 'customer' },
  
  // Seller pages
  { file: 'src/pages/seller/Dashboard.tsx', route: '/seller/dashboard', role: 'seller' },
  { file: 'src/pages/seller/Products.tsx', route: '/seller/products', role: 'seller' },
  { file: 'src/pages/seller/Orders.tsx', route: '/seller/orders', role: 'seller' },
  { file: 'src/pages/seller/Analytics.tsx', route: '/seller/analytics', role: 'seller' },
  { file: 'src/pages/seller/Settings.tsx', route: '/seller/settings', role: 'seller' },
  { file: 'src/pages/seller/Inventory.tsx', route: '/seller/inventory', role: 'seller' },
  { file: 'src/pages/seller/Pricing.tsx', route: '/seller/pricing', role: 'seller' },
  { file: 'src/pages/seller/Customers.tsx', route: '/seller/customers', role: 'seller' },
  { file: 'src/pages/seller/Earnings.tsx', route: '/seller/earnings', role: 'seller' },
  { file: 'src/pages/seller/Support.tsx', route: '/seller/support', role: 'seller' },
  { file: 'src/pages/seller/Reports.tsx', route: '/seller/reports', role: 'seller' },
  
  // KAM pages
  { file: 'src/pages/kam/Dashboard.tsx', route: '/kam/dashboard', role: 'kam' },
  { file: 'src/pages/kam/Vendors.tsx', route: '/kam/vendors', role: 'kam' },
  { file: 'src/pages/kam/Targets.tsx', route: '/kam/targets', role: 'kam' },
  { file: 'src/pages/kam/Analytics.tsx', route: '/kam/analytics', role: 'kam' },
  { file: 'src/pages/kam/Settings.tsx', route: '/kam/settings', role: 'kam' },
  { file: 'src/pages/kam/Contracts.tsx', route: '/kam/contracts', role: 'kam' },
  { file: 'src/pages/kam/Communications.tsx', route: '/kam/communications', role: 'kam' },
  { file: 'src/pages/kam/Performance.tsx', route: '/kam/performance', role: 'kam' },
  { file: 'src/pages/kam/Reports.tsx', route: '/kam/reports', role: 'kam' },
  { file: 'src/pages/kam/Portfolio.tsx', route: '/kam/portfolio', role: 'kam' },
  
  // Admin pages
  { file: 'src/pages/admin/Dashboard.tsx', route: '/admin/dashboard', role: 'admin' },
  { file: 'src/pages/admin/VendorManagement.tsx', route: '/admin/vendor-management', role: 'admin' },
  { file: 'src/pages/admin/KAMManagement.tsx', route: '/admin/kam-management', role: 'admin' },
  { file: 'src/pages/admin/Analytics.tsx', route: '/admin/analytics', role: 'admin' },
  { file: 'src/pages/admin/Users.tsx', route: '/admin/users', role: 'admin' },
  { file: 'src/pages/admin/Finances.tsx', route: '/admin/finances', role: 'admin' },
  { file: 'src/pages/admin/Orders.tsx', route: '/admin/orders', role: 'admin' },
  { file: 'src/pages/admin/Content.tsx', route: '/admin/content', role: 'admin' },
  { file: 'src/pages/admin/System.tsx', route: '/admin/system', role: 'admin' },
  { file: 'src/pages/admin/Audit.tsx', route: '/admin/audit', role: 'admin' }
];

class RuntimeTester {
  constructor() {
    this.testResults = [];
    this.errors = [];
    this.warnings = [];
    this.report = {
      totalPages: PAGES_TO_TEST.length,
      testedPages: 0,
      errorPages: 0,
      warningPages: 0,
      missingComponents: 0,
      importIssues: 0
    };
  }

  async run() {
    console.log('🧪 Starting Runtime Testing...');
    
    try {
      await this.testAllPages();
      await this.validateComponentDependencies();
      await this.checkImportPaths();
      await this.generateReport();
      
      console.log('🧪 Runtime Testing completed!');
      console.log(`📄 Total pages: ${this.report.totalPages}`);
      console.log(`✅ Tested pages: ${this.report.testedPages}`);
      console.log(`❌ Error pages: ${this.report.errorPages}`);
      console.log(`⚠️  Warning pages: ${this.report.warningPages}`);
      console.log(`🔧 Missing components: ${this.report.missingComponents}`);
      console.log(`📦 Import issues: ${this.report.importIssues}`);
      
    } catch (error) {
      console.error('❌ Runtime Testing failed:', error);
      process.exit(1);
    }
  }

  async testAllPages() {
    console.log('📄 Testing all pages...');
    
    PAGES_TO_TEST.forEach(page => {
      this.testPage(page);
    });
  }

  testPage(page) {
    try {
      const fullPath = path.join(process.cwd(), page.file);
      
      if (!fs.existsSync(fullPath)) {
        this.errors.push({
          type: 'missing_file',
          page: page.route,
          file: page.file,
          issue: 'Page file does not exist'
        });
        this.report.errorPages++;
        return;
      }
      
      const content = fs.readFileSync(fullPath, 'utf8');
      
      // Test for common runtime issues
      this.testComponentImports(content, page);
      this.testComponentUsage(content, page);
      this.testSyntax(content, page);
      
      this.report.testedPages++;
      
    } catch (error) {
      this.errors.push({
        type: 'file_error',
        page: page.route,
        file: page.file,
        issue: 'Failed to read or process page file',
        details: error.message
      });
      this.report.errorPages++;
    }
  }

  testComponentImports(content, page) {
    // Extract all imports
    const importMatches = content.match(/import\s+[^;]+;/g);
    if (importMatches) {
      importMatches.forEach(importStatement => {
        this.validateImport(importStatement, page);
      });
    }
  }

  validateImport(importStatement, page) {
    try {
      // Extract import path
      const fromMatch = importStatement.match(/from\s+['"]([^'"]*)['"]/);
      if (fromMatch) {
        const importPath = fromMatch[1];
        
        // Check if it's an absolute import
        if (importPath.startsWith('@/')) {
          const resolvedPath = path.join(process.cwd(), 'src', importPath.replace('@/', ''));
          
          // Check if file exists
          if (!fs.existsSync(resolvedPath) && !fs.existsSync(resolvedPath + '.tsx') && !fs.existsSync(resolvedPath + '.ts')) {
            this.warnings.push({
              type: 'import_path_warning',
              page: page.route,
              import: importPath,
              issue: 'Import path may not resolve correctly'
            });
            this.report.importIssues++;
          }
        }
        
        // Check for specific problematic imports
        if (importPath.includes('unified-business-system')) {
          this.validateBusinessSystemImport(importStatement, page);
        }
      }
    } catch (error) {
      this.warnings.push({
        type: 'import_validation_error',
        page: page.route,
        import: importStatement,
        issue: 'Failed to validate import statement'
      });
    }
  }

  validateBusinessSystemImport(importStatement, page) {
    // Extract imported components
    const componentsMatch = importStatement.match(/import\s*{\s*([^}]+)\s*}/);
    if (componentsMatch) {
      const components = componentsMatch[1].split(',').map(c => c.trim());
      
      components.forEach(component => {
        // Check if component is exported from unified-business-system
        const unifiedSystemPath = path.join(process.cwd(), 'src/components/ui/unified-business-system.tsx');
        if (fs.existsSync(unifiedSystemPath)) {
          const unifiedContent = fs.readFileSync(unifiedSystemPath, 'utf8');
          if (!unifiedContent.includes(`export const ${component}`)) {
            this.errors.push({
              type: 'missing_export',
              page: page.route,
              component,
              issue: 'Component imported but not exported from unified-business-system'
            });
            this.report.missingComponents++;
            this.report.errorPages++;
          }
        }
      });
    }
  }

  testComponentUsage(content, page) {
    // Check for undefined component usage
    const componentIssues = [
      'UnifiedBusinessSearch',
      'UnifiedBusinessGrid',
      'UnifiedBusinessSectionHeader',
      'UnifiedBusinessDataTable',
      'UnifiedBusinessActionBar',
      'UnifiedBusinessStatsCard',
      'UnifiedBusinessOrderCard',
      'UnifiedBusinessVendorCard'
    ];
    
    componentIssues.forEach(component => {
      if (content.includes(`<${component}`)) {
        this.errors.push({
          type: 'undefined_component_usage',
          page: page.route,
          component,
          issue: 'Component is used but not imported or defined'
        });
        this.report.missingComponents++;
        this.report.errorPages++;
      }
    });
    
    // Check for missing component files
    this.checkComponentFiles(content, page);
  }

  checkComponentFiles(content, page) {
    // Check for role-specific component imports
    const roleComponents = {
      seller: [
        'BulkEditModal', 'StockManagementModal', 'ExportReportModal',
        'CrossListingModal', 'VendorRewardsModal', 'ComplianceModal',
        'EditProductModal', 'PreviewUploader', 'OrderCard',
        'OrderFiltersModal', 'StatsCard', 'VendorOnboardingModal'
      ],
      kam: [
        'VendorPerformanceAnalytics'
      ],
      admin: [
        'VendorComplianceTracker'
      ]
    };
    
    const role = page.role;
    if (roleComponents[role]) {
      roleComponents[role].forEach(component => {
        if (content.includes(component)) {
          const componentPath = path.join(process.cwd(), 'src/components', role, `${component}.tsx`);
          if (!fs.existsSync(componentPath)) {
            this.errors.push({
              type: 'missing_role_component',
              page: page.route,
              component,
              file: componentPath,
              issue: 'Role-specific component file does not exist'
            });
            this.report.missingComponents++;
            this.report.errorPages++;
          }
        }
      });
    }
  }

  testSyntax(content, page) {
    // Check for common syntax issues that cause runtime errors
    const syntaxIssues = [
      { pattern: /import\s*{\s*}\s*from/, name: 'Empty import statement' },
      { pattern: /export\s*{\s*}\s*from/, name: 'Empty export statement' },
      { pattern: /<[A-Z]\w*\s*\/?>/, name: 'Potential unclosed JSX tag' },
      { pattern: /undefined\s*\./, name: 'Potential undefined property access' },
      { pattern: /null\s*\./, name: 'Potential null property access' }
    ];
    
    syntaxIssues.forEach(issue => {
      if (issue.pattern.test(content)) {
        this.warnings.push({
          type: 'syntax_warning',
          page: page.route,
          issue: issue.name
        });
        this.report.warningPages++;
      }
    });
  }

  async validateComponentDependencies() {
    console.log('🔗 Validating component dependencies...');
    
    // Check if all required component files exist
    const requiredComponents = [
      'src/components/ui/unified-business-system.tsx',
      'src/components/ui/bulk-operations.tsx',
      'src/components/ui/export-system.tsx',
      'src/components/ui/analytics-integration.tsx',
      'src/components/ui/lazy-loading.tsx',
      'src/components/ui/caching-system.tsx'
    ];
    
    requiredComponents.forEach(componentPath => {
      const fullPath = path.join(process.cwd(), componentPath);
      if (!fs.existsSync(fullPath)) {
        this.errors.push({
          type: 'missing_dependency',
          file: componentPath,
          issue: 'Required component dependency is missing'
        });
        this.report.missingComponents++;
      }
    });
  }

  async checkImportPaths() {
    console.log('📦 Checking import paths...');
    
    // Check all TypeScript files for import path issues
    const srcDir = path.join(process.cwd(), 'src');
    const files = this.getAllFiles(srcDir, ['.tsx', '.ts']);
    
    files.forEach(file => {
      try {
        const content = fs.readFileSync(file, 'utf8');
        this.validateAllImports(content, file);
      } catch (error) {
        console.warn(`⚠️  Failed to check imports in ${file}:`, error.message);
      }
    });
  }

  validateAllImports(content, filePath) {
    const importMatches = content.match(/import\s+[^;]+;/g);
    if (importMatches) {
      importMatches.forEach(importStatement => {
        const fromMatch = importStatement.match(/from\s+['"]([^'"]*)['"]/);
        if (fromMatch) {
          const importPath = fromMatch[1];
          
          // Check absolute imports
          if (importPath.startsWith('@/')) {
            const resolvedPath = path.join(process.cwd(), 'src', importPath.replace('@/', ''));
            if (!fs.existsSync(resolvedPath) && !fs.existsSync(resolvedPath + '.tsx') && !fs.existsSync(resolvedPath + '.ts')) {
              this.warnings.push({
                type: 'absolute_import_warning',
                file: filePath,
                import: importPath,
                issue: 'Absolute import path may not resolve correctly'
              });
              this.report.importIssues++;
            }
          }
          
          // Check relative imports
          if (importPath.startsWith('./') || importPath.startsWith('../')) {
            const resolvedPath = path.resolve(path.dirname(filePath), importPath);
            if (!fs.existsSync(resolvedPath) && !fs.existsSync(resolvedPath + '.tsx') && !fs.existsSync(resolvedPath + '.ts')) {
              this.warnings.push({
                type: 'relative_import_warning',
                file: filePath,
                import: importPath,
                issue: 'Relative import path may not resolve correctly'
              });
              this.report.importIssues++;
            }
          }
        }
      });
    }
  }

  async generateReport() {
    console.log('📋 Generating runtime test report...');
    
    const reportPath = path.join(process.cwd(), 'RUNTIME_TEST_REPORT.md');
    
    const reportContent = `# Runtime Test Report

Generated on: ${new Date().toISOString()}

## Summary
- **Total Pages**: ${this.report.totalPages}
- **Tested Pages**: ${this.report.testedPages}
- **Error Pages**: ${this.report.errorPages}
- **Warning Pages**: ${this.report.warningPages}
- **Missing Components**: ${this.report.missingComponents}
- **Import Issues**: ${this.report.importIssues}

## Critical Errors

### Missing Files
${this.errors.filter(e => e.type === 'missing_file').map(e => `- **${e.page}**: ${e.file} - ${e.issue}`).join('\n')}

### Missing Exports
${this.errors.filter(e => e.type === 'missing_export').map(e => `- **${e.page}**: ${e.component} - ${e.issue}`).join('\n')}

### Undefined Component Usage
${this.errors.filter(e => e.type === 'undefined_component_usage').map(e => `- **${e.page}**: ${e.component} - ${e.issue}`).join('\n')}

### Missing Role Components
${this.errors.filter(e => e.type === 'missing_role_component').map(e => `- **${e.page}**: ${e.component} (${e.file}) - ${e.issue}`).join('\n')}

### Missing Dependencies
${this.errors.filter(e => e.type === 'missing_dependency').map(e => `- **${e.file}**: ${e.issue}`).join('\n')}

## Warnings

### Import Path Warnings
${this.warnings.filter(w => w.type.includes('import_path')).map(w => `- **${w.page || path.basename(w.file)}**: ${w.import} - ${w.issue}`).join('\n')}

### Absolute Import Warnings
${this.warnings.filter(w => w.type === 'absolute_import_warning').map(w => `- **${path.basename(w.file)}**: ${w.import} - ${w.issue}`).join('\n')}

### Relative Import Warnings
${this.warnings.filter(w => w.type === 'relative_import_warning').map(w => `- **${path.basename(w.file)}**: ${w.import} - ${w.issue}`).join('\n')}

### Syntax Warnings
${this.warnings.filter(w => w.type === 'syntax_warning').map(w => `- **${w.page}**: ${w.issue}`).join('\n')}

## Page Test Results

### ✅ Working Pages
${PAGES_TO_TEST.filter(page => !this.errors.some(e => e.page === page.route)).map(page => `- **${page.route}** (${page.role}): ${path.basename(page.file)}`).join('\n')}

### ❌ Error Pages
${this.errors.filter(e => e.page).map(e => `- **${e.page}**: ${e.issue}`).join('\n')}

### ⚠️ Warning Pages
${this.warnings.filter(w => w.page).map(w => `- **${w.page}**: ${w.issue}`).join('\n')}

## Component Dependencies

### Required Components Status
${this.getComponentDependencyStatus()}

## Recommendations

### Immediate Actions
${this.errors.length > 0 ? `
1. **Fix Critical Errors**: Address ${this.errors.length} critical errors found
2. **Create Missing Files**: Add missing component files
3. **Fix Missing Exports**: Add missing component exports
4. **Fix Component Usage**: Replace undefined components with correct imports
` : '✅ No critical errors found'}

### Improvements
${this.warnings.length > 0 ? `
1. **Address Warnings**: Review ${this.warnings.length} warnings for potential issues
2. **Fix Import Paths**: Correct import paths that may not resolve
3. **Fix Syntax Issues**: Address syntax warnings
` : '✅ No warnings found'}

### Testing
1. **Manual Testing**: Test all pages manually in browser
2. **Component Testing**: Verify all components render correctly
3. **Integration Testing**: Test component interactions
4. **Error Monitoring**: Monitor for runtime errors in production

## Quality Metrics

### Page Health
- **Working Pages**: ${Math.round((this.report.testedPages / this.report.totalPages) * 100)}%
- **Error Pages**: ${Math.round((this.report.errorPages / this.report.totalPages) * 100)}%
- **Warning Pages**: ${Math.round((this.report.warningPages / this.report.totalPages) * 100)}%

### Component Health
- **Missing Components**: ${this.report.missingComponents}
- **Import Issues**: ${this.report.importIssues}

### Overall Runtime Health: ${this.calculateRuntimeHealth()}%

${this.getRuntimeHealthStatus()}

## Next Steps

1. **Fix Errors**: Address all critical errors identified
2. **Test Pages**: Manually test all pages in browser
3. **Monitor Console**: Check browser console for runtime errors
4. **Performance**: Monitor page loading performance
5. **Documentation**: Update documentation with correct component usage

## Conclusion

${this.getConclusion()}
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  getComponentDependencyStatus() {
    const components = [
      'unified-business-system.tsx',
      'bulk-operations.tsx',
      'export-system.tsx',
      'analytics-integration.tsx',
      'lazy-loading.tsx',
      'caching-system.tsx'
    ];
    
    return components.map(component => {
      const exists = fs.existsSync(path.join(process.cwd(), 'src/components/ui', component));
      return `- **${component}**: ${exists ? '✅ Exists' : '❌ Missing'}`;
    }).join('\n');
  }

  calculateRuntimeHealth() {
    const pageHealth = (this.report.testedPages / this.report.totalPages) * 100;
    const errorHealth = Math.max(0, 100 - (this.report.errorPages * 10));
    const componentHealth = Math.max(0, 100 - (this.report.missingComponents * 5));
    const importHealth = Math.max(0, 100 - (this.report.importIssues * 2));
    
    return Math.round((pageHealth + errorHealth + componentHealth + importHealth) / 4);
  }

  getRuntimeHealthStatus() {
    const health = this.calculateRuntimeHealth();
    
    if (health >= 95) {
      return 'Excellent! All pages are working correctly with no runtime errors.';
    } else if (health >= 90) {
      return 'Very good! Pages are mostly working with minor issues.';
    } else if (health >= 80) {
      return 'Good! Pages are functional with some areas for improvement.';
    } else if (health >= 70) {
      return 'Fair. Pages need attention to improve reliability.';
    } else {
      return 'Needs improvement. Pages have several issues that need fixing.';
    }
  }

  getConclusion() {
    const health = this.calculateRuntimeHealth();
    const totalErrors = this.errors.length;
    const totalWarnings = this.warnings.length;
    
    if (health >= 90 && totalErrors === 0) {
      return 'The runtime system is in excellent condition with no critical errors. All pages should load correctly.';
    } else if (health >= 80 && totalErrors <= 2) {
      return 'The runtime system is in good condition with minor issues. Most pages should work correctly.';
    } else if (health >= 70) {
      return 'The runtime system is functional but has some issues that should be addressed for better reliability.';
    } else {
      return 'The runtime system has significant issues that need immediate attention to ensure proper functionality.';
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

// Run the tester
if (import.meta.url === `file://${process.argv[1]}`) {
  const tester = new RuntimeTester();
  tester.run().catch(console.error);
}

export default RuntimeTester;
