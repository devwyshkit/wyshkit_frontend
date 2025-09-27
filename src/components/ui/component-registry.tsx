/**
 * Component Registry - Central registry for all UI components
 * Following best product team practices for component organization
 * 
 * This registry provides:
 * - Single source of truth for all components
 * - Consistent import patterns
 * - Type-safe component access
 * - Easy component discovery
 */

// Core UI Components
export { Button } from './button';
export { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from './card';
export { Input } from './input';
export { Label } from './label';
export { Badge } from './badge';
export { Avatar, AvatarFallback, AvatarImage } from './avatar';
export { Separator } from './separator';
export { Skeleton } from './skeleton';

// Status Components
export { StatusIndicator, StatusIndicator, StatusIndicator } from './status-indicator';

// Layout Components
export { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';
export { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './dialog';
export { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from './sheet';
export { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './dropdown-menu';

// Navigation Components
export { TopAppBar } from './top-app-bar';
export { BottomAppBar } from './bottom-app-bar';
export { NavigationRail } from './navigation-rail';
export { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from './breadcrumb';

// Data Display Components
export { DataTable } from './data-table';
export { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table';
export { Timeline } from './timeline';
export { Stepper } from './stepper';
export { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './accordion';

// Form Components
export { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from './form';
export { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
export { Textarea } from './textarea';
export { Checkbox } from './checkbox';
export { RadioGroup, RadioGroupItem } from './radio-group';
export { Switch } from './switch';
export { Slider } from './slider';
export { Toggle, ToggleGroup, ToggleGroupItem } from './toggle';

// Feedback Components
export { Alert, AlertDescription, AlertTitle } from './alert';
export { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './alert-dialog';
export { Toast, Toaster } from './toast';
export { Progress } from './progress';
export { LoadingSpinner } from './loading-spinner';

// Business Components (Unified System)
export {
  BusinessStatsCard,
  BusinessOrderCard,
  BusinessVendorCard,
  BusinessSearch,
  BusinessGrid,
  BusinessSectionHeader,
  BusinessDataTable,
  BusinessActionBar,
  BusinessLoadingSkeleton
} from './unified-business-system';

// Product Components
export { UnifiedProductCard } from './unified-product-card';
export { UnifiedProductGrid } from './unified-product-grid';
export { UnifiedCart } from './unified-cart';
export { UnifiedCheckoutFlow } from './unified-checkout-flow';

// Search Components
export { GlobalSearch } from './global-search';

// Utility Components
export { LazyWrapper, LoadingFallback, PerformanceMonitor } from './lazy-loading';
export { MobileBleedingFix } from './mobile-bleeding-fix';
export { HorizontalScroll } from './horizontal-scroll';
export { VirtualScroll } from './virtual-scroll';

// Advanced Components
export { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './carousel';
export { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut } from './command';
export { Popover, PopoverContent, PopoverTrigger } from './popover';
export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';
export { HoverCard, HoverCardContent, HoverCardTrigger } from './hover-card';
export { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger, ContextMenuSeparator } from './context-menu';
export { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from './menubar';

// Component Categories for Easy Discovery
export const ComponentCategories = {
  // Core UI
  core: [
    'Button', 'Card', 'Input', 'Label', 'Badge', 'Avatar', 'Separator', 'Skeleton'
  ],
  
  // Status & Feedback
  status: [
    'StatusIndicator', 'StatusIndicator', 'StatusIndicator', 'Alert', 'Toast', 'Progress', 'LoadingSpinner'
  ],
  
  // Layout & Navigation
  layout: [
    'Tabs', 'Dialog', 'Sheet', 'DropdownMenu', 'TopAppBar', 'BottomAppBar', 
    'NavigationRail', 'Breadcrumb'
  ],
  
  // Data Display
  data: [
    'DataTable', 'Table', 'Timeline', 'Stepper', 'Accordion', 'Carousel'
  ],
  
  // Forms
  forms: [
    'Form', 'Select', 'Textarea', 'Checkbox', 'RadioGroup', 'Switch', 'Slider', 'Toggle'
  ],
  
  // Business Specific
  business: [
    'BusinessStatsCard', 'BusinessOrderCard', 'BusinessVendorCard', 'BusinessSearch',
    'BusinessGrid', 'BusinessSectionHeader', 'BusinessDataTable', 'BusinessActionBar'
  ],
  
  // Product Specific
  product: [
    'UnifiedProductCard', 'UnifiedProductGrid', 'UnifiedCart', 'UnifiedCheckoutFlow'
  ],
  
  // Utilities
  utilities: [
    'LazyWrapper', 'LoadingFallback', 'PerformanceMonitor', 'MobileBleedingFix',
    'HorizontalScroll', 'VirtualScroll', 'GlobalSearch'
  ]
} as const;

// Type definitions for component registry
export type ComponentName = keyof typeof ComponentCategories extends infer U 
  ? U extends keyof typeof ComponentCategories 
    ? typeof ComponentCategories[U][number]
    : never
  : never;

export type ComponentCategory = keyof typeof ComponentCategories;

// Helper function to get components by category
export function getComponentsByCategory(category: ComponentCategory): string[] {
  return ComponentCategories[category] || [];
}

// Helper function to get all component names
export function getAllComponentNames(): string[] {
  return Object.values(ComponentCategories).flat();
}

// Component usage examples (for documentation)
export const ComponentExamples = {
  StatusIndicator: {
    basic: '<StatusIndicator status="pending">Pending</StatusIndicator>',
    withIcon: '<StatusIndicator status="approved" showIcon icon={<CheckIcon />}>Approved</StatusIndicator>',
    chip: '<StatusIndicator variant="chip" status="active">Active</StatusIndicator>'
  },
  
  BusinessStatsCard: {
    basic: '<BusinessStatsCard title="Total Sales" value="₹1.2M" icon={TrendingUp} />',
    withTrend: '<BusinessStatsCard title="Orders" value="250" trend={{direction: "up", value: "+10%"}} />'
  },
  
  UnifiedProductCard: {
    basic: '<UnifiedProductCard product={productData} />',
    withFeatures: '<UnifiedProductCard product={productData} features={{showWishlist: true, showQuickView: true}} />'
  }
} as const;
