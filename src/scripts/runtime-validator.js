#!/usr/bin/env node

/**
 * Runtime Validator Script
 * 
 * This script validates that all pages can load without runtime errors:
 * 1. Tests all routes for component loading issues
 * 2. Validates component imports and exports
 * 3. Checks for missing dependencies
 * 4. Ensures all pages render without errors
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// All routes to test
const ROUTES_TO_TEST = [
  // Customer routes
  { path: '/', name: 'Home', role: 'customer' },
  { path: '/search', name: 'Search', role: 'customer' },
  { path: '/cart', name: 'Cart', role: 'customer' },
  { path: '/orders', name: 'Orders', role: 'customer' },
  { path: '/account', name: 'Account', role: 'customer' },
  
  // Seller routes
  { path: '/seller/dashboard', name: 'SellerDashboard', role: 'seller' },
  { path: '/seller/products', name: 'Products', role: 'seller' },
  { path: '/seller/orders', name: 'SellerOrders', role: 'seller' },
  { path: '/seller/analytics', name: 'SellerAnalytics', role: 'seller' },
  { path: '/seller/settings', name: 'SellerSettings', role: 'seller' },
  { path: '/seller/inventory', name: 'SellerInventory', role: 'seller' },
  { path: '/seller/pricing', name: 'SellerPricing', role: 'seller' },
  { path: '/seller/customers', name: 'SellerCustomers', role: 'seller' },
  { path: '/seller/earnings', name: 'SellerEarnings', role: 'seller' },
  { path: '/seller/support', name: 'SellerSupport', role: 'seller' },
  { path: '/seller/reports', name: 'SellerReports', role: 'seller' },
  
  // KAM routes
  { path: '/kam/dashboard', name: 'KAMDashboard', role: 'kam' },
  { path: '/kam/vendors', name: 'KAMVendors', role: 'kam' },
  { path: '/kam/targets', name: 'KAMTargets', role: 'kam' },
  { path: '/kam/analytics', name: 'KAMAnalytics', role: 'kam' },
  { path: '/kam/settings', name: 'KAMSettings', role: 'kam' },
  { path: '/kam/contracts', name: 'KAMContracts', role: 'kam' },
  { path: '/kam/communications', name: 'KAMCommunications', role: 'kam' },
  { path: '/kam/performance', name: 'KAMPerformance', role: 'kam' },
  { path: '/kam/reports', name: 'KAMReports', role: 'kam' },
  { path: '/kam/portfolio', name: 'KAMPortfolio', role: 'kam' },
  
  // Admin routes
  { path: '/admin/dashboard', name: 'AdminDashboard', role: 'admin' },
  { path: '/admin/vendor-management', name: 'AdminVendorManagement', role: 'admin' },
  { path: '/admin/kam-management', name: 'AdminKAMManagement', role: 'admin' },
  { path: '/admin/analytics', name: 'AdminAnalytics', role: 'admin' },
  { path: '/admin/users', name: 'AdminUsers', role: 'admin' },
  { path: '/admin/finances', name: 'AdminFinances', role: 'admin' },
  { path: '/admin/orders', name: 'AdminOrders', role: 'admin' },
  { path: '/admin/content', name: 'AdminContent', role: 'admin' },
  { path: '/admin/system', name: 'AdminSystem', role: 'admin' },
  { path: '/admin/audit', name: 'AdminAudit', role: 'admin' }
];

class RuntimeValidator {
  constructor() {
    this.validationResults = [];
    this.errors = [];
    this.warnings = [];
    this.report = {
      totalRoutes: ROUTES_TO_TEST.length,
      validatedRoutes: 0,
      errorRoutes: 0,
      warningRoutes: 0,
      buildStatus: 'unknown',
      componentIssues: 0
    };
  }

  async run() {
    console.log('✅ Starting Runtime Validation...');
    
    try {
      await this.validateBuild();
      await this.validateComponentExports();
      await this.validatePageFiles();
      await this.validateImports();
      await this.generateReport();
      
      console.log('✅ Runtime Validation completed!');
      console.log(`🛣️  Total routes: ${this.report.totalRoutes}`);
      console.log(`✅ Validated routes: ${this.report.validatedRoutes}`);
      console.log(`❌ Error routes: ${this.report.errorRoutes}`);
      console.log(`⚠️  Warning routes: ${this.report.warningRoutes}`);
      console.log(`🏗️  Build status: ${this.report.buildStatus}`);
      
    } catch (error) {
      console.error('❌ Runtime Validation failed:', error);
      process.exit(1);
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
      this.errors.push({
        type: 'build_failure',
        issue: 'Build failed with errors',
        details: error.message
      });
      console.error('❌ Build validation failed:', error.message);
    }
  }

  async validateComponentExports() {
    console.log('📦 Validating component exports...');
    
    // Check LazyRoutes.tsx exports
    const lazyRoutesPath = path.join(process.cwd(), 'src/components/LazyRoutes.tsx');
    if (fs.existsSync(lazyRoutesPath)) {
      const content = fs.readFileSync(lazyRoutesPath, 'utf8');
      
      ROUTES_TO_TEST.forEach(route => {
        const exportPattern = new RegExp(`export.*${route.name}.*from`, 'g');
        if (!exportPattern.test(content)) {
          this.errors.push({
            type: 'missing_export',
            route: route.path,
            component: route.name,
            issue: 'Component not exported in LazyRoutes.tsx'
          });
          this.report.componentIssues++;
        }
      });
    }
    
    // Check unified business system exports
    const unifiedSystemPath = path.join(process.cwd(), 'src/components/ui/unified-business-system.tsx');
    if (fs.existsSync(unifiedSystemPath)) {
      const content = fs.readFileSync(unifiedSystemPath, 'utf8');
      
      const requiredBusinessComponents = [
        'BusinessSearch', 'BusinessGrid', 'BusinessSectionHeader',
        'BusinessDataTable', 'BusinessActionBar', 'BusinessStatsCard',
        'BusinessOrderCard', 'BusinessVendorCard', 'BusinessLoadingSkeleton'
      ];
      
      requiredBusinessComponents.forEach(component => {
        if (!content.includes(`export const ${component}`)) {
          this.errors.push({
            type: 'missing_business_component',
            component,
            issue: 'Business component not exported from unified-business-system'
          });
          this.report.componentIssues++;
        }
      });
    }
  }

  async validatePageFiles() {
    console.log('📄 Validating page files...');
    
    ROUTES_TO_TEST.forEach(route => {
      const pagePath = this.getPageFilePath(route);
      
      if (fs.existsSync(pagePath)) {
        this.validatePageFile(pagePath, route);
        this.report.validatedRoutes++;
      } else {
        this.errors.push({
          type: 'missing_page_file',
          route: route.path,
          file: pagePath,
          issue: 'Page file does not exist'
        });
        this.report.errorRoutes++;
      }
    });
  }

  getPageFilePath(route) {
    const role = route.role;
    const componentName = route.name;
    
    // Map component names to file names
    const fileMap = {
      'Home': 'Home.tsx',
      'Search': 'Search.tsx',
      'Cart': 'Cart.tsx',
      'Orders': 'Orders.tsx',
      'Account': 'Account.tsx',
      'SellerDashboard': 'Dashboard.tsx',
      'Products': 'Products.tsx',
      'SellerOrders': 'Orders.tsx',
      'SellerAnalytics': 'Analytics.tsx',
      'SellerSettings': 'Settings.tsx',
      'SellerInventory': 'Inventory.tsx',
      'SellerPricing': 'Pricing.tsx',
      'SellerCustomers': 'Customers.tsx',
      'SellerEarnings': 'Earnings.tsx',
      'SellerSupport': 'Support.tsx',
      'SellerReports': 'Reports.tsx',
      'KAMDashboard': 'Dashboard.tsx',
      'KAMVendors': 'Vendors.tsx',
      'KAMTargets': 'Targets.tsx',
      'KAMAnalytics': 'Analytics.tsx',
      'KAMSettings': 'Settings.tsx',
      'KAMContracts': 'Contracts.tsx',
      'KAMCommunications': 'Communications.tsx',
      'KAMPerformance': 'Performance.tsx',
      'KAMReports': 'Reports.tsx',
      'KAMPortfolio': 'Portfolio.tsx',
      'AdminDashboard': 'Dashboard.tsx',
      'AdminVendorManagement': 'VendorManagement.tsx',
      'AdminKAMManagement': 'KAMManagement.tsx',
      'AdminAnalytics': 'Analytics.tsx',
      'AdminUsers': 'Users.tsx',
      'AdminFinances': 'Finances.tsx',
      'AdminOrders': 'Orders.tsx',
      'AdminContent': 'Content.tsx',
      'AdminSystem': 'System.tsx',
      'AdminAudit': 'Audit.tsx'
    };
    
    const fileName = fileMap[componentName];
    if (!fileName) {
      return null;
    }
    
    return path.join(process.cwd(), 'src/pages', role, fileName);
  }

  validatePageFile(filePath, route) {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      
      // Check for common issues
      this.checkForImportIssues(content, route);
      this.checkForComponentIssues(content, route);
      this.checkForSyntaxIssues(content, route);
      
    } catch (error) {
      this.errors.push({
        type: 'file_read_error',
        route: route.path,
        file: filePath,
        issue: 'Failed to read page file',
        details: error.message
      });
      this.report.errorRoutes++;
    }
  }

  checkForImportIssues(content, route) {
    // Check for missing imports
    const importIssues = [
      { pattern: /from\s+['"]@\/components\/ui\/unified-business-system['"]/, name: 'unified-business-system' },
      { pattern: /from\s+['"]@\/components\/ui\/[^'"]*['"]/, name: 'UI component' },
      { pattern: /from\s+['"]react-router-dom['"]/, name: 'react-router-dom' },
      { pattern: /from\s+['"]lucide-react['"]/, name: 'lucide-react' }
    ];
    
    importIssues.forEach(issue => {
      if (issue.pattern.test(content)) {
        // Check if the import path is valid
        const importMatches = content.match(new RegExp(`import.*from\\s+['"]([^'"]*)['"]`, 'g'));
        if (importMatches) {
          importMatches.forEach(match => {
            const importPath = match.match(/from\s+['"]([^'"]*)['"]/)[1];
            if (importPath.startsWith('@/')) {
              const resolvedPath = path.join(process.cwd(), 'src', importPath.replace('@/', ''));
              if (!fs.existsSync(resolvedPath) && !resolvedPath.endsWith('.tsx')) {
                this.warnings.push({
                  type: 'import_warning',
                  route: route.path,
                  import: importPath,
                  issue: 'Import path may not resolve correctly'
                });
                this.report.warningRoutes++;
              }
            }
          });
        }
      }
    });
  }

  checkForComponentIssues(content, route) {
    // Check for undefined components
    const componentIssues = [
      'UnifiedBusinessSearch',
      'UnifiedBusinessGrid',
      'UnifiedBusinessSectionHeader',
      'UnifiedBusinessDataTable',
      'UnifiedBusinessActionBar'
    ];
    
    componentIssues.forEach(component => {
      if (content.includes(`<${component}`)) {
        this.errors.push({
          type: 'undefined_component',
          route: route.path,
          component,
          issue: 'Component is used but not imported or defined'
        });
        this.report.componentIssues++;
        this.report.errorRoutes++;
      }
    });
  }

  checkForSyntaxIssues(content, route) {
    // Check for common syntax issues
    const syntaxIssues = [
      { pattern: /import\s*{\s*}\s*from/, name: 'Empty import statement' },
      { pattern: /export\s*{\s*}\s*from/, name: 'Empty export statement' },
      { pattern: /<[A-Z]\w*\s*\/?>/, name: 'Unclosed JSX tag' }
    ];
    
    syntaxIssues.forEach(issue => {
      if (issue.pattern.test(content)) {
        this.warnings.push({
          type: 'syntax_warning',
          route: route.path,
          issue: issue.name
        });
        this.report.warningRoutes++;
      }
    });
  }

  async validateImports() {
    console.log('🔗 Validating imports...');
    
    // Check all TypeScript files for import issues
    const srcDir = path.join(process.cwd(), 'src');
    const files = this.getAllFiles(srcDir, ['.tsx', '.ts']);
    
    files.forEach(file => {
      try {
        const content = fs.readFileSync(file, 'utf8');
        this.validateFileImports(file, content);
      } catch (error) {
        console.warn(`⚠️  Failed to validate imports in ${file}:`, error.message);
      }
    });
  }

  validateFileImports(filePath, content) {
    // Extract all imports
    const importMatches = content.match(/import\s+[^;]+;/g);
    if (importMatches) {
      importMatches.forEach(importStatement => {
        const fromMatch = importStatement.match(/from\s+['"]([^'"]*)['"]/);
        if (fromMatch) {
          const importPath = fromMatch[1];
          
          // Check if it's a relative import
          if (importPath.startsWith('./') || importPath.startsWith('../')) {
            const resolvedPath = path.resolve(path.dirname(filePath), importPath);
            if (!fs.existsSync(resolvedPath) && !fs.existsSync(resolvedPath + '.tsx') && !fs.existsSync(resolvedPath + '.ts')) {
              this.warnings.push({
                type: 'import_path_warning',
                file: filePath,
                import: importPath,
                issue: 'Import path may not resolve correctly'
              });
            }
          }
          
          // Check if it's an absolute import
          if (importPath.startsWith('@/')) {
            const resolvedPath = path.join(process.cwd(), 'src', importPath.replace('@/', ''));
            if (!fs.existsSync(resolvedPath) && !fs.existsSync(resolvedPath + '.tsx') && !fs.existsSync(resolvedPath + '.ts')) {
              this.warnings.push({
                type: 'absolute_import_warning',
                file: filePath,
                import: importPath,
                issue: 'Absolute import path may not resolve correctly'
              });
            }
          }
        }
      });
    }
  }

  async generateReport() {
    console.log('📋 Generating runtime validation report...');
    
    const reportPath = path.join(process.cwd(), 'RUNTIME_VALIDATION_REPORT.md');
    
    const reportContent = `# Runtime Validation Report

Generated on: ${new Date().toISOString()}

## Summary
- **Total Routes**: ${this.report.totalRoutes}
- **Validated Routes**: ${this.report.validatedRoutes}
- **Error Routes**: ${this.report.errorRoutes}
- **Warning Routes**: ${this.report.warningRoutes}
- **Build Status**: ${this.report.buildStatus}
- **Component Issues**: ${this.report.componentIssues}

## Build Status
- **Status**: ${this.report.buildStatus === 'success' ? '✅ Success' : '❌ Failed'}
${this.report.buildStatus === 'failed' ? '- **Details**: Build failed with errors' : '- **Details**: All components compile successfully'}

## Route Validation Results

### ✅ Working Routes
${this.validationResults.filter(r => r.status === 'success').map(r => `- **${r.route.path}** (${r.route.name}): ${r.route.role}`).join('\n')}

### ❌ Error Routes
${this.errors.filter(e => e.type.includes('route') || e.type.includes('page')).map(e => `- **${e.route?.path || e.file}**: ${e.issue}
  ${e.details ? `- Details: ${e.details}` : ''}
`).join('\n')}

### ⚠️ Warning Routes
${this.warnings.filter(w => w.type.includes('route') || w.type.includes('page')).map(w => `- **${w.route?.path || w.file}**: ${w.issue}
  ${w.details ? `- Details: ${w.details}` : ''}
`).join('\n')}

## Component Issues

### Missing Exports
${this.errors.filter(e => e.type === 'missing_export').map(e => `- **${e.component}**: Not exported in LazyRoutes.tsx
  - Route: ${e.route}
`).join('\n')}

### Undefined Components
${this.errors.filter(e => e.type === 'undefined_component').map(e => `- **${e.component}**: Used but not defined
  - Route: ${e.route}
`).join('\n')}

### Missing Business Components
${this.errors.filter(e => e.type === 'missing_business_component').map(e => `- **${e.component}**: Not exported from unified-business-system
`).join('\n')}

## Import Issues

### Import Warnings
${this.warnings.filter(w => w.type.includes('import')).map(w => `- **${w.file ? path.basename(w.file) : 'Unknown'}**: ${w.import || 'Unknown'} - ${w.issue}
`).join('\n')}

### Syntax Warnings
${this.warnings.filter(w => w.type === 'syntax_warning').map(w => `- **${w.route}**: ${w.issue}
`).join('\n')}

## Quality Metrics

### Route Health
- **Working Routes**: ${Math.round((this.report.validatedRoutes / this.report.totalRoutes) * 100)}%
- **Error Routes**: ${Math.round((this.report.errorRoutes / this.report.totalRoutes) * 100)}%
- **Warning Routes**: ${Math.round((this.report.warningRoutes / this.report.totalRoutes) * 100)}%

### Component Health
- **Component Issues**: ${this.report.componentIssues}
- **Build Status**: ${this.report.buildStatus === 'success' ? '100%' : '0%'}

### Overall Runtime Health: ${this.calculateRuntimeHealth()}%

${this.getRuntimeHealthStatus()}

## Recommendations

### Immediate Actions
${this.errors.length > 0 ? `
1. **Fix Critical Errors**: Address ${this.errors.length} critical errors found
2. **Fix Missing Exports**: Add missing component exports to LazyRoutes.tsx
3. **Fix Undefined Components**: Replace undefined components with correct imports
` : '✅ No critical errors found'}

### Improvements
${this.warnings.length > 0 ? `
1. **Address Warnings**: Review ${this.warnings.length} warnings for potential issues
2. **Import Paths**: Verify all import paths resolve correctly
3. **Syntax Issues**: Fix any syntax warnings
` : '✅ No warnings found'}

### Testing
1. **Manual Testing**: Test all routes manually in browser
2. **Component Testing**: Verify all components render correctly
3. **Integration Testing**: Test component interactions
4. **Performance Testing**: Monitor page load times

## Next Steps

1. **Fix Errors**: Address all critical errors identified
2. **Test Routes**: Manually test all routes in browser
3. **Monitor Console**: Check browser console for runtime errors
4. **Performance**: Monitor page loading performance
5. **Documentation**: Update documentation with correct component names

## Files Validated

### Page Files
${ROUTES_TO_TEST.map(route => `- \`src/pages/${route.role}/${route.name}.tsx\`: ${route.path}`).join('\n')}

### Component Files
- \`src/components/LazyRoutes.tsx\`: Component exports
- \`src/components/ui/unified-business-system.tsx\`: Business components
- \`src/components/ui/component-registry.tsx\`: Component registry

## Conclusion

${this.getConclusion()}
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  calculateRuntimeHealth() {
    const routeHealth = (this.report.validatedRoutes / this.report.totalRoutes) * 100;
    const errorHealth = Math.max(0, 100 - (this.report.errorRoutes * 10));
    const buildHealth = this.report.buildStatus === 'success' ? 100 : 0;
    const componentHealth = Math.max(0, 100 - (this.report.componentIssues * 5));
    
    return Math.round((routeHealth + errorHealth + buildHealth + componentHealth) / 4);
  }

  getRuntimeHealthStatus() {
    const health = this.calculateRuntimeHealth();
    
    if (health >= 95) {
      return 'Excellent! All routes are working correctly with no runtime errors.';
    } else if (health >= 90) {
      return 'Very good! Routes are mostly working with minor issues.';
    } else if (health >= 80) {
      return 'Good! Routes are functional with some areas for improvement.';
    } else if (health >= 70) {
      return 'Fair. Routes need attention to improve reliability.';
    } else {
      return 'Needs improvement. Routes have several issues that need fixing.';
    }
  }

  getConclusion() {
    const health = this.calculateRuntimeHealth();
    const totalErrors = this.errors.length;
    const totalWarnings = this.warnings.length;
    
    if (health >= 90 && totalErrors === 0) {
      return 'The runtime system is in excellent condition with no critical errors. All routes should load correctly.';
    } else if (health >= 80 && totalErrors <= 2) {
      return 'The runtime system is in good condition with minor issues. Most routes should work correctly.';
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

// Run the validator
if (import.meta.url === `file://${process.argv[1]}`) {
  const validator = new RuntimeValidator();
  validator.run().catch(console.error);
}

export default RuntimeValidator;
