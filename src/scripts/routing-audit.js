#!/usr/bin/env node

/**
 * Routing Audit Script
 * 
 * This script performs comprehensive analysis of routing and missing pages:
 * 1. Identifies missing routes and navigation mismatches
 * 2. Checks for broken navigation links
 * 3. Validates all routes have corresponding pages
 * 4. Identifies missing authentication flows
 * 5. Checks for incomplete business workflows
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Expected routes based on navigation and business requirements
const EXPECTED_ROUTES = {
  // Customer routes
  customer: [
    '/',
    '/search',
    '/product/:productId',
    '/vendor/:vendorId',
    '/cart',
    '/checkout',
    '/orders',
    '/orders/:orderId',
    '/track',
    '/account',
    '/saved',
    '/bulk-orders',
    '/vendors',
    '/products/trending',
    '/returns',
    '/size-guide',
    '/help',
    '/privacy',
    '/terms',
    '/refund',
    '/partnerships',
    '/api',
    '/press',
    '/become-vendor'
  ],
  
  // Seller routes
  seller: [
    '/seller',
    '/seller/dashboard',
    '/seller/products',
    '/seller/orders',
    '/seller/analytics',
    '/seller/account',
    '/seller/settings',
    '/seller/onboarding',
    '/seller/dashboard-enhanced',
    // Missing business routes
    '/seller/inventory',
    '/seller/pricing',
    '/seller/customers',
    '/seller/earnings',
    '/seller/support',
    '/seller/reports'
  ],
  
  // KAM routes
  kam: [
    '/kam',
    '/kam/dashboard',
    '/kam/vendors',
    '/kam/onboarding',
    '/kam/disputes',
    '/kam/analytics',
    '/kam/targets',
    '/kam/settings',
    '/kam/dashboard-enhanced',
    // Missing advanced routes
    '/kam/contracts',
    '/kam/communications',
    '/kam/performance',
    '/kam/reports',
    '/kam/portfolio'
  ],
  
  // Admin routes
  admin: [
    '/admin',
    '/admin/dashboard',
    '/admin/vendor-management',
    '/admin/kam-management',
    '/admin/platform-config',
    '/admin/dispute-escalations',
    '/admin/analytics',
    // Missing system routes
    '/admin/users',
    '/admin/finances',
    '/admin/orders',
    '/admin/content',
    '/admin/system',
    '/admin/audit'
  ],
  
  // Auth routes
  auth: [
    '/auth/login',
    '/auth/register',
    '/auth/business-login',
    '/auth/business-register',
    '/auth/forgot-password',
    '/auth/reset-password',
    '/auth/verify-email',
    '/auth/logout'
  ],
  
  // Utility routes
  utility: [
    '/unauthorized',
    '/not-found',
    '/maintenance',
    '/coming-soon'
  ]
};

class RoutingAuditor {
  constructor() {
    this.auditResults = {
      existingRoutes: [],
      missingRoutes: [],
      brokenNavigation: [],
      missingPages: [],
      navigationMismatches: [],
      authIssues: []
    };
    this.report = {
      totalRoutes: 0,
      existingRoutes: 0,
      missingRoutes: 0,
      brokenNavigation: 0,
      missingPages: 0,
      navigationMismatches: 0,
      authIssues: 0
    };
  }

  async run() {
    console.log('🔍 Starting Routing Audit...');
    
    try {
      await this.scanRoutes();
      await this.checkNavigationMismatches();
      await this.identifyMissingPages();
      await this.checkAuthRoutes();
      await this.validateBusinessFlows();
      await this.generateReport();
      
      console.log('✅ Routing Audit completed!');
      console.log(`📊 Total routes: ${this.report.totalRoutes}`);
      console.log(`✅ Existing routes: ${this.report.existingRoutes}`);
      console.log(`❌ Missing routes: ${this.report.missingRoutes}`);
      console.log(`🔗 Broken navigation: ${this.report.brokenNavigation}`);
      console.log(`📄 Missing pages: ${this.report.missingPages}`);
      
    } catch (error) {
      console.error('❌ Routing Audit failed:', error);
      process.exit(1);
    }
  }

  async scanRoutes() {
    console.log('📁 Scanning routes...');
    
    // Read App.tsx to get defined routes
    const appPath = path.join(process.cwd(), 'src/App.tsx');
    if (fs.existsSync(appPath)) {
      const appContent = fs.readFileSync(appPath, 'utf8');
      this.extractRoutesFromApp(appContent);
    }
    
    // Read LazyRoutes.tsx to get exported pages
    const lazyRoutesPath = path.join(process.cwd(), 'src/components/LazyRoutes.tsx');
    if (fs.existsSync(lazyRoutesPath)) {
      const lazyContent = fs.readFileSync(lazyRoutesPath, 'utf8');
      this.extractPagesFromLazyRoutes(lazyContent);
    }
    
    // Check actual page files
    this.checkPageFiles();
  }

  extractRoutesFromApp(content) {
    // Extract route paths from App.tsx
    const routeMatches = content.match(/path="([^"]+)"/g);
    if (routeMatches) {
      routeMatches.forEach(match => {
        const path = match.replace('path="', '').replace('"', '');
        if (path !== '*' && path !== '/kam/*' && path !== '/admin/*') {
          this.auditResults.existingRoutes.push(path);
          this.report.existingRoutes++;
        }
      });
    }
  }

  extractPagesFromLazyRoutes(content) {
    // Extract exported page names from LazyRoutes.tsx
    const exportMatches = content.match(/export\s*{\s*default\s+as\s+(\w+)\s+}/g);
    if (exportMatches) {
      exportMatches.forEach(match => {
        const pageName = match.match(/as\s+(\w+)/)[1];
        this.auditResults.existingPages = this.auditResults.existingPages || [];
        this.auditResults.existingPages.push(pageName);
      });
    }
  }

  checkPageFiles() {
    console.log('📄 Checking page files...');
    
    const pagesDir = path.join(process.cwd(), 'src/pages');
    if (fs.existsSync(pagesDir)) {
      this.scanPageDirectory(pagesDir);
    }
  }

  scanPageDirectory(dir, basePath = '') {
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        this.scanPageDirectory(fullPath, path.join(basePath, item));
      } else if (item.endsWith('.tsx') && item !== 'index.tsx') {
        const pageName = item.replace('.tsx', '');
        const pagePath = path.join(basePath, pageName).replace(/\\/g, '/');
        this.auditResults.existingPages = this.auditResults.existingPages || [];
        this.auditResults.existingPages.push(pagePath);
      }
    });
  }

  async checkNavigationMismatches() {
    console.log('🔗 Checking navigation mismatches...');
    
    // Check UnifiedBusinessLayout for navigation vs routes
    const layoutPath = path.join(process.cwd(), 'src/layouts/UnifiedBusinessLayout.tsx');
    if (fs.existsSync(layoutPath)) {
      const layoutContent = fs.readFileSync(layoutPath, 'utf8');
      this.extractNavigationPaths(layoutContent);
    }
  }

  extractNavigationPaths(content) {
    // Extract navigation paths from layout files
    const navMatches = content.match(/path:\s*"([^"]+)"/g);
    if (navMatches) {
      navMatches.forEach(match => {
        const navPath = match.replace('path: "', '').replace('"', '');
        
        // Check if this navigation path has a corresponding route
        if (!this.auditResults.existingRoutes.includes(navPath)) {
          this.auditResults.navigationMismatches.push({
            navigation: navPath,
            issue: 'Navigation points to non-existent route'
          });
          this.report.navigationMismatches++;
        }
      });
    }
  }

  async identifyMissingPages() {
    console.log('📄 Identifying missing pages...');
    
    // Check for missing routes based on expected routes
    Object.entries(EXPECTED_ROUTES).forEach(([category, routes]) => {
      routes.forEach(route => {
        if (!this.auditResults.existingRoutes.includes(route)) {
          this.auditResults.missingRoutes.push({
            category,
            route,
            type: 'missing_route'
          });
          this.report.missingRoutes++;
        }
      });
    });
    
    // Check for missing page files
    this.checkMissingPageFiles();
  }

  checkMissingPageFiles() {
    const expectedPages = [
      // Customer pages
      'customer/Home', 'customer/Search', 'customer/Product', 'customer/VendorStore',
      'customer/Cart', 'customer/Checkout', 'customer/Orders', 'customer/TrackOrder',
      'customer/Account', 'customer/Wishlist', 'customer/BulkOrders', 'customer/Vendors',
      'customer/Products', 'customer/Partnerships', 'customer/DeveloperAPI', 'customer/Press',
      'customer/Help', 'customer/BecomeVendor',
      
      // Seller pages
      'seller/Dashboard', 'seller/Products', 'seller/Orders', 'seller/Analytics',
      'seller/Account', 'seller/Settings', 'seller/Onboarding', 'seller/DashboardEnhanced',
      
      // KAM pages
      'kam/Dashboard', 'kam/Vendors', 'kam/Onboarding', 'kam/Disputes',
      'kam/Analytics', 'kam/Targets', 'kam/Settings', 'kam/DashboardEnhanced',
      
      // Admin pages
      'admin/Dashboard', 'admin/VendorManagement', 'admin/KAMManagement',
      'admin/PlatformConfig', 'admin/DisputeEscalations', 'admin/Analytics',
      
      // Utility pages
      'NotFound', 'Unauthorized'
    ];
    
    expectedPages.forEach(pagePath => {
      const filePath = path.join(process.cwd(), 'src/pages', `${pagePath}.tsx`);
      if (!fs.existsSync(filePath)) {
        this.auditResults.missingPages.push({
          page: pagePath,
          file: filePath,
          type: 'missing_file'
        });
        this.report.missingPages++;
      }
    });
  }

  async checkAuthRoutes() {
    console.log('🔐 Checking authentication routes...');
    
    // Check for auth-related navigation
    const authNavigation = [
      '/auth/business-login',
      '/auth/login',
      '/auth/register',
      '/auth/logout'
    ];
    
    authNavigation.forEach(authPath => {
      if (!this.auditResults.existingRoutes.includes(authPath)) {
        this.auditResults.authIssues.push({
          path: authPath,
          issue: 'Authentication route missing'
        });
        this.report.authIssues++;
      }
    });
  }

  async validateBusinessFlows() {
    console.log('💼 Validating business flows...');
    
    // Check for complete business workflows
    const businessFlows = {
      seller: [
        { flow: 'Product Management', pages: ['Products', 'Inventory', 'Pricing'] },
        { flow: 'Order Management', pages: ['Orders', 'Customers', 'Support'] },
        { flow: 'Analytics', pages: ['Analytics', 'Reports', 'Earnings'] }
      ],
      kam: [
        { flow: 'Vendor Management', pages: ['Vendors', 'Contracts', 'Communications'] },
        { flow: 'Performance', pages: ['Analytics', 'Performance', 'Reports'] },
        { flow: 'Targets', pages: ['Targets', 'Portfolio'] }
      ],
      admin: [
        { flow: 'User Management', pages: ['VendorManagement', 'KAMManagement', 'Users'] },
        { flow: 'System Management', pages: ['PlatformConfig', 'System', 'Audit'] },
        { flow: 'Financial Management', pages: ['Analytics', 'Finances', 'Orders'] }
      ]
    };
    
    Object.entries(businessFlows).forEach(([role, flows]) => {
      flows.forEach(flow => {
        const missingPages = flow.pages.filter(page => {
          const pagePath = `${role}/${page}`;
          return !this.auditResults.existingPages?.includes(pagePath);
        });
        
        if (missingPages.length > 0) {
          this.auditResults.missingPages.push({
            role,
            flow: flow.flow,
            missingPages,
            type: 'incomplete_business_flow'
          });
        }
      });
    });
  }

  async generateReport() {
    console.log('📋 Generating routing audit report...');
    
    const reportPath = path.join(process.cwd(), 'ROUTING_AUDIT_REPORT.md');
    
    const reportContent = `# Routing Audit Report

Generated on: ${new Date().toISOString()}

## Summary
- **Total Expected Routes**: ${Object.values(EXPECTED_ROUTES).flat().length}
- **Existing Routes**: ${this.report.existingRoutes}
- **Missing Routes**: ${this.report.missingRoutes}
- **Navigation Mismatches**: ${this.report.navigationMismatches}
- **Missing Pages**: ${this.report.missingPages}
- **Auth Issues**: ${this.report.authIssues}

## Existing Routes ✅
${this.auditResults.existingRoutes.map(route => `- ${route}`).join('\n')}

## Missing Routes ❌
${this.auditResults.missingRoutes.map(item => `- **${item.category}**: ${item.route}`).join('\n')}

## Navigation Mismatches ⚠️
${this.auditResults.navigationMismatches.map(item => `- **${item.navigation}**: ${item.issue}`).join('\n')}

## Missing Pages 📄
${this.auditResults.missingPages.map(item => `- **${item.page || item.role}**: ${item.file || item.missingPages?.join(', ')}`).join('\n')}

## Authentication Issues 🔐
${this.auditResults.authIssues.map(item => `- **${item.path}**: ${item.issue}`).join('\n')}

## Critical Missing Routes

### Authentication Flow
${EXPECTED_ROUTES.auth.filter(route => !this.auditResults.existingRoutes.includes(route)).map(route => `- ${route}`).join('\n')}

### Seller Business Management
${EXPECTED_ROUTES.seller.filter(route => !this.auditResults.existingRoutes.includes(route)).map(route => `- ${route}`).join('\n')}

### KAM Advanced Features
${EXPECTED_ROUTES.kam.filter(route => !this.auditResults.existingRoutes.includes(route)).map(route => `- ${route}`).join('\n')}

### Admin System Management
${EXPECTED_ROUTES.admin.filter(route => !this.auditResults.existingRoutes.includes(route)).map(route => `- ${route}`).join('\n')}

## Recommendations

### Immediate Actions
1. **Create Missing Authentication Routes**: Essential for user access
2. **Complete Business Workflows**: Add missing business management pages
3. **Fix Navigation Mismatches**: Ensure all navigation works correctly
4. **Add Missing Utility Routes**: Complete the routing system

### Business Flow Completion
1. **Seller Platform**: Add inventory, pricing, customers, earnings pages
2. **KAM Platform**: Add contracts, communications, performance pages
3. **Admin Platform**: Add users, finances, system management pages

### Navigation Fixes
1. **Remove Broken Navigation**: Fix or remove navigation items that don't work
2. **Add Missing Routes**: Create routes for all navigation items
3. **Test All Navigation**: Ensure all navigation works correctly

## Next Steps

1. **Priority 1**: Fix authentication routes and navigation mismatches
2. **Priority 2**: Complete business workflows with missing pages
3. **Priority 3**: Add advanced features and system management
4. **Priority 4**: Test all routes and navigation thoroughly

## Quality Metrics

- **Route Completeness**: ${Math.round((this.report.existingRoutes / (this.report.existingRoutes + this.report.missingRoutes)) * 100)}%
- **Navigation Health**: ${this.report.navigationMismatches === 0 ? '100%' : `${Math.round(((this.report.existingRoutes - this.report.navigationMismatches) / this.report.existingRoutes) * 100)}%`}
- **Page Completeness**: ${this.auditResults.existingPages ? Math.round((this.auditResults.existingPages.length / (this.auditResults.existingPages.length + this.report.missingPages)) * 100) : 0}%

## Overall Routing Health: ${this.calculateRoutingHealth()}%

${this.getRoutingRecommendations()}
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  calculateRoutingHealth() {
    const totalExpected = Object.values(EXPECTED_ROUTES).flat().length;
    const existing = this.report.existingRoutes;
    const missing = this.report.missingRoutes;
    
    if (totalExpected === 0) return 100;
    
    return Math.round((existing / (existing + missing)) * 100);
  }

  getRoutingRecommendations() {
    const health = this.calculateRoutingHealth();
    
    if (health >= 90) {
      return 'Excellent! Your routing system is in great shape. Focus on fixing navigation mismatches.';
    } else if (health >= 80) {
      return 'Good! Your routing system is well-structured. Add missing business routes.';
    } else if (health >= 70) {
      return 'Fair. Your routing system needs attention. Prioritize missing authentication routes.';
    } else if (health >= 60) {
      return 'Needs improvement. Your routing system requires significant work. Start with critical missing routes.';
    } else {
      return 'Critical. Your routing system needs immediate attention. Focus on basic routing first.';
    }
  }
}

// Run the auditor
if (import.meta.url === `file://${process.argv[1]}`) {
  const auditor = new RoutingAuditor();
  auditor.run().catch(console.error);
}

export default RoutingAuditor;
