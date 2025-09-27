const fs = require('fs');

console.log('🔧 Fixing CSS scrolling conflicts...');

const filePath = 'src/index.css';
let content = fs.readFileSync(filePath, 'utf8');

// Add specific CSS for horizontal scroll containers
const horizontalScrollCSS = `
  /* Horizontal Scroll Container Override */
  .mobile-container-fix.horizontal-scroll,
  .mobile-container-fix .horizontal-scroll {
    overflow-x: auto !important;
    overflow-x: overlay !important;
    -webkit-overflow-scrolling: touch;
  }
  
  /* Ensure carousel containers can scroll */
  .horizontal-scroll-container {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  
  .horizontal-scroll-container::-webkit-scrollbar {
    display: none;
  }
`;

// Insert the CSS after the mobile-container-fix rule
const insertIndex = content.indexOf('/* Z-Index Utility Classes */');
content = content.slice(0, insertIndex) + horizontalScrollCSS + '\n  ' + content.slice(insertIndex);

fs.writeFileSync(filePath, content, 'utf8');
console.log('✅ CSS scrolling conflicts fixed');
