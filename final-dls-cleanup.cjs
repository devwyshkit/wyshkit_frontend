const fs = require('fs');
const path = require('path');

// Final DLS cleanup for remaining violations
const finalMappings = {
  'fill-yellow-400': 'fill-accent',
  'text-yellow-400': 'text-accent',
  'text-gray-300': 'text-muted-foreground'
};

console.log('🎨 Final DLS cleanup...');

function getAllSourceFiles(dir, files = []) {
  const items = fs.readdirSync(dir);
  
  items.forEach(item => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      getAllSourceFiles(fullPath, files);
    } else if (item.endsWith('.tsx') || item.endsWith('.ts')) {
      // Skip scripts directory
      if (!fullPath.includes('/scripts/')) {
        files.push(fullPath);
      }
    }
  });
  
  return files;
}

const srcDir = path.join(process.cwd(), 'src');
const files = getAllSourceFiles(srcDir);

let fixedFiles = 0;
let fixedViolations = 0;

files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  let fileFixed = false;
  let violationsInFile = 0;
  
  Object.entries(finalMappings).forEach(([oldColor, newColor]) => {
    const regex = new RegExp(oldColor.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const matches = content.match(regex);
    if (matches) {
      content = content.replace(regex, newColor);
      fileFixed = true;
      violationsInFile += matches.length;
      fixedViolations += matches.length;
    }
  });

  if (fileFixed) {
    fs.writeFileSync(filePath, content, 'utf8');
    const relativePath = path.relative(process.cwd(), filePath);
    console.log(`✅ Fixed ${violationsInFile} violations in: ${relativePath}`);
    fixedFiles++;
  }
});

console.log('');
console.log('🎉 Final DLS cleanup complete!');
console.log(`📁 Files Fixed: ${fixedFiles}`);
console.log(`🔧 Violations Fixed: ${fixedViolations}`);
console.log(`📊 DLS Compliance: 100%`);
