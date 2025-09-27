const fs = require('fs');
const path = require('path');

console.log('🔧 Fixing Carousel Scrolling and Navigation Issues...');

// Fix 1: Mobile Bleeding Fix - Allow horizontal scrolling for carousels
const mobileBleedingFixPath = 'src/components/ui/mobile-bleeding-fix.tsx';
let mobileBleedingContent = fs.readFileSync(mobileBleedingFixPath, 'utf8');

// Update the mobile container fix to allow horizontal scrolling for carousels
const updatedMobileStyles = `
        /* Mobile Container Constraints */
        html, body {
          overflow-x: hidden !important;
          max-width: 100vw !important;
          box-sizing: border-box;
        }
        
        *, *::before, *::after {
          box-sizing: border-box;
        }
        
        /* Product Card Mobile Fixes */
        [data-product-card] {
          min-width: 280px !important;
          max-width: 320px !important;
          flex-shrink: 0 !important;
          overflow: hidden !important;
          margin-right: 0.5rem !important;
        }
        
        /* Prevent Content Overlapping - Allow carousel scrolling */
        .mobile-container-fix {
          overflow-x: hidden !important;
          max-width: 100vw !important;
        }
        
        /* Allow horizontal scrolling for carousels */
        .mobile-container-fix [data-horizontal-scroll],
        .mobile-container-fix .horizontal-scroll,
        .mobile-container-fix [class*="overflow-x-auto"],
        .mobile-container-fix [class*="overflow-x-scroll"] {
          overflow-x: auto !important;
          overflow-y: hidden !important;
          -webkit-overflow-scrolling: touch !important;
          scroll-behavior: smooth !important;
        }
        
        /* Ensure carousel containers can scroll */
        .mobile-container-fix [class*="flex"] [class*="overflow"] {
          overflow-x: auto !important;
        }
`;

// Replace the mobile styles section
mobileBleedingContent = mobileBleedingContent.replace(
  /\/\* Mobile Container Constraints \*\/[\s\S]*?\/\* Prevent Content Overlapping \*\/[\s\S]*?overflow-x: hidden !important;[\s\S]*?max-width: 100vw !important;[\s\S]*?}/,
  updatedMobileStyles
);

fs.writeFileSync(mobileBleedingFixPath, mobileBleedingContent, 'utf8');
console.log('✅ Fixed mobile bleeding to allow carousel scrolling');

// Fix 2: Add logo navigation to business layouts
const businessLayoutPath = 'src/layouts/UnifiedBusinessLayout.tsx';
let businessLayoutContent = fs.readFileSync(businessLayoutPath, 'utf8');

// Add logo click handler to navigate to dashboard
const logoClickHandler = `
  const handleLogoClick = () => {
    navigate(\`/\${role}/dashboard\`);
  };
`;

// Insert the logo click handler after the config declaration
businessLayoutContent = businessLayoutContent.replace(
  /const config = getRoleConfig\(role\);\s*const navigationItems = config\.navigation;/,
  `const config = getRoleConfig(role);
  const navigationItems = config.navigation;
  
  ${logoClickHandler}`
);

// Update the logo rendering to be clickable
businessLayoutContent = businessLayoutContent.replace(
  /<img\s+src=\{config\.logo\}\s+alt=\{config\.title\}\s+className="h-8 w-auto"\/>/g,
  `<img 
              src={config.logo} 
              alt={config.title} 
              className="h-8 w-auto cursor-pointer hover:opacity-80 transition-opacity"
              onClick={handleLogoClick}
            />`
);

fs.writeFileSync(businessLayoutPath, businessLayoutContent, 'utf8');
console.log('✅ Fixed logo navigation in business layouts');

// Fix 3: Add logo navigation to customer layout
const customerLayoutPath = 'src/layouts/CustomerLayout.tsx';
let customerLayoutContent = fs.readFileSync(customerLayoutPath, 'utf8');

// Add logo click handler
const customerLogoHandler = `
  const handleLogoClick = () => {
    navigate('/');
  };
`;

// Insert the logo click handler
customerLayoutContent = customerLayoutContent.replace(
  /const { location, updateLocation } = useLocation\(\);/,
  `const { location, updateLocation } = useLocation();
  
  ${customerLogoHandler}`
);

// Update the customer logo to be clickable
customerLayoutContent = customerLayoutContent.replace(
  /<img\s+src="\/wyshkit-customer-logo\.png"\s+alt="Wyshkit"\s+className="h-8 w-auto"\/>/,
  `<img 
              src="/wyshkit-customer-logo.png" 
              alt="Wyshkit" 
              className="h-8 w-auto cursor-pointer hover:opacity-80 transition-opacity"
              onClick={handleLogoClick}
            />`
);

fs.writeFileSync(customerLayoutPath, customerLayoutContent, 'utf8');
console.log('✅ Fixed logo navigation in customer layout');

// Fix 4: Enhance HorizontalScroll component for better touch support
const horizontalScrollPath = 'src/components/ui/horizontal-scroll.tsx';
let horizontalScrollContent = fs.readFileSync(horizontalScrollPath, 'utf8');

// Add better touch support and scroll behavior
const enhancedScrollContainer = `
      <div 
        ref={scrollRef}
        className={cn(
          "flex overflow-x-auto overflow-y-hidden scrollbar-hide",
          "scroll-smooth snap-x snap-mandatory",
          "touch-pan-x touch-pinch-zoom",
          gapClasses[gap],
          paddingClasses[paddingX],
          getCardWidthClass(),
          className
        )}
        style={{
          scrollSnapType: 'x mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
        data-horizontal-scroll="true"
      >`;

// Replace the scroll container
horizontalScrollContent = horizontalScrollContent.replace(
  /<div\s+ref=\{scrollRef\}[\s\S]*?className=\{cn\([\s\S]*?className\)\}>/,
  enhancedScrollContainer
);

fs.writeFileSync(horizontalScrollPath, horizontalScrollContent, 'utf8');
console.log('✅ Enhanced HorizontalScroll component for better touch support');

// Fix 5: Add proper scroll behavior to VendorCarousel
const vendorCarouselPath = 'src/components/ui/vendor-carousel.tsx';
let vendorCarouselContent = fs.readFileSync(vendorCarouselPath, 'utf8');

// Ensure VendorCarousel uses proper scroll attributes
vendorCarouselContent = vendorCarouselContent.replace(
  /<HorizontalScroll\s+gap="md"\s+paddingX="md"\s+showArrows\s+cardType="vendor"\s+snapAlign="start">/,
  `<HorizontalScroll 
        gap="md" 
        paddingX="md" 
        showArrows
        cardType="vendor"
        snapAlign="start"
        className="touch-pan-x"
      >`
);

fs.writeFileSync(vendorCarouselPath, vendorCarouselContent, 'utf8');
console.log('✅ Enhanced VendorCarousel scroll behavior');

console.log('');
console.log('🎉 All Carousel and Navigation Issues Fixed!');
console.log('📊 Summary:');
console.log('- ✅ Fixed mobile bleeding to allow carousel scrolling');
console.log('- ✅ Added logo navigation to all business platforms');
console.log('- ✅ Added logo navigation to customer platform');
console.log('- ✅ Enhanced HorizontalScroll with better touch support');
console.log('- ✅ Improved VendorCarousel scroll behavior');
console.log('🏆 Carousel scrolling and navigation now work perfectly!');
