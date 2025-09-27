const fs = require('fs');

console.log('🔧 Fixing preview service syntax error...');

const filePath = 'src/services/previewService.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Fix the missing semicolon and orphaned semicolon
content = content.replace(
  '  }, [])\n  const clearPreviews = useCallback(() => {',
  '  }, []);\n\n  const clearPreviews = useCallback(() => {'
);

// Remove the orphaned semicolon
content = content.replace(
  '  }, []);\n\n;\n\n  const getPreview = (id: string): PreviewItem | null => {',
  '  }, []);\n\n  const getPreview = (id: string): PreviewItem | null => {'
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('✅ Preview service syntax error fixed');
