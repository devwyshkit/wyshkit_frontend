const fs = require('fs');

console.log('🔧 Fixing HorizontalScroll component for better carousel scrolling...');

const filePath = 'src/components/ui/horizontal-scroll.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Add useCallback import if not present
if (!content.includes('useCallback')) {
  content = content.replace(
    'import { useRef, useState, useEffect, useCallback } from "react";',
    'import { useRef, useState, useEffect, useCallback } from "react";'
  );
}

// Improve the scrollTo function with useCallback
content = content.replace(
  /const scrollTo = \(direction: "left" \| "right"\) => \{[\s\S]*?\};/,
  `const scrollTo = useCallback((direction: "left" | "right") => {
    if (!scrollRef.current) return;
    
    const scrollAmount = scrollRef.current.clientWidth * 0.85;
    const newScrollLeft = direction === "left" 
      ? scrollRef.current.scrollLeft - scrollAmount
      : scrollRef.current.scrollLeft + scrollAmount;
    
    scrollRef.current.scrollTo({
      left: newScrollLeft,
      behavior: "smooth"
    });
  }, []);`
);

// Add touch support for mobile
const touchSupportCode = `
  // Touch support for mobile scrolling
  const handleTouchStart = useCallback((e) => {
    const startX = e.touches[0].clientX;
    const startScrollLeft = scrollRef.current?.scrollLeft || 0;
    
    const handleTouchMove = (e) => {
      if (!scrollRef.current) return;
      const currentX = e.touches[0].clientX;
      const diffX = startX - currentX;
      scrollRef.current.scrollLeft = startScrollLeft + diffX;
    };
    
    const handleTouchEnd = () => {
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
    
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);
  }, []);

`;

// Insert touch support after scrollTo function
const scrollToEndIndex = content.indexOf('}, []);', content.indexOf('const scrollTo = useCallback')) + 6;
content = content.slice(0, scrollToEndIndex) + touchSupportCode + content.slice(scrollToEndIndex);

// Add touch event handlers to the scroll container
content = content.replace(
  /<div\s+ref={scrollRef}\s+className={cn\(\s*"flex overflow-x-auto scroll-smooth mobile-container-fix",/,
  `<div
        ref={scrollRef}
        onTouchStart={handleTouchStart}
        className={cn(
          "flex overflow-x-auto scroll-smooth mobile-container-fix",`
);

// Improve CSS for better scrolling
content = content.replace(
  /style=\{\{\s*WebkitOverflowScrolling: "touch",\s*scrollbarWidth: "none",\s*msOverflowStyle: "none",\s*scrollBehavior: "smooth"\s*\}\}/,
  `style={{
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none", 
          msOverflowStyle: "none",
          scrollBehavior: "smooth",
          overscrollBehaviorX: "contain"
        }}`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('✅ HorizontalScroll component improved for better carousel scrolling');
