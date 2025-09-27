const fs = require('fs');

console.log('🔧 Fixing logo navigation in UnifiedBusinessLayout...');

const filePath = 'src/layouts/UnifiedBusinessLayout.tsx';
let content = fs.readFileSync(filePath, 'utf8');

// Add handleLogoClick function after the configs object
const logoClickFunction = `
  const handleLogoClick = () => {
    if (role === 'seller') {
      navigate('/seller/dashboard');
    } else if (role === 'kam') {
      navigate('/kam/dashboard');
    } else if (role === 'admin') {
      navigate('/admin/dashboard');
    } else {
      navigate('/');
    }
  };

`;

// Insert the function after the configs object
const configsEndIndex = content.indexOf('  };', content.indexOf('const configs = {')) + 4;
content = content.slice(0, configsEndIndex) + logoClickFunction + content.slice(configsEndIndex);

// Fix the first logo (in TopAppBar)
content = content.replace(
  /<img\s+src={config\.logo}\s+alt={config\.title}\s+className="w-10 h-10 rounded-xl object-contain"\s+\/>/,
  `<img 
                src={config.logo} 
                alt={config.title} 
                className="w-10 h-10 rounded-xl object-contain cursor-pointer hover:opacity-80 transition-opacity"
                onClick={handleLogoClick}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleLogoClick();
                  }
                }}
                aria-label={\`Go to \${config.title} dashboard\`}
              />`
);

// Fix the second logo (in mobile header)
content = content.replace(
  /<img\s+src={config\.logo}\s+alt={config\.title}\s+className="w-8 h-8 rounded-lg object-contain"\s+\/>/,
  `<img 
              src={config.logo} 
              alt={config.title} 
              className="w-8 h-8 rounded-lg object-contain cursor-pointer hover:opacity-80 transition-opacity"
              onClick={handleLogoClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleLogoClick();
                }
              }}
              aria-label={\`Go to \${config.title} dashboard\`}
            />`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('✅ Logo navigation fixed in UnifiedBusinessLayout');
