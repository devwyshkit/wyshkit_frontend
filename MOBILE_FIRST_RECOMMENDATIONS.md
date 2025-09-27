# Mobile-First Recommendations

Generated on: 2025-09-27T03:49:47.905Z

## Quick Fixes

### Replace Desktop-First Grids
```diff
- className="grid-cols-3"
+ className="grid-cols-1 md:grid-cols-3"
```

### Replace Desktop-First Flex
```diff
- className="flex-row"
+ className="flex-col md:flex-row"
```

### Replace Large Text Without Scaling
```diff
- className="text-2xl"
+ className="text-lg md:text-2xl"
```

### Replace Large Spacing Without Scaling
```diff
- className="p-8"
+ className="p-4 md:p-8"
```

## Component Templates

### Mobile-First Card Component
```tsx
<div className="bg-card border border-border rounded-lg p-4 md:p-6 lg:p-8">
  <h3 className="text-lg md:text-xl lg:text-2xl font-semibold mb-2 md:mb-4">
    {title}
  </h3>
  <p className="text-sm md:text-base text-muted-foreground">
    {description}
  </p>
</div>
```

### Mobile-First Grid Layout
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
  {items.map(item => (
    <div key={item.id} className="bg-card rounded-lg p-4">
      {item.content}
    </div>
  ))}
</div>
```

### Touch-Friendly Button
```tsx
<button className="min-h-10 min-w-10 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors duration-200">
  {children}
</button>
```

## Testing Checklist

- [ ] Test on mobile devices (320px width)
- [ ] Test on tablets (768px width)
- [ ] Test on desktop (1024px+ width)
- [ ] Verify touch targets are at least 40px
- [ ] Check text readability on mobile
- [ ] Test with screen readers
- [ ] Verify performance on mobile networks
- [ ] Test with reduced motion preferences
- [ ] Check high contrast mode
- [ ] Verify keyboard navigation

## Performance Tips

1. Use `transform-gpu` for animations
2. Implement lazy loading for images
3. Use efficient CSS transitions
4. Optimize bundle size for mobile
5. Implement service worker for offline support
6. Use modern image formats (WebP, AVIF)
7. Implement proper caching strategies

## Accessibility Tips

1. Use semantic HTML elements
2. Provide proper ARIA labels
3. Ensure keyboard navigation works
4. Test with screen readers
5. Provide alternative text for images
6. Use sufficient color contrast
7. Implement focus management
8. Support reduced motion preferences
