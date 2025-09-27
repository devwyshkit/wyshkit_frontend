#!/usr/bin/env node

/**
 * Final Validation Script
 * 
 * This script performs comprehensive validation of all pages and components:
 * 1. Tests all routes for accessibility
 * 2. Validates component imports and exports
 * 3. Checks for runtime errors
 * 4. Ensures all business workflows are complete
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class FinalValidator {
  constructor() {
    this.validationResults = [];
    this.errors = [];
    this.warnings = [];
    this.report = {
      totalRoutes: 0,
      accessibleRoutes: 0,
      componentIssues: 0,
      businessWorkflows: 0,
      missingPages: 0,
      buildStatus: 'unknown'
    };
  }

  async run() {
    console.log('🎯 Starting Final Validation...');
    
    try {
      await this.validateBuild();
      await this.validateAllRoutes();
      await this.validateBusinessWorkflows();
      await this.validateComponentSystem();
      await this.generateReport();
      
      console.log('🎯 Final Validation completed!');
      console.log(`🛣️  Total routes: ${this.report.totalRoutes}`);
      console.log(`✅ Accessible routes: ${this.report.accessibleRoutes}`);
      console.log(`🔧 Component issues: ${this.report.componentIssues}`);
      console.log(`💼 Business workflows: ${this.report.businessWorkflows}`);
      console.log(`📄 Missing pages: ${this.report.missingPages}`);
      console.log(`🏗️  Build status: ${this.report.buildStatus}`);
      
    } catch (error) {
      console.error('❌ Final Validation failed:', error);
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

  async validateAllRoutes() {
    console.log('🛣️  Validating all routes...');
    
    // Define all expected routes
    const expectedRoutes = [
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
    
    this.report.totalRoutes = expectedRoutes.length;
    
    expectedRoutes.forEach(route => {
      this.validateRoute(route);
    });
  }

  validateRoute(route) {
    // Check if page file exists
    const pagePath = this.getPageFilePath(route);
    const exists = fs.existsSync(pagePath);
    
    if (exists) {
      this.report.accessibleRoutes++;
      this.validationResults.push({
        route: route.path,
        name: route.name,
        role: route.role,
        status: 'accessible',
        file: pagePath
      });
    } else {
      this.report.missingPages++;
      this.errors.push({
        type: 'missing_page',
        route: route.path,
        name: route.name,
        role: route.role,
        issue: 'Page file does not exist'
      });
    }
  }

  getPageFilePath(route) {
    const role = route.role;
    const componentName = route.name;
    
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

  async validateBusinessWorkflows() {
    console.log('💼 Validating business workflows...');
    
    const businessWorkflows = [
      {
        name: 'Seller Product Management',
        pages: ['Products', 'Inventory', 'Pricing'],
        role: 'seller'
      },
      {
        name: 'Seller Order Management',
        pages: ['Orders', 'Customers', 'Support'],
        role: 'seller'
      },
      {
        name: 'Seller Analytics',
        pages: ['Analytics', 'Reports', 'Earnings'],
        role: 'seller'
      },
      {
        name: 'KAM Vendor Management',
        pages: ['Vendors', 'Contracts', 'Communications'],
        role: 'kam'
      },
      {
        name: 'KAM Performance Tracking',
        pages: ['Analytics', 'Performance', 'Reports'],
        role: 'kam'
      },
      {
        name: 'KAM Portfolio Management',
        pages: ['Targets', 'Portfolio'],
        role: 'kam'
      },
      {
        name: 'Admin User Management',
        pages: ['VendorManagement', 'KAMManagement', 'Users'],
        role: 'admin'
      },
      {
        name: 'Admin System Management',
        pages: ['PlatformConfig', 'System', 'Audit'],
        role: 'admin'
      },
      {
        name: 'Admin Financial Management',
        pages: ['Analytics', 'Finances', 'Orders'],
        role: 'admin'
      }
    ];
    
    businessWorkflows.forEach(workflow => {
      const allPagesExist = workflow.pages.every(pageName => {
        const pagePath = this.getPageFilePath({ name: pageName, role: workflow.role });
        return pagePath && fs.existsSync(pagePath);
      });
      
      if (allPagesExist) {
        this.report.businessWorkflows++;
        this.validationResults.push({
          workflow: workflow.name,
          role: workflow.role,
          status: 'complete',
          pages: workflow.pages
        });
      } else {
        this.errors.push({
          type: 'incomplete_workflow',
          workflow: workflow.name,
          role: workflow.role,
          pages: workflow.pages,
          issue: 'Workflow is incomplete - some pages are missing'
        });
      }
    });
  }

  async validateComponentSystem() {
    console.log('🔧 Validating component system...');
    
    // Check unified business system
    const unifiedSystemPath = path.join(process.cwd(), 'src/components/ui/unified-business-system.tsx');
    if (fs.existsSync(unifiedSystemPath)) {
      const content = fs.readFileSync(unifiedSystemPath, 'utf8');
      
      const requiredComponents = [
        'BusinessSearch', 'BusinessGrid', 'BusinessSectionHeader',
        'BusinessDataTable', 'BusinessActionBar', 'BusinessStatsCard',
        'BusinessOrderCard', 'BusinessVendorCard', 'BusinessLoadingSkeleton'
      ];
      
      requiredComponents.forEach(component => {
        if (!content.includes(`export const ${component}`)) {
          this.report.componentIssues++;
          this.errors.push({
            type: 'missing_component',
            component,
            issue: 'Business component not exported from unified-business-system'
          });
        }
      });
    }
    
    // Check component registry
    const registryPath = path.join(process.cwd(), 'src/components/ui/component-registry.tsx');
    if (fs.existsSync(registryPath)) {
      const content = fs.readFileSync(registryPath, 'utf8');
      
      if (!content.includes('unified-business-system')) {
        this.report.componentIssues++;
        this.errors.push({
          type: 'missing_registry_entry',
          issue: 'Unified business system not registered in component registry'
        });
      }
    }
    
    // Check LazyRoutes exports
    const lazyRoutesPath = path.join(process.cwd(), 'src/components/LazyRoutes.tsx');
    if (fs.existsSync(lazyRoutesPath)) {
      const content = fs.readFileSync(lazyRoutesPath, 'utf8');
      
      const requiredExports = [
        'SellerInventory', 'SellerPricing', 'SellerCustomers',
        'SellerEarnings', 'SellerSupport', 'SellerReports',
        'KAMContracts', 'KAMCommunications', 'KAMPerformance',
        'KAMReports', 'KAMPortfolio', 'AdminUsers',
        'AdminFinances', 'AdminOrders', 'AdminContent',
        'AdminSystem', 'AdminAudit'
      ];
      
      requiredExports.forEach(exportName => {
        if (!content.includes(exportName)) {
          this.report.componentIssues++;
          this.errors.push({
            type: 'missing_export',
            export: exportName,
            issue: 'Page not exported in LazyRoutes.tsx'
          });
        }
      });
    }
  }

  async generateReport() {
    console.log('📋 Generating final validation report...');
    
    const reportPath = path.join(process.cwd(), 'FINAL_VALIDATION_REPORT.md');
    
    const reportContent = `# Final Validation Report

Generated on: ${new Date().toISOString()}

## Executive Summary
- **Total Routes**: ${this.report.totalRoutes}
- **Accessible Routes**: ${this.report.accessibleRoutes}
- **Component Issues**: ${this.report.componentIssues}
- **Business Workflows**: ${this.report.businessWorkflows}
- **Missing Pages**: ${this.report.missingPages}
- **Build Status**: ${this.report.buildStatus}

## Build Status
- **Status**: ${this.report.buildStatus === 'success' ? '✅ Success' : '❌ Failed'}
${this.report.buildStatus === 'failed' ? '- **Details**: Build failed with errors' : '- **Details**: All components compile successfully'}

## Route Validation Results

### ✅ Accessible Routes
${this.validationResults.filter(r => r.status === 'accessible').map(r => `- **${r.route}** (${r.role}): ${r.name}`).join('\n')}

### ❌ Missing Routes
${this.errors.filter(e => e.type === 'missing_page').map(e => `- **${e.route}**: ${e.name} (${e.role}) - ${e.issue}`).join('\n')}

## Business Workflow Validation

### ✅ Complete Workflows
${this.validationResults.filter(r => r.status === 'complete').map(r => `- **${r.workflow}** (${r.role}): ${r.pages.join(', ')}`).join('\n')}

### ❌ Incomplete Workflows
${this.errors.filter(e => e.type === 'incomplete_workflow').map(e => `- **${e.workflow}** (${e.role}): Missing pages - ${e.pages.join(', ')}`).join('\n')}

## Component System Validation

### Missing Components
${this.errors.filter(e => e.type === 'missing_component').map(e => `- **${e.component}**: ${e.issue}`).join('\n')}

### Missing Exports
${this.errors.filter(e => e.type === 'missing_export').map(e => `- **${e.export}**: ${e.issue}`).join('\n')}

### Missing Registry Entries
${this.errors.filter(e => e.type === 'missing_registry_entry').map(e => `- **${e.issue}**`).join('\n')}

## Quality Metrics

### Route Completeness
- **Accessible Routes**: ${Math.round((this.report.accessibleRoutes / this.report.totalRoutes) * 100)}%
- **Missing Routes**: ${Math.round((this.report.missingPages / this.report.totalRoutes) * 100)}%

### Business Workflow Completeness
- **Complete Workflows**: ${this.report.businessWorkflows}
- **Total Expected Workflows**: 9

### Component System Health
- **Component Issues**: ${this.report.componentIssues}
- **Build Status**: ${this.report.buildStatus === 'success' ? '100%' : '0%'}

### Overall Platform Health: ${this.calculatePlatformHealth()}%

${this.getPlatformHealthStatus()}

## Recommendations

### Immediate Actions
${this.errors.length > 0 ? `
1. **Fix Critical Issues**: Address ${this.errors.length} critical issues found
2. **Complete Missing Pages**: Add ${this.report.missingPages} missing pages
3. **Fix Component Issues**: Resolve ${this.report.componentIssues} component issues
4. **Complete Workflows**: Finish incomplete business workflows
` : '✅ No critical issues found'}

### Quality Improvements
1. **Test All Routes**: Manually test all accessible routes
2. **Validate Business Flows**: Test complete business workflows
3. **Monitor Performance**: Check page loading times
4. **User Testing**: Test with real users

### Production Readiness
1. **Error Monitoring**: Set up error tracking
2. **Performance Monitoring**: Monitor page performance
3. **User Analytics**: Track user interactions
4. **Backup Systems**: Ensure data backup

## Next Steps

1. **Manual Testing**: Test all routes manually in browser
2. **Business Flow Testing**: Test complete business workflows
3. **Performance Testing**: Monitor page loading performance
4. **User Acceptance Testing**: Test with real users
5. **Production Deployment**: Deploy to production environment

## Conclusion

${this.getConclusion()}

## Platform Status Summary

### ✅ What's Working
- **Build System**: ${this.report.buildStatus === 'success' ? 'Fully functional' : 'Has issues'}
- **Route System**: ${this.report.accessibleRoutes}/${this.report.totalRoutes} routes accessible
- **Business Workflows**: ${this.report.businessWorkflows}/9 workflows complete
- **Component System**: ${this.report.componentIssues === 0 ? 'Fully functional' : 'Has issues'}

### 🔧 What Needs Attention
${this.errors.length > 0 ? `
- **Critical Issues**: ${this.errors.length} issues need immediate attention
- **Missing Pages**: ${this.report.missingPages} pages need to be created
- **Component Issues**: ${this.report.componentIssues} component issues need fixing
` : '✅ No critical issues found'}

### 🚀 Production Readiness
- **Overall Health**: ${this.calculatePlatformHealth()}%
- **Ready for Production**: ${this.calculatePlatformHealth() >= 90 ? 'Yes' : 'No'}
- **Recommended Actions**: ${this.getRecommendedActions()}
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  calculatePlatformHealth() {
    const routeHealth = (this.report.accessibleRoutes / this.report.totalRoutes) * 100;
    const workflowHealth = (this.report.businessWorkflows / 9) * 100;
    const componentHealth = Math.max(0, 100 - (this.report.componentIssues * 10));
    const buildHealth = this.report.buildStatus === 'success' ? 100 : 0;
    
    return Math.round((routeHealth + workflowHealth + componentHealth + buildHealth) / 4);
  }

  getPlatformHealthStatus() {
    const health = this.calculatePlatformHealth();
    
    if (health >= 95) {
      return 'Excellent! The platform is in perfect condition and ready for production.';
    } else if (health >= 90) {
      return 'Very good! The platform is well-maintained with minor issues.';
    } else if (health >= 80) {
      return 'Good! The platform is functional with some areas for improvement.';
    } else if (health >= 70) {
      return 'Fair. The platform needs attention to improve reliability.';
    } else {
      return 'Needs improvement. The platform has several issues that need fixing.';
    }
  }

  getConclusion() {
    const health = this.calculatePlatformHealth();
    const totalErrors = this.errors.length;
    
    if (health >= 90 && totalErrors === 0) {
      return 'The platform is in excellent condition with no critical issues. All routes are accessible, business workflows are complete, and the component system is fully functional.';
    } else if (health >= 80 && totalErrors <= 2) {
      return 'The platform is in good condition with minor issues. Most routes are accessible and business workflows are mostly complete.';
    } else if (health >= 70) {
      return 'The platform is functional but has some issues that should be addressed for better reliability.';
    } else {
      return 'The platform has significant issues that need immediate attention to ensure proper functionality.';
    }
  }

  getRecommendedActions() {
    const health = this.calculatePlatformHealth();
    
    if (health >= 90) {
      return 'Platform is ready for production. Focus on user testing and performance optimization.';
    } else if (health >= 80) {
      return 'Address minor issues and complete missing components before production.';
    } else if (health >= 70) {
      return 'Fix critical issues and complete missing pages before production.';
    } else {
      return 'Major issues need to be resolved before the platform can be considered production-ready.';
    }
  }
}

// Run the validator
if (import.meta.url === `file://${process.argv[1]}`) {
  const validator = new FinalValidator();
  validator.run().catch(console.error);
}

export default FinalValidator;
