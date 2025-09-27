#!/usr/bin/env node

/**
 * Comprehensive Platform Audit Script
 * 
 * This script performs a systematic audit of all platforms, screens, and components:
 * 1. Audits each platform screen by screen
 * 2. Identifies missing components and dependencies
 * 3. Maps component relationships and imports
 * 4. Checks for incomplete business workflows
 * 5. Applies best product team audit methodology
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Define complete platform structure based on business requirements
const PLATFORM_STRUCTURE = {
  customer: {
    name: 'Customer Platform',
    description: 'B2C Marketplace for customers',
    screens: [
      { name: 'Home', route: '/', file: 'Home.tsx', priority: 'critical' },
      { name: 'Search', route: '/search', file: 'Search.tsx', priority: 'critical' },
      { name: 'Product', route: '/product/:id', file: 'Product.tsx', priority: 'critical' },
      { name: 'VendorStore', route: '/vendor/:id', file: 'VendorStore.tsx', priority: 'high' },
      { name: 'Cart', route: '/cart', file: 'Cart.tsx', priority: 'critical' },
      { name: 'Checkout', route: '/checkout', file: 'Checkout.tsx', priority: 'critical' },
      { name: 'Orders', route: '/orders', file: 'Orders.tsx', priority: 'high' },
      { name: 'TrackOrder', route: '/track', file: 'TrackOrder.tsx', priority: 'high' },
      { name: 'Account', route: '/account', file: 'Account.tsx', priority: 'high' },
      { name: 'Wishlist', route: '/saved', file: 'Wishlist.tsx', priority: 'medium' },
      { name: 'BulkOrders', route: '/bulk-orders', file: 'BulkOrders.tsx', priority: 'medium' },
      { name: 'Vendors', route: '/vendors', file: 'Vendors.tsx', priority: 'medium' },
      { name: 'Products', route: '/products/trending', file: 'Products.tsx', priority: 'medium' },
      { name: 'Help', route: '/help', file: 'Help.tsx', priority: 'low' },
      { name: 'BecomeVendor', route: '/become-vendor', file: 'BecomeVendor.tsx', priority: 'low' },
      { name: 'Partnerships', route: '/partnerships', file: 'Partnerships.tsx', priority: 'low' },
      { name: 'DeveloperAPI', route: '/api', file: 'DeveloperAPI.tsx', priority: 'low' },
      { name: 'Press', route: '/press', file: 'Press.tsx', priority: 'low' }
    ],
    components: [
      'ProductCard', 'VendorCard', 'CartItem', 'OrderCard', 'SearchBar',
      'CategoryFilter', 'PriceFilter', 'RatingFilter', 'Pagination',
      'Breadcrumb', 'Navigation', 'Footer', 'Header'
    ]
  },
  
  seller: {
    name: 'Seller Central',
    description: 'B2B Platform for sellers to manage their business',
    screens: [
      { name: 'Dashboard', route: '/seller/dashboard', file: 'Dashboard.tsx', priority: 'critical' },
      { name: 'Products', route: '/seller/products', file: 'Products.tsx', priority: 'critical' },
      { name: 'Orders', route: '/seller/orders', file: 'Orders.tsx', priority: 'critical' },
      { name: 'Analytics', route: '/seller/analytics', file: 'Analytics.tsx', priority: 'high' },
      { name: 'Settings', route: '/seller/settings', file: 'Settings.tsx', priority: 'high' },
      { name: 'Onboarding', route: '/seller/onboarding', file: 'Onboarding.tsx', priority: 'high' },
      { name: 'DashboardEnhanced', route: '/seller/dashboard-enhanced', file: 'DashboardEnhanced.tsx', priority: 'medium' },
      { name: 'Inventory', route: '/seller/inventory', file: 'Inventory.tsx', priority: 'high' },
      { name: 'Pricing', route: '/seller/pricing', file: 'Pricing.tsx', priority: 'high' },
      { name: 'Customers', route: '/seller/customers', file: 'Customers.tsx', priority: 'medium' },
      { name: 'Earnings', route: '/seller/earnings', file: 'Earnings.tsx', priority: 'high' },
      { name: 'Support', route: '/seller/support', file: 'Support.tsx', priority: 'medium' },
      { name: 'Reports', route: '/seller/reports', file: 'Reports.tsx', priority: 'medium' },
      { name: 'Account', route: '/seller/account', file: 'Account.tsx', priority: 'high' }
    ],
    components: [
      'ProductCard', 'OrderCard', 'StatsCard', 'AnalyticsChart', 'InventoryTable',
      'PricingTable', 'CustomerCard', 'EarningsChart', 'ReportCard',
      'BulkEditModal', 'StockManagementModal', 'ExportReportModal',
      'CrossListingModal', 'VendorRewardsModal', 'ComplianceModal',
      'EditProductModal', 'PreviewUploader', 'OrderFiltersModal',
      'VendorOnboardingModal'
    ]
  },
  
  kam: {
    name: 'KAM Portal',
    description: 'Key Account Management platform for vendor relationships',
    screens: [
      { name: 'Dashboard', route: '/kam/dashboard', file: 'Dashboard.tsx', priority: 'critical' },
      { name: 'Vendors', route: '/kam/vendors', file: 'Vendors.tsx', priority: 'critical' },
      { name: 'Onboarding', route: '/kam/onboarding', file: 'Onboarding.tsx', priority: 'high' },
      { name: 'Disputes', route: '/kam/disputes', file: 'Disputes.tsx', priority: 'high' },
      { name: 'Analytics', route: '/kam/analytics', file: 'Analytics.tsx', priority: 'high' },
      { name: 'Targets', route: '/kam/targets', file: 'Targets.tsx', priority: 'high' },
      { name: 'Settings', route: '/kam/settings', file: 'Settings.tsx', priority: 'high' },
      { name: 'DashboardEnhanced', route: '/kam/dashboard-enhanced', file: 'DashboardEnhanced.tsx', priority: 'medium' },
      { name: 'Contracts', route: '/kam/contracts', file: 'Contracts.tsx', priority: 'high' },
      { name: 'Communications', route: '/kam/communications', file: 'Communications.tsx', priority: 'high' },
      { name: 'Performance', route: '/kam/performance', file: 'Performance.tsx', priority: 'high' },
      { name: 'Reports', route: '/kam/reports', file: 'Reports.tsx', priority: 'medium' },
      { name: 'Portfolio', route: '/kam/portfolio', file: 'Portfolio.tsx', priority: 'medium' }
    ],
    components: [
      'VendorCard', 'PerformanceChart', 'TargetCard', 'ContractCard',
      'CommunicationCard', 'AnalyticsChart', 'ReportCard', 'PortfolioCard',
      'VendorPerformanceAnalytics', 'VendorComplianceTracker'
    ]
  },
  
  admin: {
    name: 'Admin Panel',
    description: 'Administrative platform for platform management',
    screens: [
      { name: 'Dashboard', route: '/admin/dashboard', file: 'Dashboard.tsx', priority: 'critical' },
      { name: 'VendorManagement', route: '/admin/vendor-management', file: 'VendorManagement.tsx', priority: 'critical' },
      { name: 'KAMManagement', route: '/admin/kam-management', file: 'KAMManagement.tsx', priority: 'critical' },
      { name: 'PlatformConfig', route: '/admin/platform-config', file: 'PlatformConfig.tsx', priority: 'high' },
      { name: 'DisputeEscalations', route: '/admin/dispute-escalations', file: 'DisputeEscalations.tsx', priority: 'high' },
      { name: 'Analytics', route: '/admin/analytics', file: 'Analytics.tsx', priority: 'high' },
      { name: 'Users', route: '/admin/users', file: 'Users.tsx', priority: 'high' },
      { name: 'Finances', route: '/admin/finances', file: 'Finances.tsx', priority: 'high' },
      { name: 'Orders', route: '/admin/orders', file: 'Orders.tsx', priority: 'medium' },
      { name: 'Content', route: '/admin/content', file: 'Content.tsx', priority: 'medium' },
      { name: 'System', route: '/admin/system', file: 'System.tsx', priority: 'high' },
      { name: 'Audit', route: '/admin/audit', file: 'Audit.tsx', priority: 'medium' }
    ],
    components: [
      'UserCard', 'VendorCard', 'KAMCard', 'SystemStatusCard', 'AuditLogCard',
      'FinancialChart', 'OrderCard', 'ContentCard', 'ConfigCard',
      'VendorComplianceTracker', 'DisputeCard', 'EscalationCard'
    ]
  }
};

class ComprehensivePlatformAuditor {
  constructor() {
    this.auditResults = {
      platforms: {},
      missingScreens: [],
      missingComponents: [],
      incompleteWorkflows: [],
      componentDependencies: {},
      importIssues: []
    };
    this.report = {
      totalScreens: 0,
      existingScreens: 0,
      missingScreens: 0,
      totalComponents: 0,
      existingComponents: 0,
      missingComponents: 0,
      incompleteWorkflows: 0,
      criticalIssues: 0,
      highPriorityIssues: 0,
      mediumPriorityIssues: 0,
      lowPriorityIssues: 0
    };
  }

  async run() {
    console.log('🔍 Starting Comprehensive Platform Audit...');
    
    try {
      await this.auditAllPlatforms();
      await this.auditComponentDependencies();
      await this.auditBusinessWorkflows();
      await this.auditImportIssues();
      await this.generateReport();
      
      console.log('🔍 Comprehensive Platform Audit completed!');
      console.log(`📱 Total screens: ${this.report.totalScreens}`);
      console.log(`✅ Existing screens: ${this.report.existingScreens}`);
      console.log(`❌ Missing screens: ${this.report.missingScreens}`);
      console.log(`🧩 Total components: ${this.report.totalComponents}`);
      console.log(`✅ Existing components: ${this.report.existingComponents}`);
      console.log(`❌ Missing components: ${this.report.missingComponents}`);
      console.log(`💼 Incomplete workflows: ${this.report.incompleteWorkflows}`);
      
    } catch (error) {
      console.error('❌ Comprehensive Platform Audit failed:', error);
      process.exit(1);
    }
  }

  async auditAllPlatforms() {
    console.log('📱 Auditing all platforms...');
    
    Object.entries(PLATFORM_STRUCTURE).forEach(([platformKey, platform]) => {
      this.auditPlatform(platformKey, platform);
    });
  }

  auditPlatform(platformKey, platform) {
    console.log(`  🔍 Auditing ${platform.name}...`);
    
    this.auditResults.platforms[platformKey] = {
      name: platform.name,
      description: platform.description,
      screens: {},
      components: {},
      issues: []
    };
    
    // Audit screens
    platform.screens.forEach(screen => {
      this.auditScreen(platformKey, screen);
    });
    
    // Audit components
    platform.components.forEach(component => {
      this.auditComponent(platformKey, component);
    });
  }

  auditScreen(platformKey, screen) {
    this.report.totalScreens++;
    
    const screenPath = path.join(process.cwd(), 'src/pages', platformKey, screen.file);
    const exists = fs.existsSync(screenPath);
    
    if (exists) {
      this.report.existingScreens++;
      this.auditResults.platforms[platformKey].screens[screen.name] = {
        status: 'exists',
        file: screen.file,
        route: screen.route,
        priority: screen.priority,
        path: screenPath
      };
      
      // Check for import issues in the screen
      this.checkScreenImports(screenPath, platformKey, screen);
    } else {
      this.report.missingScreens++;
      this.auditResults.missingScreens.push({
        platform: platformKey,
        screen: screen.name,
        file: screen.file,
        route: screen.route,
        priority: screen.priority,
        path: screenPath
      });
      
      this.auditResults.platforms[platformKey].screens[screen.name] = {
        status: 'missing',
        file: screen.file,
        route: screen.route,
        priority: screen.priority,
        path: screenPath
      };
      
      // Add to priority-based issues
      this.addPriorityIssue(screen.priority, `Missing screen: ${screen.name} (${platformKey})`);
    }
  }

  checkScreenImports(screenPath, platformKey, screen) {
    try {
      const content = fs.readFileSync(screenPath, 'utf8');
      
      // Check for problematic imports
      const problematicImports = [
        'UnifiedBusinessSearch', 'UnifiedBusinessGrid', 'UnifiedBusinessSectionHeader',
        'UnifiedBusinessDataTable', 'UnifiedBusinessActionBar', 'UnifiedBusinessStatsCard',
        'UnifiedBusinessOrderCard', 'UnifiedBusinessVendorCard'
      ];
      
      problematicImports.forEach(importName => {
        if (content.includes(`<${importName}`)) {
          this.auditResults.importIssues.push({
            platform: platformKey,
            screen: screen.name,
            issue: 'Using undefined component',
            component: importName,
            suggestion: `Replace ${importName} with ${importName.replace('Unified', '')}`
          });
          
          this.addPriorityIssue(screen.priority, `Import issue in ${screen.name}: ${importName}`);
        }
      });
      
      // Check for missing role-specific components
      this.checkRoleSpecificComponents(content, platformKey, screen);
      
    } catch (error) {
      console.warn(`⚠️  Failed to check imports in ${screenPath}:`, error.message);
    }
  }

  checkRoleSpecificComponents(content, platformKey, screen) {
    const roleComponents = {
      seller: [
        'BulkEditModal', 'StockManagementModal', 'ExportReportModal',
        'CrossListingModal', 'VendorRewardsModal', 'ComplianceModal',
        'EditProductModal', 'PreviewUploader', 'OrderFiltersModal',
        'VendorOnboardingModal'
      ],
      kam: [
        'VendorPerformanceAnalytics', 'VendorComplianceTracker'
      ],
      admin: [
        'VendorComplianceTracker', 'DisputeCard', 'EscalationCard'
      ]
    };
    
    const platformComponents = roleComponents[platformKey] || [];
    
    platformComponents.forEach(component => {
      if (content.includes(component)) {
        const componentPath = path.join(process.cwd(), 'src/components', platformKey, `${component}.tsx`);
        if (!fs.existsSync(componentPath)) {
          this.auditResults.missingComponents.push({
            platform: platformKey,
            screen: screen.name,
            component,
            path: componentPath,
            priority: screen.priority
          });
          
          this.addPriorityIssue(screen.priority, `Missing component: ${component} (used in ${screen.name})`);
        }
      }
    });
  }

  auditComponent(platformKey, component) {
    this.report.totalComponents++;
    
    const componentPath = path.join(process.cwd(), 'src/components', platformKey, `${component}.tsx`);
    const exists = fs.existsSync(componentPath);
    
    if (exists) {
      this.report.existingComponents++;
      this.auditResults.platforms[platformKey].components[component] = {
        status: 'exists',
        path: componentPath
      };
    } else {
      this.report.missingComponents++;
      this.auditResults.missingComponents.push({
        platform: platformKey,
        component,
        path: componentPath,
        priority: 'medium'
      });
      
      this.auditResults.platforms[platformKey].components[component] = {
        status: 'missing',
        path: componentPath
      };
      
      this.addPriorityIssue('medium', `Missing component: ${component} (${platformKey})`);
    }
  }

  async auditComponentDependencies() {
    console.log('🔗 Auditing component dependencies...');
    
    // Check unified business system components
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
          this.auditResults.missingComponents.push({
            platform: 'shared',
            component,
            path: unifiedSystemPath,
            priority: 'high'
          });
          
          this.addPriorityIssue('high', `Missing business component: ${component}`);
        }
      });
    }
    
    // Check component registry
    const registryPath = path.join(process.cwd(), 'src/components/ui/component-registry.tsx');
    if (fs.existsSync(registryPath)) {
      const content = fs.readFileSync(registryPath, 'utf8');
      
      if (!content.includes('unified-business-system')) {
        this.addPriorityIssue('medium', 'Unified business system not registered in component registry');
      }
    }
  }

  async auditBusinessWorkflows() {
    console.log('💼 Auditing business workflows...');
    
    const workflows = [
      {
        name: 'Seller Product Management',
        platform: 'seller',
        screens: ['Products', 'Inventory', 'Pricing'],
        priority: 'critical'
      },
      {
        name: 'Seller Order Management',
        platform: 'seller',
        screens: ['Orders', 'Customers', 'Support'],
        priority: 'high'
      },
      {
        name: 'KAM Vendor Management',
        platform: 'kam',
        screens: ['Vendors', 'Contracts', 'Communications'],
        priority: 'critical'
      },
      {
        name: 'KAM Performance Tracking',
        platform: 'kam',
        screens: ['Analytics', 'Performance', 'Reports'],
        priority: 'high'
      },
      {
        name: 'Admin User Management',
        platform: 'admin',
        screens: ['VendorManagement', 'KAMManagement', 'Users'],
        priority: 'critical'
      },
      {
        name: 'Admin System Management',
        platform: 'admin',
        screens: ['PlatformConfig', 'System', 'Audit'],
        priority: 'high'
      }
    ];
    
    workflows.forEach(workflow => {
      const missingScreens = workflow.screens.filter(screenName => {
        const screen = this.auditResults.platforms[workflow.platform]?.screens[screenName];
        return !screen || screen.status === 'missing';
      });
      
      if (missingScreens.length > 0) {
        this.report.incompleteWorkflows++;
        this.auditResults.incompleteWorkflows.push({
          workflow: workflow.name,
          platform: workflow.platform,
          missingScreens,
          priority: workflow.priority
        });
        
        this.addPriorityIssue(workflow.priority, `Incomplete workflow: ${workflow.name} - missing ${missingScreens.join(', ')}`);
      }
    });
  }

  async auditImportIssues() {
    console.log('📦 Auditing import issues...');
    
    // Check all TypeScript files for import issues
    const srcDir = path.join(process.cwd(), 'src');
    const files = this.getAllFiles(srcDir, ['.tsx', '.ts']);
    
    files.forEach(file => {
      try {
        const content = fs.readFileSync(file, 'utf8');
        this.checkFileImports(content, file);
      } catch (error) {
        console.warn(`⚠️  Failed to check imports in ${file}:`, error.message);
      }
    });
  }

  checkFileImports(content, filePath) {
    // Check for undefined component usage
    const undefinedComponents = [
      'UnifiedBusinessSearch', 'UnifiedBusinessGrid', 'UnifiedBusinessSectionHeader',
      'UnifiedBusinessDataTable', 'UnifiedBusinessActionBar', 'UnifiedBusinessStatsCard',
      'UnifiedBusinessOrderCard', 'UnifiedBusinessVendorCard', 'UnifiedBusinessLoadingSkeleton'
    ];
    
    undefinedComponents.forEach(component => {
      if (content.includes(`<${component}`)) {
        this.auditResults.importIssues.push({
          file: filePath,
          issue: 'Using undefined component',
          component,
          suggestion: `Replace ${component} with ${component.replace('Unified', '')}`
        });
      }
    });
    
    // Check for missing imports
    const importMatches = content.match(/import\s+[^;]+;/g);
    if (importMatches) {
      importMatches.forEach(importStatement => {
        const fromMatch = importStatement.match(/from\s+['"]([^'"]*)['"]/);
        if (fromMatch) {
          const importPath = fromMatch[1];
          
          if (importPath.startsWith('@/')) {
            const resolvedPath = path.join(process.cwd(), 'src', importPath.replace('@/', ''));
            if (!fs.existsSync(resolvedPath) && !fs.existsSync(resolvedPath + '.tsx') && !fs.existsSync(resolvedPath + '.ts')) {
              this.auditResults.importIssues.push({
                file: filePath,
                issue: 'Import path may not resolve',
                import: importPath,
                suggestion: 'Check if the imported file exists'
              });
            }
          }
        }
      });
    }
  }

  addPriorityIssue(priority, issue) {
    switch (priority) {
      case 'critical':
        this.report.criticalIssues++;
        break;
      case 'high':
        this.report.highPriorityIssues++;
        break;
      case 'medium':
        this.report.mediumPriorityIssues++;
        break;
      case 'low':
        this.report.lowPriorityIssues++;
        break;
    }
  }

  async generateReport() {
    console.log('📋 Generating comprehensive audit report...');
    
    const reportPath = path.join(process.cwd(), 'COMPREHENSIVE_PLATFORM_AUDIT_REPORT.md');
    
    const reportContent = `# Comprehensive Platform Audit Report

Generated on: ${new Date().toISOString()}

## Executive Summary
- **Total Screens**: ${this.report.totalScreens}
- **Existing Screens**: ${this.report.existingScreens}
- **Missing Screens**: ${this.report.missingScreens}
- **Total Components**: ${this.report.totalComponents}
- **Existing Components**: ${this.report.existingComponents}
- **Missing Components**: ${this.report.missingComponents}
- **Incomplete Workflows**: ${this.report.incompleteWorkflows}

## Priority Issues Summary
- **Critical Issues**: ${this.report.criticalIssues}
- **High Priority Issues**: ${this.report.highPriorityIssues}
- **Medium Priority Issues**: ${this.report.mediumPriorityIssues}
- **Low Priority Issues**: ${this.report.lowPriorityIssues}

## Platform-by-Platform Audit Results

${Object.entries(this.auditResults.platforms).map(([platformKey, platform]) => this.generatePlatformReport(platformKey, platform)).join('\n')}

## Missing Screens by Platform

${Object.entries(PLATFORM_STRUCTURE).map(([platformKey, platform]) => {
  const missingScreens = this.auditResults.missingScreens.filter(s => s.platform === platformKey);
  if (missingScreens.length === 0) return '';
  
  return `### ${platform.name}
${missingScreens.map(screen => `- **${screen.screen}** (${screen.priority}): \`${screen.file}\` - ${screen.route}`).join('\n')}`;
}).filter(Boolean).join('\n')}

## Missing Components by Platform

${Object.entries(PLATFORM_STRUCTURE).map(([platformKey, platform]) => {
  const missingComponents = this.auditResults.missingComponents.filter(c => c.platform === platformKey);
  if (missingComponents.length === 0) return '';
  
  return `### ${platform.name}
${missingComponents.map(comp => `- **${comp.component}**: \`${comp.path}\``).join('\n')}`;
}).filter(Boolean).join('\n')}

## Incomplete Business Workflows

${this.auditResults.incompleteWorkflows.map(workflow => `### ${workflow.workflow} (${workflow.platform})
- **Priority**: ${workflow.priority}
- **Missing Screens**: ${workflow.missingScreens.join(', ')}
- **Impact**: Incomplete business workflow affecting ${workflow.platform} operations
`).join('\n')}

## Import Issues

### Undefined Component Usage
${this.auditResults.importIssues.filter(issue => issue.issue === 'Using undefined component').map(issue => `- **${issue.file}**: ${issue.component} - ${issue.suggestion}`).join('\n')}

### Import Path Issues
${this.auditResults.importIssues.filter(issue => issue.issue === 'Import path may not resolve').map(issue => `- **${issue.file}**: ${issue.import} - ${issue.suggestion}`).join('\n')}

## Strategic Recommendations

### Immediate Actions (Critical Priority)
${this.getPriorityRecommendations('critical')}

### High Priority Actions
${this.getPriorityRecommendations('high')}

### Medium Priority Actions
${this.getPriorityRecommendations('medium')}

### Low Priority Actions
${this.getPriorityRecommendations('low')}

## Component Dependencies Map

${this.generateComponentDependencyMap()}

## Quality Metrics

### Screen Completeness
- **Overall**: ${Math.round((this.report.existingScreens / this.report.totalScreens) * 100)}%
- **Customer Platform**: ${this.getPlatformCompleteness('customer')}%
- **Seller Platform**: ${this.getPlatformCompleteness('seller')}%
- **KAM Platform**: ${this.getPlatformCompleteness('kam')}%
- **Admin Platform**: ${this.getPlatformCompleteness('admin')}%

### Component Completeness
- **Overall**: ${Math.round((this.report.existingComponents / this.report.totalComponents) * 100)}%
- **Shared Components**: ${this.getSharedComponentCompleteness()}%
- **Platform-Specific Components**: ${this.getPlatformComponentCompleteness()}%

### Workflow Completeness
- **Complete Workflows**: ${6 - this.report.incompleteWorkflows}/6 (${Math.round(((6 - this.report.incompleteWorkflows) / 6) * 100)}%)

## Next Steps

### Phase 1: Critical Issues (Week 1)
1. Fix all undefined component usage
2. Create missing critical priority screens
3. Complete critical business workflows

### Phase 2: High Priority Issues (Week 2)
1. Create missing high priority screens
2. Implement missing high priority components
3. Complete high priority workflows

### Phase 3: Medium Priority Issues (Week 3)
1. Create missing medium priority screens
2. Implement missing medium priority components
3. Complete medium priority workflows

### Phase 4: Low Priority Issues (Week 4)
1. Create missing low priority screens
2. Implement missing low priority components
3. Polish and optimization

## Conclusion

${this.getAuditConclusion()}
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  generatePlatformReport(platformKey, platform) {
    const missingScreens = Object.values(platform.screens).filter(screen => screen.status === 'missing').length;
    const missingComponents = Object.values(platform.components).filter(comp => comp.status === 'missing').length;
    const totalScreens = Object.keys(platform.screens).length;
    const totalComponents = Object.keys(platform.components).length;
    
    return `### ${platform.name}
- **Description**: ${platform.description}
- **Screen Completeness**: ${totalScreens - missingScreens}/${totalScreens} (${Math.round(((totalScreens - missingScreens) / totalScreens) * 100)}%)
- **Component Completeness**: ${totalComponents - missingComponents}/${totalComponents} (${Math.round(((totalComponents - missingComponents) / totalComponents) * 100)}%)
- **Missing Screens**: ${missingScreens}
- **Missing Components**: ${missingComponents}
`;
  }

  getPriorityRecommendations(priority) {
    const issues = this.auditResults.missingScreens.filter(s => s.priority === priority);
    if (issues.length === 0) return '✅ No issues found';
    
    return issues.map(issue => `1. **Create ${issue.screen}** (${issue.platform}): ${issue.file} - ${issue.route}`).join('\n');
  }

  generateComponentDependencyMap() {
    return `### Shared Components (UI)
- **unified-business-system.tsx**: Business components for all platforms
- **component-registry.tsx**: Component registration system
- **bulk-operations.tsx**: Bulk operation components
- **export-system.tsx**: Export functionality components
- **analytics-integration.tsx**: Analytics components

### Platform-Specific Components
${Object.entries(PLATFORM_STRUCTURE).map(([platformKey, platform]) => {
  const missingComponents = this.auditResults.missingComponents.filter(c => c.platform === platformKey);
  const existingComponents = platform.components.filter(comp => !missingComponents.some(m => m.component === comp));
  
  return `#### ${platform.name}
- **Existing**: ${existingComponents.join(', ')}
- **Missing**: ${missingComponents.map(m => m.component).join(', ')}`;
}).join('\n')}`;
  }

  getPlatformCompleteness(platformKey) {
    const platform = this.auditResults.platforms[platformKey];
    if (!platform) return 0;
    
    const totalScreens = Object.keys(platform.screens).length;
    const existingScreens = Object.values(platform.screens).filter(screen => screen.status === 'exists').length;
    
    return Math.round((existingScreens / totalScreens) * 100);
  }

  getSharedComponentCompleteness() {
    const sharedComponents = this.auditResults.missingComponents.filter(c => c.platform === 'shared');
    return sharedComponents.length === 0 ? 100 : Math.round(((5 - sharedComponents.length) / 5) * 100);
  }

  getPlatformComponentCompleteness() {
    const platformComponents = this.auditResults.missingComponents.filter(c => c.platform !== 'shared');
    const totalPlatformComponents = Object.values(PLATFORM_STRUCTURE).reduce((sum, platform) => sum + platform.components.length, 0);
    
    return Math.round(((totalPlatformComponents - platformComponents.length) / totalPlatformComponents) * 100);
  }

  getAuditConclusion() {
    const totalIssues = this.report.criticalIssues + this.report.highPriorityIssues + this.report.mediumPriorityIssues + this.report.lowPriorityIssues;
    const screenCompleteness = Math.round((this.report.existingScreens / this.report.totalScreens) * 100);
    const componentCompleteness = Math.round((this.report.existingComponents / this.report.totalComponents) * 100);
    
    if (screenCompleteness >= 90 && componentCompleteness >= 90 && totalIssues <= 5) {
      return 'The platform is in excellent condition with high completeness and minimal issues. Ready for production with minor improvements.';
    } else if (screenCompleteness >= 80 && componentCompleteness >= 80 && totalIssues <= 10) {
      return 'The platform is in good condition with good completeness and manageable issues. Ready for production with some improvements.';
    } else if (screenCompleteness >= 70 && componentCompleteness >= 70 && totalIssues <= 20) {
      return 'The platform is functional but needs attention to improve completeness and resolve issues before production.';
    } else {
      return 'The platform has significant gaps and issues that need immediate attention before it can be considered production-ready.';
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

// Run the auditor
if (import.meta.url === `file://${process.argv[1]}`) {
  const auditor = new ComprehensivePlatformAuditor();
  auditor.run().catch(console.error);
}

export default ComprehensivePlatformAuditor;
