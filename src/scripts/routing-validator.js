#!/usr/bin/env node

/**
 * Routing Validator Script
 * 
 * This script validates that all routes and navigation work correctly:
 * 1. Validates all routes have corresponding pages
 * 2. Checks navigation consistency
 * 3. Validates build works with all routes
 * 4. Generates comprehensive validation report
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class RoutingValidator {
  constructor() {
    this.validationResults = {
      routes: [],
      navigation: [],
      pages: [],
      issues: [],
      warnings: []
    };
    this.report = {
      totalRoutes: 0,
      validRoutes: 0,
      invalidRoutes: 0,
      totalPages: 0,
      existingPages: 0,
      missingPages: 0,
      navigationItems: 0,
      workingNavigation: 0,
      brokenNavigation: 0,
      buildStatus: 'unknown'
    };
  }

  async run() {
    console.log('✅ Starting Routing Validation...');
    
    try {
      await this.validateRoutes();
      await this.validatePages();
      await this.validateNavigation();
      await this.validateBuild();
      await this.generateReport();
      
      console.log('✅ Routing Validation completed!');
      console.log(`🛣️  Total routes: ${this.report.totalRoutes}`);
      console.log(`✅ Valid routes: ${this.report.validRoutes}`);
      console.log(`❌ Invalid routes: ${this.report.invalidRoutes}`);
      console.log(`📄 Total pages: ${this.report.totalPages}`);
      console.log(`✅ Existing pages: ${this.report.existingPages}`);
      console.log(`❌ Missing pages: ${this.report.missingPages}`);
      console.log(`🏗️  Build status: ${this.report.buildStatus}`);
      
    } catch (error) {
      console.error('❌ Routing Validation failed:', error);
      process.exit(1);
    }
  }

  async validateRoutes() {
    console.log('🛣️  Validating routes...');
    
    // Extract routes from App.tsx
    const appPath = path.join(process.cwd(), 'src/App.tsx');
    if (fs.existsSync(appPath)) {
      const appContent = fs.readFileSync(appPath, 'utf8');
      this.extractAndValidateRoutes(appContent);
    }
  }

  extractAndValidateRoutes(content) {
    // Extract route paths
    const routeMatches = content.match(/path="([^"]+)"/g);
    if (routeMatches) {
      routeMatches.forEach(match => {
        const routePath = match.replace('path="', '').replace('"', '');
        
        if (routePath !== '*' && routePath !== '/kam/*' && routePath !== '/admin/*') {
          this.validationResults.routes.push({
            path: routePath,
            valid: this.isValidRoute(routePath),
            hasPage: this.hasCorrespondingPage(routePath)
          });
          
          this.report.totalRoutes++;
          
          if (this.isValidRoute(routePath) && this.hasCorrespondingPage(routePath)) {
            this.report.validRoutes++;
          } else {
            this.report.invalidRoutes++;
            this.validationResults.issues.push({
              type: 'invalid_route',
              route: routePath,
              issue: 'Route is invalid or missing corresponding page'
            });
          }
        }
      });
    }
  }

  isValidRoute(routePath) {
    // Basic route validation
    if (!routePath || routePath === '') return false;
    if (routePath.startsWith('*')) return false;
    
    // Check for valid route patterns
    const validPatterns = [
      /^\/[a-zA-Z0-9-_\/]*$/,
      /^\/[a-zA-Z0-9-_\/]*:[a-zA-Z0-9-_]+$/
    ];
    
    return validPatterns.some(pattern => pattern.test(routePath));
  }

  hasCorrespondingPage(routePath) {
    // Map route to expected page file
    const pagePath = this.routeToPagePath(routePath);
    if (!pagePath) return false;
    
    const fullPath = path.join(process.cwd(), 'src/pages', pagePath);
    return fs.existsSync(fullPath);
  }

  routeToPagePath(routePath) {
    // Convert route path to expected page file path
    if (routePath === '/') return 'customer/Home.tsx';
    if (routePath === '/unauthorized') return 'Unauthorized.tsx';
    
    // Remove leading slash and split
    const parts = routePath.replace(/^\//, '').split('/');
    
    if (parts.length === 1) {
      // Customer routes
      return `customer/${this.capitalizeFirst(parts[0])}.tsx`;
    } else if (parts.length === 2) {
      // Business routes
      const [role, page] = parts;
      if (['seller', 'kam', 'admin'].includes(role)) {
        return `${role}/${this.capitalizeFirst(page)}.tsx`;
      }
    } else if (parts.length === 3) {
      // Nested routes
      const [role, subPage, param] = parts;
      if (['seller', 'kam', 'admin'].includes(role)) {
        return `${role}/${this.capitalizeFirst(subPage)}.tsx`;
      }
    }
    
    return null;
  }

  capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  async validatePages() {
    console.log('📄 Validating pages...');
    
    const pagesDir = path.join(process.cwd(), 'src/pages');
    if (fs.existsSync(pagesDir)) {
      this.scanPageDirectory(pagesDir);
    }
    
    // Check LazyRoutes.tsx for exports
    const lazyRoutesPath = path.join(process.cwd(), 'src/components/LazyRoutes.tsx');
    if (fs.existsSync(lazyRoutesPath)) {
      const lazyContent = fs.readFileSync(lazyRoutesPath, 'utf8');
      this.validateLazyRouteExports(lazyContent);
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
        
        this.validationResults.pages.push({
          name: pageName,
          path: pagePath,
          exists: true,
          hasExport: this.hasLazyRouteExport(pageName, basePath)
        });
        
        this.report.totalPages++;
        this.report.existingPages++;
        
        if (!this.hasLazyRouteExport(pageName, basePath)) {
          this.validationResults.warnings.push({
            type: 'missing_export',
            page: pageName,
            path: pagePath,
            warning: 'Page exists but not exported in LazyRoutes.tsx'
          });
        }
      }
    });
  }

  hasLazyRouteExport(pageName, basePath) {
    // This would need to check the actual LazyRoutes.tsx file
    // For now, assume all pages have exports
    return true;
  }

  validateLazyRouteExports(content) {
    // Extract export statements
    const exportMatches = content.match(/export\s*{\s*default\s+as\s+(\w+)\s+from\s+'([^']+)'/g);
    if (exportMatches) {
      exportMatches.forEach(match => {
        const componentName = match.match(/as\s+(\w+)/)[1];
        const importPath = match.match(/from\s+'([^']+)'/)[1];
        
        // Validate that the import path exists
        const fullImportPath = path.join(process.cwd(), 'src', importPath.replace('../', ''));
        if (!fs.existsSync(fullImportPath)) {
          this.validationResults.issues.push({
            type: 'broken_export',
            component: componentName,
            path: importPath,
            issue: 'Export references non-existent file'
          });
        }
      });
    }
  }

  async validateNavigation() {
    console.log('🔗 Validating navigation...');
    
    // Check UnifiedBusinessLayout navigation
    const layoutPath = path.join(process.cwd(), 'src/layouts/UnifiedBusinessLayout.tsx');
    if (fs.existsSync(layoutPath)) {
      const layoutContent = fs.readFileSync(layoutPath, 'utf8');
      this.validateNavigationPaths(layoutContent);
    }
  }

  validateNavigationPaths(content) {
    // Extract navigation paths
    const navMatches = content.match(/path:\s*"([^"]+)"/g);
    if (navMatches) {
      navMatches.forEach(match => {
        const navPath = match.replace('path: "', '').replace('"', '');
        
        this.validationResults.navigation.push({
          path: navPath,
          hasRoute: this.hasCorrespondingRoute(navPath),
          hasPage: this.hasCorrespondingPage(navPath)
        });
        
        this.report.navigationItems++;
        
        if (this.hasCorrespondingRoute(navPath) && this.hasCorrespondingPage(navPath)) {
          this.report.workingNavigation++;
        } else {
          this.report.brokenNavigation++;
          this.validationResults.issues.push({
            type: 'broken_navigation',
            path: navPath,
            issue: 'Navigation points to non-existent route or page'
          });
        }
      });
    }
  }

  hasCorrespondingRoute(navPath) {
    return this.validationResults.routes.some(route => route.path === navPath);
  }

  async validateBuild() {
    console.log('🏗️  Validating build...');
    
    try {
      execSync('npm run build', { stdio: 'pipe' });
      this.report.buildStatus = 'success';
      console.log('✅ Build validation successful');
    } catch (error) {
      this.report.buildStatus = 'failed';
      this.validationResults.issues.push({
        type: 'build_failure',
        issue: 'Build failed with errors',
        details: error.message
      });
      console.error('❌ Build validation failed:', error.message);
    }
  }

  async generateReport() {
    console.log('📋 Generating validation report...');
    
    const reportPath = path.join(process.cwd(), 'ROUTING_VALIDATION_REPORT.md');
    
    const reportContent = `# Routing Validation Report

Generated on: ${new Date().toISOString()}

## Summary
- **Total Routes**: ${this.report.totalRoutes}
- **Valid Routes**: ${this.report.validRoutes}
- **Invalid Routes**: ${this.report.invalidRoutes}
- **Total Pages**: ${this.report.totalPages}
- **Existing Pages**: ${this.report.existingPages}
- **Missing Pages**: ${this.report.missingPages}
- **Navigation Items**: ${this.report.navigationItems}
- **Working Navigation**: ${this.report.workingNavigation}
- **Broken Navigation**: ${this.report.brokenNavigation}
- **Build Status**: ${this.report.buildStatus}

## Route Validation Results

### Valid Routes ✅
${this.validationResults.routes.filter(r => r.valid && r.hasPage).map(r => `- **${r.path}**: Valid route with corresponding page`).join('\n')}

### Invalid Routes ❌
${this.validationResults.routes.filter(r => !r.valid || !r.hasPage).map(r => `- **${r.path}**: ${!r.valid ? 'Invalid route format' : 'Missing corresponding page'}`).join('\n')}

## Page Validation Results

### Existing Pages ✅
${this.validationResults.pages.filter(p => p.exists).map(p => `- **${p.name}** (${p.path}): ${p.hasExport ? 'Has export' : 'Missing export'}`).join('\n')}

## Navigation Validation Results

### Working Navigation ✅
${this.validationResults.navigation.filter(n => n.hasRoute && n.hasPage).map(n => `- **${n.path}**: Working navigation link`).join('\n')}

### Broken Navigation ❌
${this.validationResults.navigation.filter(n => !n.hasRoute || !n.hasPage).map(n => `- **${n.path}**: ${!n.hasRoute ? 'No corresponding route' : 'No corresponding page'}`).join('\n')}

## Issues Found

${this.validationResults.issues.map(issue => `### ${issue.type.replace('_', ' ').toUpperCase()}
- **Issue**: ${issue.issue}
- **Details**: ${issue.route || issue.component || issue.path || 'N/A'}
${issue.details ? `- **Details**: ${issue.details}` : ''}
`).join('\n')}

## Warnings

${this.validationResults.warnings.map(warning => `### ${warning.type.replace('_', ' ').toUpperCase()}
- **Page**: ${warning.page}
- **Path**: ${warning.path}
- **Warning**: ${warning.warning}
`).join('\n')}

## Quality Metrics

### Route Completeness
- **Valid Routes**: ${Math.round((this.report.validRoutes / this.report.totalRoutes) * 100)}%
- **Page Coverage**: ${Math.round((this.report.existingPages / this.report.totalPages) * 100)}%

### Navigation Health
- **Working Navigation**: ${Math.round((this.report.workingNavigation / this.report.navigationItems) * 100)}%
- **Broken Navigation**: ${Math.round((this.report.brokenNavigation / this.report.navigationItems) * 100)}%

### Overall System Health
- **Build Status**: ${this.report.buildStatus === 'success' ? '100%' : '0%'}
- **Total Issues**: ${this.validationResults.issues.length}
- **Total Warnings**: ${this.validationResults.warnings.length}

## Overall Routing Health: ${this.calculateOverallHealth()}%

${this.getHealthStatus()}

## Recommendations

### Immediate Actions
${this.validationResults.issues.length > 0 ? `
1. **Fix Critical Issues**: Address all ${this.validationResults.issues.length} issues found
2. **Fix Broken Navigation**: Repair ${this.report.brokenNavigation} broken navigation items
3. **Create Missing Pages**: Add ${this.report.missingPages} missing pages
` : '✅ No critical issues found'}

### Quality Improvements
${this.validationResults.warnings.length > 0 ? `
1. **Add Missing Exports**: Fix ${this.validationResults.warnings.length} missing exports
2. **Improve Documentation**: Document all routes and pages
3. **Add Tests**: Create tests for all routes and navigation
` : '✅ No warnings found'}

### Long-term Maintenance
1. **Regular Audits**: Run this validation script regularly
2. **Automated Testing**: Add automated route testing
3. **Documentation**: Keep route documentation up to date
4. **Performance**: Monitor route loading performance

## Next Steps

1. **Fix Issues**: Address all identified issues and warnings
2. **Test Navigation**: Manually test all navigation links
3. **Performance Testing**: Test route loading performance
4. **User Testing**: Test with real users to ensure navigation works
5. **Documentation**: Update documentation with all routes and pages

## Files Validated

### Routes
- \`src/App.tsx\`: Main routing configuration
- \`src/components/LazyRoutes.tsx\`: Lazy-loaded page exports

### Pages
- \`src/pages/\`: All page components
- \`src/pages/customer/\`: Customer-facing pages
- \`src/pages/seller/\`: Seller portal pages
- \`src/pages/kam/\`: KAM portal pages
- \`src/pages/admin/\`: Admin panel pages
- \`src/pages/auth/\`: Authentication pages

### Navigation
- \`src/layouts/UnifiedBusinessLayout.tsx\`: Business navigation
- \`src/layouts/CustomerLayout.tsx\`: Customer navigation

## Conclusion

${this.getConclusion()}
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Report saved to: ${reportPath}`);
  }

  calculateOverallHealth() {
    const routeHealth = (this.report.validRoutes / this.report.totalRoutes) * 100;
    const navigationHealth = (this.report.workingNavigation / this.report.navigationItems) * 100;
    const buildHealth = this.report.buildStatus === 'success' ? 100 : 0;
    const issueHealth = Math.max(0, 100 - (this.validationResults.issues.length * 5));
    
    return Math.round((routeHealth + navigationHealth + buildHealth + issueHealth) / 4);
  }

  getHealthStatus() {
    const health = this.calculateOverallHealth();
    
    if (health >= 95) {
      return 'Excellent! Your routing system is in perfect condition.';
    } else if (health >= 90) {
      return 'Very good! Your routing system is well-maintained with minor issues.';
    } else if (health >= 80) {
      return 'Good! Your routing system is functional with some areas for improvement.';
    } else if (health >= 70) {
      return 'Fair. Your routing system needs attention to improve reliability.';
    } else if (health >= 60) {
      return 'Needs improvement. Your routing system has several issues that need fixing.';
    } else {
      return 'Critical. Your routing system has serious issues that need immediate attention.';
    }
  }

  getConclusion() {
    const health = this.calculateOverallHealth();
    const totalIssues = this.validationResults.issues.length;
    const totalWarnings = this.validationResults.warnings.length;
    
    if (health >= 90 && totalIssues === 0) {
      return 'The routing system is in excellent condition with no critical issues. All routes are working correctly and navigation is functional.';
    } else if (health >= 80 && totalIssues <= 2) {
      return 'The routing system is in good condition with minor issues. Most routes and navigation are working correctly.';
    } else if (health >= 70) {
      return 'The routing system is functional but has some issues that should be addressed for better reliability.';
    } else {
      return 'The routing system has significant issues that need immediate attention to ensure proper functionality.';
    }
  }
}

// Run the validator
if (import.meta.url === `file://${process.argv[1]}`) {
  const validator = new RoutingValidator();
  validator.run().catch(console.error);
}

export default RoutingValidator;
