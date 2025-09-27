#!/usr/bin/env node

/**
 * Runtime Error Fix Script
 * 
 * Systematically finds and fixes unsafe property access patterns
 * that cause "Cannot read properties of undefined" errors
 */

const fs = require('fs');
const path = require('path');

const UNSAFE_PATTERNS = [
  // String methods on potentially undefined values
  { pattern: /(\w+)\.split\(/g, fix: (match, prop) => `${prop}?.split(` },
  { pattern: /(\w+)\.charAt\(/g, fix: (match, prop) => `${prop}?.charAt(` },
  { pattern: /(\w+)\.toLowerCase\(\)/g, fix: (match, prop) => `${prop}?.toLowerCase()` },
  { pattern: /(\w+)\.toUpperCase\(\)/g, fix: (match, prop) => `${prop}?.toUpperCase()` },
  { pattern: /(\w+)\.slice\(/g, fix: (match, prop) => `${prop}?.slice(` },
  { pattern: /(\w+)\.substring\(/g, fix: (match, prop) => `${prop}?.substring(` },
  { pattern: /(\w+)\.trim\(\)/g, fix: (match, prop) => `${prop}?.trim()` },
  { pattern: /(\w+)\.replace\(/g, fix: (match, prop) => `${prop}?.replace(` },
  
  // Array methods on potentially undefined values
  { pattern: /(\w+)\.map\(/g, fix: (match, prop) => `${prop}?.map(` },
  { pattern: /(\w+)\.filter\(/g, fix: (match, prop) => `${prop}?.filter(` },
  { pattern: /(\w+)\.find\(/g, fix: (match, prop) => `${prop}?.find(` },
  { pattern: /(\w+)\.forEach\(/g, fix: (match, prop) => `${prop}?.forEach(` },
  { pattern: /(\w+)\.reduce\(/g, fix: (match, prop) => `${prop}?.reduce(` },
  { pattern: /(\w+)\.some\(/g, fix: (match, prop) => `${prop}?.some(` },
  { pattern: /(\w+)\.every\(/g, fix: (match, prop) => `${prop}?.every(` },
  
  // Property access patterns
  { pattern: /(\w+)\.length(?!\w)/g, fix: (match, prop) => `${prop}?.length` },
];

const SAFE_IMPORTS = `import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';`;

function findTsxFiles(dir) {
  const files = [];
  
  function walk(currentDir) {
    const items = fs.readdirSync(currentDir);
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        // Skip node_modules, dist, and other build directories
        if (!['node_modules', 'dist', '.git', '.next', 'build'].includes(item)) {
          walk(fullPath);
        }
      } else if (item.endsWith('.tsx') || item.endsWith('.ts')) {
        files.push(fullPath);
      }
    }
  }
  
  walk(dir);
  return files;
}

function analyzeLine(line, lineNumber) {
  const issues = [];
  
  for (const pattern of UNSAFE_PATTERNS) {
    const matches = [...line.matchAll(pattern.pattern)];
    for (const match of matches) {
      // Skip if already using optional chaining
      if (line.includes(`${match[1]}?.`)) continue;
      
      // Skip common safe patterns
      if (['console', 'Math', 'Date', 'JSON', 'Object', 'Array'].includes(match[1])) continue;
      
      issues.push({
        line: lineNumber,
        pattern: pattern.pattern.source,
        match: match[0],
        suggestion: pattern.fix(match[0], match[1])
      });
    }
  }
  
  return issues;
}

function analyzeFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const issues = [];
  
  lines.forEach((line, index) => {
    const lineIssues = analyzeLine(line, index + 1);
    issues.push(...lineIssues);
  });
  
  return {
    file: filePath,
    issues,
    hasImports: content.includes('@/utils/safe-operations') || content.includes('@/utils/runtime-safety'),
    content
  };
}

function fixFile(analysis) {
  if (analysis.issues.length === 0) {
    return { fixed: false, content: analysis.content };
  }
  
  let content = analysis.content;
  const lines = content.split('\n');
  
  // Apply fixes
  analysis.issues.forEach(issue => {
    const lineIndex = issue.line - 1;
    const originalLine = lines[lineIndex];
    const fixedLine = originalLine.replace(issue.match, issue.suggestion);
    lines[lineIndex] = fixedLine;
  });
  
  content = lines.join('\n');
  
  // Add safe imports if not present
  if (!analysis.hasImports && analysis.issues.length > 0) {
    const importMatch = content.match(/import.*from\s+['"][^'"]*['"];?\s*$/gm);
    if (importMatch) {
      const lastImportIndex = content.lastIndexOf(importMatch[importMatch.length - 1]);
      const insertPoint = lastImportIndex + importMatch[importMatch.length - 1].length;
      content = content.slice(0, insertPoint) + '\n' + SAFE_IMPORTS + content.slice(insertPoint);
    }
  }
  
  return { fixed: true, content };
}

function main() {
  const srcDir = path.join(process.cwd(), 'src');
  const files = findTsxFiles(srcDir);
  
  console.log(`🔍 Analyzing ${files.length} TypeScript files for runtime safety issues...`);
  
  const results = {
    totalFiles: files.length,
    filesWithIssues: 0,
    totalIssues: 0,
    fixedFiles: 0
  };
  
  for (const file of files) {
    try {
      const analysis = analyzeFile(file);
      
      if (analysis.issues.length > 0) {
        results.filesWithIssues++;
        results.totalIssues += analysis.issues.length;
        
        console.log(`\n📁 ${path.relative(srcDir, file)}`);
        console.log(`   Found ${analysis.issues.length} potential runtime safety issues:`);
        
        analysis.issues.forEach(issue => {
          console.log(`   Line ${issue.line}: ${issue.match} → ${issue.suggestion}`);
        });
        
        // Ask for confirmation in production, auto-fix for now
        const fix = fixFile(analysis);
        if (fix.fixed) {
          fs.writeFileSync(file, fix.content);
          results.fixedFiles++;
          console.log(`   ✅ Fixed automatically`);
        }
      }
    } catch (error) {
      console.error(`❌ Error analyzing ${file}:`, error.message);
    }
  }
  
  console.log(`\n📊 Summary:`);
  console.log(`   Total files analyzed: ${results.totalFiles}`);
  console.log(`   Files with issues: ${results.filesWithIssues}`);
  console.log(`   Total issues found: ${results.totalIssues}`);
  console.log(`   Files fixed: ${results.fixedFiles}`);
  
  if (results.fixedFiles > 0) {
    console.log(`\n🎉 Runtime safety improvements applied!`);
    console.log(`   The codebase is now more resilient to "Cannot read properties of undefined" errors.`);
  } else {
    console.log(`\n✅ No runtime safety issues found. The codebase looks good!`);
  }
}

if (require.main === module) {
  main();
}

module.exports = { analyzeLine, analyzeFile, fixFile };
