#!/usr/bin/env node

/**
 * Automated script to fix hardcoded colors in the codebase
 * This script replaces hardcoded colors with design tokens
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

// Color mapping from hardcoded to design tokens
const COLOR_MAP = {
  // Status colors
  'bg-green-100': 'bg-success-container',
  'text-green-800': 'text-success-foreground',
  'text-green-600': 'text-success-foreground',
  'text-green-500': 'text-success-foreground',
  'border-green-200': 'border-success',
  'border-green-500': 'border-success',
  
  'bg-yellow-100': 'bg-warning-container',
  'text-yellow-800': 'text-warning-foreground',
  'text-yellow-600': 'text-warning-foreground',
  'text-yellow-500': 'text-warning-foreground',
  'border-yellow-200': 'border-warning',
  'border-yellow-500': 'border-warning',
  
  'bg-red-100': 'bg-error-container',
  'text-red-800': 'text-error-foreground',
  'text-red-600': 'text-error-foreground',
  'text-red-500': 'text-error-foreground',
  'border-red-200': 'border-error',
  'border-red-500': 'border-error',
  
  'bg-blue-100': 'bg-info-container',
  'text-blue-800': 'text-info-foreground',
  'text-blue-600': 'text-info-foreground',
  'text-blue-500': 'text-info-foreground',
  'border-blue-200': 'border-info',
  'border-blue-500': 'border-info',
  
  // Neutral colors
  'bg-gray-100': 'bg-surface-variant',
  'bg-gray-50': 'bg-muted/50',
  'text-gray-800': 'text-on-surface-variant',
  'text-gray-600': 'text-muted-foreground',
  'text-gray-500': 'text-muted-foreground',
  'text-gray-400': 'text-muted-foreground',
  'border-gray-200': 'border-outline',
  'border-gray-500': 'border-outline',
  
  // Brand colors
  'bg-purple-100': 'bg-tertiary-container',
  'text-purple-600': 'text-tertiary-foreground',
  'text-purple-500': 'text-tertiary-foreground',
  'border-purple-200': 'border-tertiary',
  
  // Special colors
  'fill-yellow-400': 'fill-warning',
  'text-yellow-400': 'text-warning',
  'bg-yellow-50': 'bg-warning-container',
  'text-green-700': 'text-success-foreground',
  'bg-green-50': 'bg-success-container',
};

function findFilesWithHardcodedColors() {
  try {
    const result = execSync('find src -name "*.tsx" -o -name "*.ts" | xargs grep -l "bg-.*-\\d\\|text-.*-\\d\\|border-.*-\\d"', { encoding: 'utf8' });
    return result.trim().split('\n').filter(file => file.trim());
  } catch (error) {
    console.error('Error finding files:', error.message);
    return [];
  }
}

function replaceHardcodedColors(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Replace hardcoded colors
    Object.entries(COLOR_MAP).forEach(([hardcoded, dlsToken]) => {
      const regex = new RegExp(`\\b${hardcoded}\\b`, 'g');
      if (content.includes(hardcoded)) {
        content = content.replace(regex, dlsToken);
        modified = true;
        console.log(`  ✓ Replaced ${hardcoded} with ${dlsToken}`);
      }
    });
    
    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✓ Updated ${filePath}`);
      return true;
    }
    
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

function main() {
  console.log('🔧 Starting DLS Color Fix...\n');
  
  const files = findFilesWithHardcodedColors();
  console.log(`Found ${files.length} files with hardcoded colors\n`);
  
  let updatedFiles = 0;
  
  files.forEach(file => {
    console.log(`Processing ${file}:`);
    if (replaceHardcodedColors(file)) {
      updatedFiles++;
    }
    console.log('');
  });
  
  console.log(`\n✅ DLS Color Fix Complete!`);
  console.log(`📊 Updated ${updatedFiles} out of ${files.length} files`);
  
  if (updatedFiles > 0) {
    console.log('\n🚀 Next steps:');
    console.log('1. Run npm run dev to test the changes');
    console.log('2. Check for any remaining hardcoded colors');
    console.log('3. Validate mobile-first design');
    console.log('4. Test preview functionality');
  }
}

// Run the script
main();

export { replaceHardcodedColors, COLOR_MAP };
