const fs = require('fs');

console.log('🔧 Fixing preview service reliability...');

const filePath = 'src/services/previewService.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Add useCallback import if not present
if (!content.includes('useCallback')) {
  content = content.replace(
    'import { useState, useEffect } from \'react\';',
    'import { useState, useEffect, useCallback } from \'react\';'
  );
}

// Improve the savePreviews function with error handling
content = content.replace(
  /const savePreviews = \(newPreviews: PreviewItem\[\]\) => \{\s*setPreviews\(newPreviews\);\s*localStorage\.setItem\('previews', JSON\.stringify\(newPreviews\)\);\s*\};/,
  `const savePreviews = useCallback((newPreviews: PreviewItem[]) => {
    try {
      setPreviews(newPreviews);
      localStorage.setItem('previews', JSON.stringify(newPreviews));
    } catch (error) {
      console.warn('Failed to save previews to localStorage:', error);
      // Fallback: just update state without localStorage
      setPreviews(newPreviews);
    }
  }, []);`
);

// Add clearPreviews function
const clearPreviewsCode = `
  const clearPreviews = useCallback(() => {
    try {
      setPreviews([]);
      localStorage.removeItem('previews');
    } catch (error) {
      console.warn('Failed to clear previews from localStorage:', error);
      setPreviews([]);
    }
  }, []);

`;

// Insert clearPreviews after savePreviews
const savePreviewsEndIndex = content.indexOf('}, []);', content.indexOf('const savePreviews = useCallback')) + 6;
content = content.slice(0, savePreviewsEndIndex) + clearPreviewsCode + content.slice(savePreviewsEndIndex);

// Add clearPreviews to the return object
content = content.replace(
  /return \{\s*getPreview,\s*getAllPreviews,\s*addPreview,\s*updatePreview,\s*deletePreview,\s*searchPreviews\s*\};/,
  `return {
    getPreview,
    getAllPreviews,
    addPreview,
    updatePreview,
    deletePreview,
    searchPreviews,
    clearPreviews
  };`
);

// Improve error handling in useEffect
content = content.replace(
  /useEffect\(\(\) => \{\s*\/\/ Load previews from localStorage or API\s*const savedPreviews = localStorage\.getItem\('previews'\);\s*if \(savedPreviews\) \{\s*setPreviews\(JSON\.parse\(savedPreviews\)\);\s*\}\s*\}, \[\]\);/,
  `useEffect(() => {
    // Load previews from localStorage or API
    try {
      const savedPreviews = localStorage.getItem('previews');
      if (savedPreviews) {
        setPreviews(JSON.parse(savedPreviews));
      }
    } catch (error) {
      console.warn('Failed to load previews from localStorage:', error);
      // Continue with empty array
      setPreviews([]);
    }
  }, []);`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('✅ Preview service reliability improved');
