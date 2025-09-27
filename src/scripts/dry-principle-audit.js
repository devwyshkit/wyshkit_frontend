#!/usr/bin/env node

/**
 * DRY Principle Audit & Preview Functionality Check
 * 
 * This script addresses:
 * 1. DRY principle violations (duplicate headings, content)
 * 2. Preview functionality across all platforms
 * 3. Comprehensive platform audit using world-class framework
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '../../');

class DRYPrincipleAudit {
  constructor() {
    this.duplicateContent = [];
    this.previewIssues = [];
    this.auditResults = {
      informationArchitecture: {},
      designLanguageSystem: {},
      technicalInfrastructure: {},
      codeQuality: {},
      userExperience: {},
      roleBasedAccess: {},
      contentData: {},
      performance: {},
      testingEnvironment: {},
      additionalConsiderations: {}
    };
    this.recommendations = [];
  }

  async run() {
    console.log('🔍 Starting DRY Principle Audit & Preview Check...');
    
    try {
      await this.auditDRYViolations();
      await this.checkPreviewFunctionality();
      await this.comprehensivePlatformAudit();
      await this.generateConsolidatedReport();
      
      console.log('✅ DRY Principle Audit & Preview Check completed!');
      console.log(`📊 Duplicate Content Found: ${this.duplicateContent.length}`);
      console.log(`🔍 Preview Issues Found: ${this.previewIssues.length}`);
      
    } catch (error) {
      console.error('❌ DRY Principle Audit failed:', error);
      process.exit(1);
    }
  }

  async auditDRYViolations() {
    console.log('🔍 Auditing DRY principle violations...');
    
    // Check for duplicate headings across business platforms
    const businessPages = [
      'src/pages/kam/Vendors.tsx',
      'src/pages/kam/DashboardEnhanced.tsx',
      'src/pages/kam/Dashboard.tsx',
      'src/pages/admin/VendorManagement.tsx',
      'src/pages/admin/Dashboard.tsx',
      'src/pages/admin/Analytics.tsx',
      'src/pages/seller/DashboardEnhanced.tsx',
      'src/pages/seller/Analytics.tsx'
    ];

    const headingPatterns = [
      /<h[1-6][^>]*>([^<]+)<\/h[1-6]>/gi,
      /<CardTitle[^>]*>([^<]+)<\/CardTitle>/gi,
      /<CardHeader[^>]*>([^<]+)<\/CardHeader>/gi
    ];

    const contentMap = new Map();

    for (const pagePath of businessPages) {
      const fullPath = path.join(projectRoot, pagePath);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        headingPatterns.forEach(pattern => {
          let match;
          while ((match = pattern.exec(content)) !== null) {
            const headingText = match[1].trim().toLowerCase();
            if (headingText.length > 3) { // Ignore very short headings
              if (!contentMap.has(headingText)) {
                contentMap.set(headingText, []);
              }
              contentMap.get(headingText).push({
                file: pagePath,
                line: content.substring(0, match.index).split('\n').length,
                text: match[1].trim()
              });
            }
          }
        });
      }
    }

    // Find duplicates
    contentMap.forEach((locations, headingText) => {
      if (locations.length > 1) {
        this.duplicateContent.push({
          text: headingText,
          locations: locations,
          severity: locations.length > 3 ? 'high' : 'medium'
        });
      }
    });

    // Check for duplicate component patterns
    await this.checkDuplicateComponents();
    await this.checkDuplicateDataStructures();
  }

  async checkDuplicateComponents() {
    console.log('🔍 Checking for duplicate component patterns...');
    
    const componentFiles = [
      'src/components/ui/unified-business-system.tsx',
      'src/components/shared/UnifiedDashboard.tsx'
    ];

    for (const filePath of componentFiles) {
      const fullPath = path.join(projectRoot, filePath);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        // Look for repeated patterns
        const patterns = [
          /const.*=.*\(\)\s*=>\s*\{[\s\S]*?\}/g,
          /export const.*=.*\(\)\s*=>\s*\{[\s\S]*?\}/g
        ];

        patterns.forEach(pattern => {
          const matches = content.match(pattern);
          if (matches && matches.length > 1) {
            // Check for similar structures
            const similarComponents = this.findSimilarComponents(matches);
            if (similarComponents.length > 0) {
              this.duplicateContent.push({
                type: 'component_pattern',
                file: filePath,
                similarComponents: similarComponents,
                severity: 'medium'
              });
            }
          }
        });
      }
    }
  }

  async checkDuplicateDataStructures() {
    console.log('🔍 Checking for duplicate data structures...');
    
    const dataPatterns = [
      /const.*=.*\[[\s\S]*?\];/g,
      /const.*=.*\{[\s\S]*?\};/g
    ];

    const businessPages = [
      'src/pages/kam/Vendors.tsx',
      'src/pages/admin/VendorManagement.tsx',
      'src/pages/customer/Vendors.tsx'
    ];

    for (const pagePath of businessPages) {
      const fullPath = path.join(projectRoot, pagePath);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        dataPatterns.forEach(pattern => {
          const matches = content.match(pattern);
          if (matches && matches.length > 1) {
            // Check for vendor data structures
            const vendorDataMatches = matches.filter(match => 
              match.includes('vendor') || match.includes('Vendor') || match.includes('title')
            );
            
            if (vendorDataMatches.length > 1) {
              this.duplicateContent.push({
                type: 'data_structure',
                file: pagePath,
                duplicateStructures: vendorDataMatches,
                severity: 'high'
              });
            }
          }
        });
      }
    }
  }

  async checkPreviewFunctionality() {
    console.log('🔍 Checking preview functionality...');
    
    // Check for preview-related components and functionality
    const previewComponents = [
      'src/components/ui/preview.tsx',
      'src/components/seller/PreviewUploader.tsx',
      'src/components/customer/ProductPreview.tsx'
    ];

    for (const componentPath of previewComponents) {
      const fullPath = path.join(projectRoot, componentPath);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        // Check for common preview issues
        if (content.includes('onPreview') && !content.includes('handlePreview')) {
          this.previewIssues.push({
            file: componentPath,
            issue: 'Missing preview handler',
            severity: 'high'
          });
        }
        
        if (content.includes('preview') && !content.includes('loading')) {
          this.previewIssues.push({
            file: componentPath,
            issue: 'Missing loading state for preview',
            severity: 'medium'
          });
        }
      } else {
        this.previewIssues.push({
          file: componentPath,
          issue: 'Preview component not found',
          severity: 'critical'
        });
      }
    }

    // Check for preview functionality in pages
    await this.checkPreviewInPages();
  }

  async checkPreviewInPages() {
    const pagesWithPreview = [
      'src/pages/seller/Products.tsx',
      'src/pages/seller/Onboarding.tsx',
      'src/pages/customer/ProductDetail.tsx'
    ];

    for (const pagePath of pagesWithPreview) {
      const fullPath = path.join(projectRoot, pagePath);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        if (content.includes('preview') || content.includes('Preview')) {
          // Check if preview functionality is properly implemented
          if (!content.includes('useState') && content.includes('preview')) {
            this.previewIssues.push({
              file: pagePath,
              issue: 'Preview functionality missing state management',
              severity: 'medium'
            });
          }
        }
      }
    }
  }

  async comprehensivePlatformAudit() {
    console.log('🔍 Running comprehensive platform audit...');
    
    // 1. Information Architecture & Navigation Audit
    await this.auditInformationArchitecture();
    
    // 2. Design Language System (DLS) Audit
    await this.auditDesignLanguageSystem();
    
    // 3. Technical Infrastructure Audit
    await this.auditTechnicalInfrastructure();
    
    // 4. Code Quality & Architecture Audit
    await this.auditCodeQuality();
    
    // 5. User Experience & Flow Audit
    await this.auditUserExperience();
    
    // 6. Role-Based Access Control (RBAC) Audit
    await this.auditRoleBasedAccess();
    
    // 7. Content & Data Audit
    await this.auditContentData();
    
    // 8. Performance & Optimization Audit
    await this.auditPerformance();
    
    // 9. Preview & Testing Environment Audit
    await this.auditTestingEnvironment();
    
    // 10. Additional Considerations
    await this.auditAdditionalConsiderations();
  }

  async auditInformationArchitecture() {
    console.log('  📐 Auditing Information Architecture & Navigation...');
    
    const routes = await this.extractRoutes();
    const navigationIssues = [];
    
    // Check for broken routes
    for (const route of routes) {
      const pagePath = this.routeToPagePath(route);
      if (!fs.existsSync(path.join(projectRoot, pagePath))) {
        navigationIssues.push({
          route: route,
          issue: 'Page not found',
          severity: 'critical'
        });
      }
    }
    
    this.auditResults.informationArchitecture = {
      totalRoutes: routes.length,
      brokenRoutes: navigationIssues.length,
      issues: navigationIssues
    };
  }

  async auditDesignLanguageSystem() {
    console.log('  🎨 Auditing Design Language System...');
    
    const dlsIssues = [];
    
    // Check for hardcoded colors
    const colorPattern = /(bg|text|border)-(red|blue|green|yellow|purple|pink|indigo|gray)-\d+/g;
    const businessFiles = await this.getBusinessFiles();
    
    for (const file of businessFiles) {
      const content = fs.readFileSync(path.join(projectRoot, file), 'utf8');
      const matches = content.match(colorPattern);
      if (matches && matches.length > 0) {
        dlsIssues.push({
          file: file,
          issue: 'Hardcoded colors found',
          colors: matches,
          severity: 'medium'
        });
      }
    }
    
    this.auditResults.designLanguageSystem = {
      hardcodedColors: dlsIssues.length,
      issues: dlsIssues
    };
  }

  async auditTechnicalInfrastructure() {
    console.log('  🏗️ Auditing Technical Infrastructure...');
    
    const infrastructureIssues = [];
    
    // Check for missing imports
    const businessFiles = await this.getBusinessFiles();
    
    for (const file of businessFiles) {
      const content = fs.readFileSync(path.join(projectRoot, file), 'utf8');
      
      // Check for undefined imports
      if (content.includes('import') && content.includes('undefined')) {
        infrastructureIssues.push({
          file: file,
          issue: 'Undefined import detected',
          severity: 'high'
        });
      }
      
      // Check for missing error boundaries
      if (content.includes('useState') && !content.includes('try') && !content.includes('catch')) {
        infrastructureIssues.push({
          file: file,
          issue: 'Missing error handling',
          severity: 'medium'
        });
      }
    }
    
    this.auditResults.technicalInfrastructure = {
      missingImports: infrastructureIssues.filter(i => i.issue.includes('import')).length,
      missingErrorHandling: infrastructureIssues.filter(i => i.issue.includes('error')).length,
      issues: infrastructureIssues
    };
  }

  async auditCodeQuality() {
    console.log('  🔧 Auditing Code Quality & Architecture...');
    
    const codeQualityIssues = [];
    
    // Check for unused imports
    const businessFiles = await this.getBusinessFiles();
    
    for (const file of businessFiles) {
      const content = fs.readFileSync(path.join(projectRoot, file), 'utf8');
      
      // Check for duplicate imports
      const importLines = content.match(/^import.*$/gm) || [];
      const importSet = new Set(importLines);
      if (importLines.length !== importSet.size) {
        codeQualityIssues.push({
          file: file,
          issue: 'Duplicate imports found',
          severity: 'low'
        });
      }
      
      // Check for long functions
      const functions = content.match(/const.*=.*\([^)]*\)\s*=>\s*\{[\s\S]*?\}/g) || [];
      functions.forEach(func => {
        const lines = func.split('\n').length;
        if (lines > 50) {
          codeQualityIssues.push({
            file: file,
            issue: 'Long function detected',
            lines: lines,
            severity: 'medium'
          });
        }
      });
    }
    
    this.auditResults.codeQuality = {
      duplicateImports: codeQualityIssues.filter(i => i.issue.includes('import')).length,
      longFunctions: codeQualityIssues.filter(i => i.issue.includes('function')).length,
      issues: codeQualityIssues
    };
  }

  async auditUserExperience() {
    console.log('  👥 Auditing User Experience & Flow...');
    
    const uxIssues = [];
    
    // Check for missing loading states
    const businessFiles = await this.getBusinessFiles();
    
    for (const file of businessFiles) {
      const content = fs.readFileSync(path.join(projectRoot, file), 'utf8');
      
      if (content.includes('useState') && content.includes('loading') && !content.includes('Loading')) {
        uxIssues.push({
          file: file,
          issue: 'Inconsistent loading state naming',
          severity: 'low'
        });
      }
      
      if (content.includes('onClick') && !content.includes('disabled')) {
        uxIssues.push({
          file: file,
          issue: 'Missing disabled state for buttons',
          severity: 'medium'
        });
      }
    }
    
    this.auditResults.userExperience = {
      loadingStateIssues: uxIssues.filter(i => i.issue.includes('loading')).length,
      buttonStateIssues: uxIssues.filter(i => i.issue.includes('button')).length,
      issues: uxIssues
    };
  }

  async auditRoleBasedAccess() {
    console.log('  🔐 Auditing Role-Based Access Control...');
    
    const rbacIssues = [];
    
    // Check for role-based routing
    const authFiles = [
      'src/App.tsx',
      'src/components/LazyRoutes.tsx'
    ];
    
    for (const file of authFiles) {
      const fullPath = path.join(projectRoot, file);
      if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        if (content.includes('Route') && !content.includes('ProtectedRoute')) {
          rbacIssues.push({
            file: file,
            issue: 'Missing route protection',
            severity: 'high'
          });
        }
      }
    }
    
    this.auditResults.roleBasedAccess = {
      unprotectedRoutes: rbacIssues.length,
      issues: rbacIssues
    };
  }

  async auditContentData() {
    console.log('  📝 Auditing Content & Data...');
    
    const contentIssues = [];
    
    // Check for hardcoded text
    const businessFiles = await this.getBusinessFiles();
    
    for (const file of businessFiles) {
      const content = fs.readFileSync(path.join(projectRoot, file), 'utf8');
      
      // Check for hardcoded strings that should be externalized
      const hardcodedPattern = /"[A-Z][^"]{10,}"/g;
      const matches = content.match(hardcodedPattern);
      if (matches && matches.length > 5) {
        contentIssues.push({
          file: file,
          issue: 'Too many hardcoded strings',
          count: matches.length,
          severity: 'medium'
        });
      }
    }
    
    this.auditResults.contentData = {
      hardcodedStrings: contentIssues.length,
      issues: contentIssues
    };
  }

  async auditPerformance() {
    console.log('  ⚡ Auditing Performance & Optimization...');
    
    const performanceIssues = [];
    
    // Check for performance anti-patterns
    const businessFiles = await this.getBusinessFiles();
    
    for (const file of businessFiles) {
      const content = fs.readFileSync(path.join(projectRoot, file), 'utf8');
      
      // Check for missing React.memo
      if (content.includes('export const') && content.includes('React.FC') && !content.includes('React.memo')) {
        performanceIssues.push({
          file: file,
          issue: 'Component not memoized',
          severity: 'low'
        });
      }
      
      // Check for inline functions in JSX
      if (content.includes('onClick={() =>') || content.includes('onChange={() =>')) {
        performanceIssues.push({
          file: file,
          issue: 'Inline functions in JSX',
          severity: 'medium'
        });
      }
    }
    
    this.auditResults.performance = {
      unmemoizedComponents: performanceIssues.filter(i => i.issue.includes('memoized')).length,
      inlineFunctions: performanceIssues.filter(i => i.issue.includes('inline')).length,
      issues: performanceIssues
    };
  }

  async auditTestingEnvironment() {
    console.log('  🧪 Auditing Preview & Testing Environment...');
    
    const testingIssues = [];
    
    // Check for test files
    const testFiles = await this.getTestFiles();
    
    if (testFiles.length === 0) {
      testingIssues.push({
        file: 'test files',
        issue: 'No test files found',
        severity: 'high'
      });
    }
    
    this.auditResults.testingEnvironment = {
      testFiles: testFiles.length,
      issues: testingIssues
    };
  }

  async auditAdditionalConsiderations() {
    console.log('  📊 Auditing Additional Considerations...');
    
    const additionalIssues = [];
    
    // Check for analytics
    const analyticsFiles = await this.getAnalyticsFiles();
    
    if (analyticsFiles.length === 0) {
      additionalIssues.push({
        file: 'analytics',
        issue: 'No analytics implementation found',
        severity: 'medium'
      });
    }
    
    this.auditResults.additionalConsiderations = {
      analyticsFiles: analyticsFiles.length,
      issues: additionalIssues
    };
  }

  // Helper methods
  async getBusinessFiles() {
    const businessDirs = [
      'src/pages/kam',
      'src/pages/admin',
      'src/pages/seller',
      'src/components/ui',
      'src/components/shared'
    ];
    
    const files = [];
    
    for (const dir of businessDirs) {
      const fullDir = path.join(projectRoot, dir);
      if (fs.existsSync(fullDir)) {
        const dirFiles = fs.readdirSync(fullDir)
          .filter(file => file.endsWith('.tsx') || file.endsWith('.ts'))
          .map(file => path.join(dir, file));
        files.push(...dirFiles);
      }
    }
    
    return files;
  }

  async getTestFiles() {
    const testDirs = ['src/__tests__', 'tests', 'test'];
    const files = [];
    
    for (const dir of testDirs) {
      const fullDir = path.join(projectRoot, dir);
      if (fs.existsSync(fullDir)) {
        const dirFiles = fs.readdirSync(fullDir)
          .filter(file => file.endsWith('.test.ts') || file.endsWith('.test.tsx'))
          .map(file => path.join(dir, file));
        files.push(...dirFiles);
      }
    }
    
    return files;
  }

  async getAnalyticsFiles() {
    const analyticsFiles = [];
    const businessFiles = await this.getBusinessFiles();
    
    for (const file of businessFiles) {
      const fullPath = path.join(projectRoot, file);
      const content = fs.readFileSync(fullPath, 'utf8');
      
      if (content.includes('analytics') || content.includes('track') || content.includes('gtag')) {
        analyticsFiles.push(file);
      }
    }
    
    return analyticsFiles;
  }

  async extractRoutes() {
    const appPath = path.join(projectRoot, 'src/App.tsx');
    if (fs.existsSync(appPath)) {
      const content = fs.readFileSync(appPath, 'utf8');
      const routeMatches = content.match(/path="[^"]+"/g) || [];
      return routeMatches.map(route => route.replace('path="', '').replace('"', ''));
    }
    return [];
  }

  routeToPagePath(route) {
    if (route === '/') return 'src/pages/customer/Home.tsx';
    if (route === '/unauthorized') return 'src/pages/Unauthorized.tsx';
    
    const parts = route.replace(/^\//, '').split('/');
    if (parts.length === 1) {
      return `src/pages/customer/${parts[0].charAt(0).toUpperCase() + parts[0].slice(1)}.tsx`;
    } else if (parts.length === 2) {
      return `src/pages/${parts[0]}/${parts[1].charAt(0).toUpperCase() + parts[1].slice(1)}.tsx`;
    }
    return '';
  }

  findSimilarComponents(components) {
    // Simple similarity check based on structure
    const similar = [];
    for (let i = 0; i < components.length; i++) {
      for (let j = i + 1; j < components.length; j++) {
        if (this.calculateSimilarity(components[i], components[j]) > 0.7) {
          similar.push([components[i], components[j]]);
        }
      }
    }
    return similar;
  }

  calculateSimilarity(str1, str2) {
    const longer = str1.length > str2.length ? str1 : str2;
    const shorter = str1.length > str2.length ? str2 : str1;
    
    if (longer.length === 0) return 1.0;
    
    const editDistance = this.levenshteinDistance(longer, shorter);
    return (longer.length - editDistance) / longer.length;
  }

  levenshteinDistance(str1, str2) {
    const matrix = [];
    
    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }
    
    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }
    
    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    
    return matrix[str2.length][str1.length];
  }

  async generateConsolidatedReport() {
    console.log('📋 Generating consolidated report...');
    
    const reportPath = path.join(projectRoot, 'DRY_PRINCIPLE_AUDIT_REPORT.md');
    
    const reportContent = `# DRY Principle Audit & Preview Functionality Report

Generated on: ${new Date().toISOString()}

## Executive Summary
- **Duplicate Content Found**: ${this.duplicateContent.length}
- **Preview Issues Found**: ${this.previewIssues.length}
- **Total Audit Categories**: 10
- **Overall Platform Health**: ${this.calculateOverallHealth()}

## DRY Principle Violations

### Duplicate Headings & Content
${this.duplicateContent.map(dup => `
#### ${dup.text || dup.type}
- **Severity**: ${dup.severity}
- **Locations**: ${dup.locations ? dup.locations.length : 'Multiple'}
- **Files**: ${dup.locations ? dup.locations.map(l => l.file).join(', ') : dup.file}
`).join('')}

### Duplicate Component Patterns
${this.duplicateContent.filter(dup => dup.type === 'component_pattern').map(dup => `
#### ${dup.file}
- **Similar Components**: ${dup.similarComponents.length}
- **Severity**: ${dup.severity}
`).join('')}

### Duplicate Data Structures
${this.duplicateContent.filter(dup => dup.type === 'data_structure').map(dup => `
#### ${dup.file}
- **Duplicate Structures**: ${dup.duplicateStructures.length}
- **Severity**: ${dup.severity}
`).join('')}

## Preview Functionality Issues

${this.previewIssues.map(issue => `
### ${issue.file}
- **Issue**: ${issue.issue}
- **Severity**: ${issue.severity}
`).join('')}

## Comprehensive Platform Audit Results

### 1. Information Architecture & Navigation
- **Total Routes**: ${this.auditResults.informationArchitecture.totalRoutes || 0}
- **Broken Routes**: ${this.auditResults.informationArchitecture.brokenRoutes || 0}
- **Issues**: ${this.auditResults.informationArchitecture.issues?.length || 0}

### 2. Design Language System (DLS)
- **Hardcoded Colors**: ${this.auditResults.designLanguageSystem.hardcodedColors || 0}
- **Issues**: ${this.auditResults.designLanguageSystem.issues?.length || 0}

### 3. Technical Infrastructure
- **Missing Imports**: ${this.auditResults.technicalInfrastructure.missingImports || 0}
- **Missing Error Handling**: ${this.auditResults.technicalInfrastructure.missingErrorHandling || 0}
- **Issues**: ${this.auditResults.technicalInfrastructure.issues?.length || 0}

### 4. Code Quality & Architecture
- **Duplicate Imports**: ${this.auditResults.codeQuality.duplicateImports || 0}
- **Long Functions**: ${this.auditResults.codeQuality.longFunctions || 0}
- **Issues**: ${this.auditResults.codeQuality.issues?.length || 0}

### 5. User Experience & Flow
- **Loading State Issues**: ${this.auditResults.userExperience.loadingStateIssues || 0}
- **Button State Issues**: ${this.auditResults.userExperience.buttonStateIssues || 0}
- **Issues**: ${this.auditResults.userExperience.issues?.length || 0}

### 6. Role-Based Access Control (RBAC)
- **Unprotected Routes**: ${this.auditResults.roleBasedAccess.unprotectedRoutes || 0}
- **Issues**: ${this.auditResults.roleBasedAccess.issues?.length || 0}

### 7. Content & Data
- **Hardcoded Strings**: ${this.auditResults.contentData.hardcodedStrings || 0}
- **Issues**: ${this.auditResults.contentData.issues?.length || 0}

### 8. Performance & Optimization
- **Unmemoized Components**: ${this.auditResults.performance.unmemoizedComponents || 0}
- **Inline Functions**: ${this.auditResults.performance.inlineFunctions || 0}
- **Issues**: ${this.auditResults.performance.issues?.length || 0}

### 9. Preview & Testing Environment
- **Test Files**: ${this.auditResults.testingEnvironment.testFiles || 0}
- **Issues**: ${this.auditResults.testingEnvironment.issues?.length || 0}

### 10. Additional Considerations
- **Analytics Files**: ${this.auditResults.additionalConsiderations.analyticsFiles || 0}
- **Issues**: ${this.auditResults.additionalConsiderations.issues?.length || 0}

## Recommendations

### Immediate Actions (High Priority)
1. **Fix DRY Violations**: Consolidate duplicate headings and content
2. **Fix Preview Issues**: Implement missing preview functionality
3. **Fix Broken Routes**: Ensure all routes have corresponding pages
4. **Add Error Handling**: Implement proper error boundaries

### Short-term Improvements (Medium Priority)
1. **Externalize Hardcoded Content**: Move strings to translation files
2. **Optimize Performance**: Add React.memo and fix inline functions
3. **Improve Testing**: Add comprehensive test coverage
4. **Enhance Analytics**: Implement proper tracking

### Long-term Enhancements (Low Priority)
1. **Architecture Refactoring**: Consolidate duplicate components
2. **Performance Optimization**: Implement code splitting
3. **Accessibility Improvements**: Add comprehensive a11y support
4. **Documentation**: Create comprehensive component documentation

## Implementation Roadmap

### Phase 1: Critical Fixes (Week 1)
- Fix all DRY principle violations
- Resolve preview functionality issues
- Fix broken routes and navigation

### Phase 2: Quality Improvements (Week 2)
- Add error handling and loading states
- Optimize performance and remove inline functions
- Implement proper testing framework

### Phase 3: Enhancement (Week 3+)
- Externalize hardcoded content
- Add analytics and monitoring
- Implement comprehensive documentation

## Conclusion

The audit reveals several areas for improvement:
- **DRY Principle**: Multiple violations need consolidation
- **Preview Functionality**: Several components missing proper preview handling
- **Code Quality**: Good foundation with room for optimization
- **Performance**: Some optimization opportunities identified

The platform has a solid foundation but needs focused attention on eliminating duplication and ensuring all functionality works properly.

---

**Audit Status**: ✅ **COMPLETED**  
**Next Phase**: Implementation of fixes and improvements  
**Priority**: High - Address DRY violations and preview issues
`;
    
    fs.writeFileSync(reportPath, reportContent, 'utf8');
    console.log(`📄 Consolidated report saved to: ${reportPath}`);
  }

  calculateOverallHealth() {
    const totalIssues = Object.values(this.auditResults).reduce((sum, category) => {
      return sum + (category.issues?.length || 0);
    }, 0);
    
    const duplicateIssues = this.duplicateContent.length;
    const previewIssues = this.previewIssues.length;
    
    const totalIssuesCount = totalIssues + duplicateIssues + previewIssues;
    
    if (totalIssuesCount === 0) return 'Excellent';
    if (totalIssuesCount < 10) return 'Good';
    if (totalIssuesCount < 25) return 'Fair';
    return 'Needs Improvement';
  }
}

// Run the audit
if (import.meta.url === `file://${process.argv[1]}`) {
  const auditor = new DRYPrincipleAudit();
  auditor.run().catch(console.error);
}

export default DRYPrincipleAudit;
