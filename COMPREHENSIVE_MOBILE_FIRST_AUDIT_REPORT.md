# Comprehensive Mobile-First PWA Audit Report

Generated on: 2025-09-27T07:14:15.625Z

## Executive Summary
- **Total Issues Found**: 2100
- **Critical Issues**: 3
- **High Priority Issues**: 1777
- **Medium Priority Issues**: 317
- **Low Priority Issues**: 3

## 🎨 Design Language System (DLS) Deep Audit

### DLS Compliance Issues

#### Hardcoded Styles (154 files)

- **src/components/RoleSwitcher.tsx**: 7 inline-css violations
    - `className="text-sm md:text-base md:text-2xl md:text-3xl font-bold mb-2"`\n  - `className="text-sm md:text-sm md:text-base text-primary mt-2"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4 md:p-4 md:p-6"`

- **src/components/admin/VendorComplianceTracker.tsx**: 27 inline-css violations
    - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"`\n  - `className="p-4 md:p-4 md:p-6"`\n  - `className="flex items-center gap-3 md:gap-4"`

- **src/components/business/CheckoutFlow.tsx**: 27 inline-css violations
    - `className="p-4 md:p-4 md:p-6"`\n  - `className="grid grid-cols-1 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:p-4 md:p-6"`\n  - `className="lg:col-span-2 space-y-6"`

- **src/components/business/MultiVendorCart.tsx**: 7 inline-css violations
    - `className="text-base md:text-lg font-medium mb-2"`\n  - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2"`

- **src/components/business/OrderTimeline.tsx**: 1 inline-css violations
    - `className="flex gap-2 md:gap-4"`

- **src/components/business/ProductCustomization.tsx**: 23 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-hsl(var(--on-surface-variant))"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/components/business/QuickCommerceMarketing.tsx**: 13 inline-css violations
    - `className="flex items-center gap-3 md:gap-4"`\n  - `className="flex items-center gap-3 md:gap-4"`\n  - `className="text-base md:text-lg font-semibold"`

- **src/components/customer/CartItem.tsx**: 2 inline-css violations
    - `className="h-11 w-11 p-0 text-destructive hover:text-destructive"`\n  - `className="h-11 w-8 p-0 text-destructive hover:text-destructive"`

- **src/components/customer/ProductCard.tsx**: 2 inline-css violations
    - `className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"`\n  - `className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"`

- **src/components/customer/SearchBar.tsx**: 3 inline-css violations
    - `className="flex items-center justify-between p-2 hover:bg-muted rounded cursor-pointer"`\n  - `className="flex items-center gap-2 p-2 hover:bg-muted rounded cursor-pointer"`\n  - `className="flex items-center gap-2 p-2 hover:bg-muted rounded cursor-pointer"`

- **src/components/dev/SecurityAuditSummary.tsx**: 12 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4 text-sm md:text-sm md:text-base"`\n  - `className="flex items-start gap-3 md:gap-4 p-3 md:p-4 border rounded-lg"`

- **src/components/kam/VendorPerformanceAnalytics.tsx**: 62 inline-css violations
    - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"`\n  - `className="p-4 md:p-4 md:p-6"`\n  - `className="flex items-center gap-3 md:gap-4"`

- **src/components/seller/AnalyticsChart.tsx**: 1 inline-css violations
    - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"`

- **src/components/seller/BulkEditModal.tsx**: 13 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="flex items-center gap-3 md:gap-4"`\n  - `className="flex gap-2 md:gap-4"`

- **src/components/seller/ComplianceModal.tsx**: 48 inline-css violations
    - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"`\n  - `className="p-4 md:p-4 md:p-6"`

- **src/components/seller/CrossListingModal.tsx**: 13 inline-css violations
    - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`

- **src/components/seller/EditProductModal.tsx**: 21 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/components/seller/ExportReportModal.tsx**: 19 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-base flex items-center gap-2 md:gap-4"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-3 md:gap-4"`

- **src/components/seller/InventoryTable.tsx**: 6 inline-css violations
    - `className="flex flex-col sm:flex-row gap-4"`\n  - `className="w-full sm:w-40"`\n  - `className="w-full sm:w-40"`

- **src/components/seller/OrderCard.tsx**: 5 inline-css violations
    - `className="border transition-all duration-200 hover:shadow-md"`\n  - `className="flex items-center gap-2 md:gap-4 mb-2"`\n  - `className="font-medium text-sm md:text-sm md:text-base"`

- **src/components/seller/OrderFiltersModal.tsx**: 15 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-base flex items-center gap-2 md:gap-4"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-3 md:gap-4"`

- **src/components/seller/PreviewUploader.tsx**: 13 inline-css violations
    - `className="text-sm md:text-sm md:text-base font-medium"`\n  - `className="border-2 border-dashed border-border rounded-lg p-4 transition-colors hover:border-primary/50"`\n  - `className="flex items-center justify-between p-2 md:p-4 bg-success-container rounded border"`

- **src/components/seller/StatsCard.tsx**: 4 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-semibold"`\n  - `className="text-sm md:text-base md:text-xl md:text-2xl font-semibold"`\n  - `className="flex items-center gap-3 md:gap-4"`

- **src/components/seller/StockManagementModal.tsx**: 20 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4"`\n  - `className="flex items-center justify-center gap-2 md:gap-4 mb-2"`

- **src/components/seller/VendorOnboardingModal.tsx**: 43 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="text-xs text-muted-foreground hidden sm:block"`

- **src/components/seller/VendorRewardsModal.tsx**: 1 inline-style violations
    - `style={{ width: `${(campaign.spent / campaign.budget) * 100}`

- **src/components/seller/VendorRewardsModal.tsx**: 31 inline-css violations
    - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"`\n  - `className="p-4 md:p-4 md:p-6"`\n  - `className="flex items-center gap-3 md:gap-4"`

- **src/components/shared/UnifiedDashboard.tsx**: 13 inline-css violations
    - `className="text-sm md:text-base md:text-2xl md:text-3xl font-bold mb-2"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8"`\n  - `className="h-32 cursor-pointer hover:shadow-lg transition-shadow border border-border"`

- **src/components/ui/ProductPreview.tsx**: 2 inline-style violations
    - `style={{
                      transform: `scale(${zoom / 100}`\n  - `style={{
                                transform: `scale(${zoom / 100}`

- **src/components/ui/ProductPreview.tsx**: 6 inline-css violations
    - `className="grid grid-cols-1 lg:grid-cols-2 gap-8"`\n  - `className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100"`\n  - `className="grid grid-cols-1 md:grid-cols-2 gap-4"`

- **src/components/ui/accordion.tsx**: 1 inline-css violations
    - `className="overflow-hidden text-sm md:text-sm md:text-base transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"`

- **src/components/ui/advanced-filters.tsx**: 1 inline-style violations
    - `style={{ maxHeight: variant === 'modal' ? maxHeight : 'none' }`

- **src/components/ui/advanced-filters.tsx**: 11 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base font-medium"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/components/ui/analytics-integration.tsx**: 9 inline-css violations
    - `className="text-base md:text-lg flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/components/ui/bulk-operations.tsx**: 8 inline-css violations
    - `className="flex items-center gap-3 md:gap-4"`\n  - `className="text-base md:text-lg"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`

- **src/components/ui/caching-system.tsx**: 8 inline-css violations
    - `className="text-base md:text-lg flex items-center gap-2 md:gap-4"`\n  - `className="flex gap-2 md:gap-4"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"`

- **src/components/ui/chart.tsx**: 2 inline-style violations
    - `style={
                            {
                              "--color-bg": indicatorColor,
                              "--color-border": indicatorColor,
                            }`\n  - `style={{
                  backgroundColor: item.color,
                }`

- **src/components/ui/chart.tsx**: 1 style-tag violations
    - `<style
      dangerouslySetInnerHTML={{
        __html: Object.entries(THEMES)
          .map(
            ([theme, prefix]) =>`

- **src/components/ui/chip.tsx**: 1 inline-css violations
    - `className="ml-1.5 hover:bg-on-surface/10 rounded-full p-0.5 transition-colors"`

- **src/components/ui/command.tsx**: 2 inline-css violations
    - `className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5"`\n  - `className="py-6 text-center text-sm md:text-sm md:text-base"`

- **src/components/ui/data-table.tsx**: 2 inline-css violations
    - `className="flex-1 text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="flex h-11 w-11 p-0 data-[state=open]:bg-muted"`

- **src/components/ui/data-virtualization.tsx**: 6 inline-style violations
    - `style={style}`\n  - `style={style}`\n  - `style={{ width: column.width }`

- **src/components/ui/data-virtualization.tsx**: 1 inline-css violations
    - `className="px-4 py-3 font-medium text-sm md:text-sm md:text-base text-muted-foreground flex-shrink-0"`

- **src/components/ui/delivery-estimate.tsx**: 7 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="flex items-center gap-2 md:gap-4 flex-wrap"`\n  - `className="font-medium text-sm md:text-sm md:text-base"`

- **src/components/ui/dialog.tsx**: 1 inline-css violations
    - `className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-accent data-[state=open]:text-muted-foreground hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"`

- **src/components/ui/error-boundary.tsx**: 1 inline-css violations
    - `className="text-xs text-muted-foreground p-2 md:p-4 bg-muted rounded"`

- **src/components/ui/export-system.tsx**: 10 inline-css violations
    - `className="text-base md:text-lg flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-2 md:gap-4"`

- **src/components/ui/fab.tsx**: 1 inline-css violations
    - `className="text-sm md:text-sm md:text-base font-medium"`

- **src/components/ui/file-upload.tsx**: 5 inline-css violations
    - `className="hidden focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="text-sm md:text-sm md:text-base font-medium"`

- **src/components/ui/footer.tsx**: 26 inline-css violations
    - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:p-4 md:p-6 lg:p-8"`\n  - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground leading-relaxed"`

- **src/components/ui/global-search.tsx**: 6 inline-css violations
    - `className="flex items-center justify-between p-3 md:p-4 border-b"`\n  - `className="text-sm md:text-sm md:text-base font-medium text-muted-foreground"`\n  - `className="w-full flex items-center gap-3 md:gap-4 p-3 md:p-4 hover:bg-muted/50 transition-colors text-left focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"`

- **src/components/ui/horizontal-scroll.tsx**: 1 inline-style violations
    - `style={{
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none", 
          msOverflowStyle: "none",
          scrollBehavior: "smooth"
        }`

- **src/components/ui/horizontal-scroll.tsx**: 2 inline-css violations
    - `className="flex justify-center mt-2 md:hidden"`\n  - `className="flex justify-center mt-2 md:hidden"`

- **src/components/ui/infinite-scroll.tsx**: 1 inline-css violations
    - `className="ml-2 text-sm md:text-sm md:text-base text-muted-foreground"`

- **src/components/ui/lazy-loading.tsx**: 2 inline-css violations
    - `className="flex flex-col items-center justify-center p-4 md:p-4 md:p-6 lg:p-8"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground mt-4"`

- **src/components/ui/linear-progress.tsx**: 2 inline-style violations
    - `style={{ width: `${Math.min(100, Math.max(0, buffer))}`\n  - `style={{
            width: indeterminate ? "100%" : `${Math.min(100, Math.max(0, value))}`

- **src/components/ui/live-chat.tsx**: 7 inline-css violations
    - `className="h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground"`\n  - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base"`

- **src/components/ui/loading-states.tsx**: 1 inline-css violations
    - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/components/ui/location-selector.tsx**: 5 inline-css violations
    - `className="sm:max-w-md"`\n  - `className="flex items-center gap-2 md:gap-4"`\n  - `className="w-full flex items-center gap-2 md:gap-4"`

- **src/components/ui/modern-cart.tsx**: 10 inline-css violations
    - `className="h-11 w-11 rounded-full shadow-lg bg-primary text-primary-foreground hover:shadow-xl transition-all duration-300 hover:scale-105"`\n  - `className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"`\n  - `className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"`

- **src/components/ui/navigation-indicator.tsx**: 1 inline-style violations
    - `style={{ width: `${((current + 1) / total) * 100}`

- **src/components/ui/navigation-indicator.tsx**: 2 inline-css violations
    - `className="flex justify-center gap-2 md:gap-4"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/components/ui/navigation-menu.tsx**: 1 inline-css violations
    - `className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180"`

- **src/components/ui/navigation-rail.tsx**: 1 inline-css violations
    - `className="text-xs lg:text-sm md:text-sm md:text-base font-medium lg:block hidden lg:inline"`

- **src/components/ui/occasion-grid.tsx**: 9 inline-css violations
    - `className="text-base md:text-lg font-semibold px-4"`\n  - `className="flex flex-col items-center gap-2 md:gap-4 min-w-[80px] pb-2"`\n  - `className="w-16 h-16 rounded-full overflow-hidden border-2 border-border/50 group-hover:border-primary transition-colors duration-200"`

- **src/components/ui/preview.tsx**: 1 inline-style violations
    - `style={{
            transform: `scale(${zoom / 100}`

- **src/components/ui/preview.tsx**: 1 inline-css violations
    - `className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100"`

- **src/components/ui/price-comparison.tsx**: 10 inline-css violations
    - `className="flex items-center gap-2 md:gap-4 flex-wrap"`\n  - `className="text-sm md:text-base md:text-lg md:text-xl font-bold text-foreground"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground line-through"`

- **src/components/ui/progress.tsx**: 1 inline-style violations
    - `style={{ transform: `translateX(-${100 - (value || 0)}`

- **src/components/ui/pull-to-refresh.tsx**: 3 inline-style violations
    - `style={{
            transform: `translateY(${Math.max(0, pullDistance - 40)}`\n  - `style={{
                  transform: `rotate(${progress * 180}`\n  - `style={{
            transform: `translateY(${pullDistance > 0 ? Math.min(pullDistance * 0.5, 60) : 0}`

- **src/components/ui/recently-viewed.tsx**: 6 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-base md:text-lg font-semibold"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`

- **src/components/ui/sheet.tsx**: 1 inline-css violations
    - `className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-secondary hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"`

- **src/components/ui/sidebar.tsx**: 3 inline-style violations
    - `style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            }`\n  - `style={
            {
              "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
            }`\n  - `style={
          {
            "--skeleton-width": width,
          }`

- **src/components/ui/sidebar.tsx**: 3 inline-css violations
    - `className="w-[--sidebar-width] bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden"`\n  - `className="group peer hidden text-sidebar-foreground md:block"`\n  - `className="flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow"`

- **src/components/ui/slider.tsx**: 1 inline-css violations
    - `className="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"`

- **src/components/ui/stepper.tsx**: 3 inline-css violations
    - `className="absolute left-4 top-4 md:p-4 md:p-6 lg:p-8 w-0.5 h-11 bg-border"`\n  - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground mt-1"`

- **src/components/ui/timeline.tsx**: 7 inline-css violations
    - `className="absolute left-4 top-4 md:p-4 md:p-6 lg:p-8 w-0.5 h-full bg-border group-last:hidden"`\n  - `className="ml-4 min-h-11 flex flex-col justify-center pb-8 last:pb-0"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/components/ui/unified-business-system.tsx**: 22 inline-css violations
    - `className="flex items-center gap-2 md:gap-4 mb-2"`\n  - `className="text-sm md:text-sm md:text-base font-medium text-muted-foreground"`\n  - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`

- **src/components/ui/unified-cart.tsx**: 35 inline-css violations
    - `className="flex items-center gap-3 md:gap-4 p-3 md:p-4 border-b border-border/50 last:border-b-0"`\n  - `className="font-medium text-sm md:text-sm md:text-base line-clamp-2"`\n  - `className="text-sm md:text-sm md:text-base font-semibold text-primary"`

- **src/components/ui/unified-checkout-flow.tsx**: 28 inline-css violations
    - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"`\n  - `className="text-sm md:text-base font-medium mb-4 block"`

- **src/components/ui/unified-product-card.tsx**: 2 inline-css violations
    - `className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-11 w-11 p-0"`\n  - `className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-11 w-11 p-0"`

- **src/components/ui/unified-product-grid.tsx**: 4 inline-css violations
    - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="text-base md:text-lg font-medium mb-2"`

- **src/components/ui/vendor-carousel.tsx**: 11 inline-css violations
    - `className="text-base md:text-lg font-semibold"`\n  - `className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity"`\n  - `className="p-3 md:p-4 space-y-3"`

- **src/components/ui/virtual-scroll.tsx**: 8 inline-style violations
    - `style={{ height: containerHeight }`\n  - `style={{ height: containerHeight }`\n  - `style={{ height: containerHeight }`

- **src/components/ui/virtual-scroll.tsx**: 3 inline-css violations
    - `className="flex flex-col items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="text-sm md:text-sm md:text-base"`

- **src/pages/NotFound.tsx**: 4 inline-css violations
    - `className="mx-auto mb-4 p-3 md:p-4 bg-destructive/10 rounded-full w-fit"`\n  - `className="text-sm md:text-base md:text-3xl md:text-4xl font-bold"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`

- **src/pages/Unauthorized.tsx**: 2 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`

- **src/pages/admin/Analytics.tsx**: 78 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`\n  - `className="flex items-center gap-3 md:gap-4"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"`

- **src/pages/admin/Audit.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/admin/Content.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/admin/Dashboard.tsx**: 8 inline-css violations
    - `className="h-20 flex flex-col gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base"`\n  - `className="h-20 flex flex-col gap-2 md:gap-4"`

- **src/pages/admin/DisputeEscalations.tsx**: 41 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/pages/admin/Finances.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/admin/KAMManagement.tsx**: 2 inline-style violations
    - `style={{ width: `${Math.min((kam.assignedVendors / kam.monthlyTarget) * 100, 100)}`\n  - `style={{ width: `${Math.min((kam.assignedVendors / kam.monthlyTarget) * 100, 100)}`

- **src/pages/admin/KAMManagement.tsx**: 50 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`\n  - `className="flex gap-2 md:gap-4"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"`

- **src/pages/admin/Orders.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/admin/PlatformConfig.tsx**: 32 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`\n  - `className="flex items-center gap-3 md:gap-4"`\n  - `className="grid grid-cols-1 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4 md:p-4 md:p-6"`

- **src/pages/admin/System.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/admin/Users.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/admin/VendorManagement.tsx**: 1 inline-style violations
    - `style={{ width: `${vendor.compliance}`

- **src/pages/admin/VendorManagement.tsx**: 6 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`\n  - `className="flex gap-2 md:gap-4"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"`

- **src/pages/auth/BusinessLogin.tsx**: 2 inline-css violations
    - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="text-sm text-muted-foreground hover:text-primary transition-colors"`

- **src/pages/auth/ForgotPassword.tsx**: 2 inline-css violations
    - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="text-sm text-muted-foreground hover:text-primary transition-colors"`

- **src/pages/auth/Login.tsx**: 2 inline-css violations
    - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="text-sm text-muted-foreground hover:text-primary transition-colors"`

- **src/pages/auth/Register.tsx**: 2 inline-css violations
    - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="text-sm text-muted-foreground hover:text-primary transition-colors"`

- **src/pages/customer/Account.tsx**: 12 inline-css violations
    - `className="flex items-center gap-3 md:gap-4"`\n  - `className="text-base md:text-lg font-semibold"`\n  - `className="p-4 md:p-4 md:p-6"`

- **src/pages/customer/BecomeVendor.tsx**: 39 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4"`\n  - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold"`

- **src/pages/customer/BulkOrders.tsx**: 24 inline-css violations
    - `className="flex items-center justify-center gap-3 md:gap-4"`\n  - `className="text-sm md:text-base md:text-2xl md:text-3xl font-bold"`\n  - `className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"`

- **src/pages/customer/Cart.tsx**: 28 inline-css violations
    - `className="flex items-center gap-3 md:gap-4"`\n  - `className="text-base md:text-lg font-semibold"`\n  - `className="text-sm md:text-base md:text-lg md:text-xl font-semibold mb-2"`

- **src/pages/customer/Checkout.tsx**: 24 inline-css violations
    - `className="flex items-center gap-3 md:gap-4 mb-4"`\n  - `className="text-base md:text-lg font-semibold"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/pages/customer/DeveloperAPI.tsx**: 11 inline-css violations
    - `className="flex items-center justify-center gap-2 md:gap-4 mb-4"`\n  - `className="text-sm md:text-base md:text-2xl md:text-3xl font-bold"`\n  - `className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"`

- **src/pages/customer/Help.tsx**: 9 inline-css violations
    - `className="flex items-center gap-3 md:gap-4 mb-4"`\n  - `className="text-base md:text-lg font-semibold"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-3 md:gap-4"`

- **src/pages/customer/Home.tsx**: 6 inline-css violations
    - `className="basis-[85%] pl-2 md:basis-1/2 lg:basis-1/3"`\n  - `className="cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 bg-gradient-hero border-0 overflow-hidden"`\n  - `className="font-semibold text-white text-sm md:text-sm md:text-base"`

- **src/pages/customer/Orders.tsx**: 1 inline-style violations
    - `style={{ width: `${order.progress}`

- **src/pages/customer/Orders.tsx**: 21 inline-css violations
    - `className="flex items-center gap-3 md:gap-4"`\n  - `className="text-base md:text-lg font-semibold"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`

- **src/pages/customer/Partnerships.tsx**: 9 inline-css violations
    - `className="flex items-center justify-center gap-2 md:gap-4 mb-4"`\n  - `className="text-sm md:text-base md:text-2xl md:text-3xl font-bold"`\n  - `className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"`

- **src/pages/customer/Press.tsx**: 15 inline-css violations
    - `className="text-sm md:text-base md:text-2xl md:text-3xl font-bold"`\n  - `className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto"`\n  - `className="grid grid-cols-1 md:grid-cols-2 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"`

- **src/pages/customer/Product.tsx**: 8 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="flex items-center gap-3 md:gap-4"`

- **src/pages/customer/Products.tsx**: 4 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold"`\n  - `className="flex gap-2 md:gap-4"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full max-w-md"`

- **src/pages/customer/Search.tsx**: 9 inline-css violations
    - `className="flex items-center gap-3 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="flex items-center gap-2 md:gap-4 overflow-x-auto scrollbar-hide"`

- **src/pages/customer/TrackOrder.tsx**: 1 inline-style violations
    - `style={{ 
                          width: `${(currentOrder.statuses.length / 7) * 100}`

- **src/pages/customer/TrackOrder.tsx**: 34 inline-css violations
    - `className="flex items-center justify-center gap-3 md:gap-4"`\n  - `className="text-sm md:text-base md:text-2xl md:text-3xl font-bold"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2"`

- **src/pages/customer/VendorStore.tsx**: 12 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold"`\n  - `className="text-sm md:text-base md:text-lg md:text-xl font-semibold"`

- **src/pages/customer/Vendors.tsx**: 2 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold"`\n  - `className="grid grid-cols-1 md:grid-cols-2 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 w-full"`

- **src/pages/customer/Wishlist.tsx**: 10 inline-css violations
    - `className="grid grid-cols-1 md:grid-cols-2 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"`\n  - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold mb-4"`\n  - `className="flex items-center gap-3 md:gap-4"`

- **src/pages/kam/Analytics.tsx**: 3 inline-style violations
    - `style={{ width: '76%' }`\n  - `style={{ width: '60%' }`\n  - `style={{ width: '92%' }`

- **src/pages/kam/Analytics.tsx**: 33 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`\n  - `className="flex gap-2 md:gap-4"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"`

- **src/pages/kam/Communications.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/kam/Contracts.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/kam/Dashboard.tsx**: 8 inline-css violations
    - `className="h-20 flex flex-col gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base"`\n  - `className="h-20 flex flex-col gap-2 md:gap-4"`

- **src/pages/kam/DashboardEnhanced.tsx**: 16 inline-css violations
    - `className="flex gap-2 md:gap-4"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"`\n  - `className="grid grid-cols-1 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4 md:p-4 md:p-6"`

- **src/pages/kam/Disputes.tsx**: 35 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`\n  - `className="flex gap-2 md:gap-4"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2"`

- **src/pages/kam/Onboarding.tsx**: 35 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`\n  - `className="hover:shadow-md transition-shadow"`\n  - `className="flex items-center gap-3 md:gap-4"`

- **src/pages/kam/Performance.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/kam/Portfolio.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/kam/Reports.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/kam/Settings.tsx**: 36 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/pages/kam/Targets.tsx**: 16 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"`\n  - `className="grid grid-cols-1 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4 md:p-4 md:p-6"`

- **src/pages/kam/Vendors.tsx**: 13 inline-css violations
    - `className="flex items-center gap-3 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold text-foreground"`

- **src/pages/seller/Account.tsx**: 34 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-semibold"`\n  - `className="flex items-center gap-2 md:gap-4"`\n  - `className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4"`

- **src/pages/seller/Analytics.tsx**: 1 inline-style violations
    - `style={{ width: `${metric.value}`

- **src/pages/seller/Analytics.tsx**: 31 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-semibold"`\n  - `className="flex gap-2 md:gap-4"`\n  - `className="hidden sm:flex"`

- **src/pages/seller/Customers.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/seller/Dashboard.tsx**: 8 inline-css violations
    - `className="h-20 flex flex-col gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base"`\n  - `className="h-20 flex flex-col gap-2 md:gap-4"`

- **src/pages/seller/DashboardEnhanced.tsx**: 15 inline-css violations
    - `className="flex gap-2 md:gap-4"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"`\n  - `className="grid grid-cols-1 lg:grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4 md:p-4 md:p-6"`

- **src/pages/seller/Earnings.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/seller/Inventory.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/seller/Onboarding.tsx**: 37 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-bold"`\n  - `className="grid grid-cols-1 md:grid-cols-1 md:grid-cols-1 md:grid-cols-2 gap-4"`\n  - `className="w-full p-2 md:p-4 border rounded-md"`

- **src/pages/seller/Orders.tsx**: 10 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="text-sm md:text-sm md:text-base text-muted-foreground"`\n  - `className="text-sm md:text-base md:text-xl md:text-2xl font-semibold"`

- **src/pages/seller/Pricing.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/seller/Products.tsx**: 35 inline-css violations
    - `className="text-sm md:text-base md:text-xl md:text-2xl font-semibold"`\n  - `className="flex gap-2 md:gap-4"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/pages/seller/Reports.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`

- **src/pages/seller/Settings.tsx**: 29 inline-css violations
    - `className="flex items-center gap-2 md:gap-4"`\n  - `className="grid w-full grid-cols-1 md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"`\n  - `className="flex items-center gap-2 md:gap-4"`

- **src/pages/seller/Support.tsx**: 6 inline-css violations
    - `className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"`\n  - `className="text-2xl md:text-3xl font-bold text-foreground"`\n  - `className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"`



✅ No style import violations found

✅ No CSS-in-JS violations found


#### Magic Numbers (23 files)

- **src/components/admin/VendorComplianceTracker.tsx**: 6 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/customer/CartItem.tsx**: 8 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/customer/ProductCard.tsx**: 6 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/customer/SearchBar.tsx**: 10 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/kam/VendorPerformanceAnalytics.tsx**: 8 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/seller/AnalyticsChart.tsx**: 7 hex-colors instances
    - `#8884d8`\n  - `#0088FE`\n  - `#00C49F`\n  - `#FFBB28`\n  - `#FF8042`

- **src/components/seller/ComplianceModal.tsx**: 8 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/seller/EditProductModal.tsx**: 6 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/seller/ExportReportModal.tsx**: 6 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/seller/InventoryTable.tsx**: 6 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/seller/StockManagementModal.tsx**: 6 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/seller/VendorRewardsModal.tsx**: 6 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/ui/ProductPreview.tsx**: 16 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/ui/analytics-integration.tsx**: 6 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/ui/bulk-operations.tsx**: 8 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/ui/footer.tsx**: 8 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/ui/horizontal-scroll.tsx**: 6 pixel-values instances
    - `280px`\n  - `160px`\n  - `320px`\n  - `280px`\n  - `80px`

- **src/components/ui/mobile-bleeding-fix.tsx**: 7 pixel-values instances
    - `280px`\n  - `320px`\n  - `600px`\n  - `16px`\n  - `640px`

- **src/components/ui/modern-cart.tsx**: 16 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/ui/preview.tsx**: 12 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/ui/unified-business-system.tsx**: 12 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/ui/unified-cart.tsx**: 18 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`

- **src/components/ui/unified-product-card.tsx**: 12 pixel-values instances
    - `44px`\n  - `44px`\n  - `44px`\n  - `44px`\n  - `44px`



### DLS Component Mapping


#### Button Component
- **Total Usage**: 514 instances
- **Files Using**: 119 files
    - src/components/ComponentRegistry.tsx: 2 instances\n  - src/components/RoleSwitcher.tsx: 1 instances\n  - src/components/admin/VendorComplianceTracker.tsx: 4 instances\n  - src/components/business/CheckoutFlow.tsx: 5 instances\n  - src/components/business/MultiVendorCart.tsx: 5 instances\n  - src/components/business/OrderTimeline.tsx: 3 instances\n  - src/components/business/ProductCustomization.tsx: 3 instances\n  - src/components/business/QuickCommerceMarketing.tsx: 3 instances\n  - src/components/customer/CartItem.tsx: 4 instances\n  - src/components/customer/ProductCard.tsx: 3 instances\n  - src/components/customer/SearchBar.tsx: 5 instances\n  - src/components/kam/VendorPerformanceAnalytics.tsx: 4 instances\n  - src/components/seller/AnalyticsChart.tsx: 1 instances\n  - src/components/seller/BulkEditModal.tsx: 11 instances\n  - src/components/seller/ComplianceModal.tsx: 8 instances\n  - src/components/seller/CrossListingModal.tsx: 4 instances\n  - src/components/seller/EditProductModal.tsx: 5 instances\n  - src/components/seller/ExportReportModal.tsx: 8 instances\n  - src/components/seller/InventoryTable.tsx: 3 instances\n  - src/components/seller/OrderCard.tsx: 1 instances\n  - src/components/seller/OrderFiltersModal.tsx: 5 instances\n  - src/components/seller/PreviewUploader.tsx: 3 instances\n  - src/components/seller/StockManagementModal.tsx: 5 instances\n  - src/components/seller/VendorOnboardingModal.tsx: 3 instances\n  - src/components/seller/VendorRewardsModal.tsx: 5 instances\n  - src/components/shared/UnifiedDashboard.tsx: 11 instances\n  - src/components/ui/ProductPreview.tsx: 12 instances\n  - src/components/ui/advanced-filters.tsx: 3 instances\n  - src/components/ui/analytics-integration.tsx: 3 instances\n  - src/components/ui/bulk-operations.tsx: 4 instances\n  - src/components/ui/caching-system.tsx: 2 instances\n  - src/components/ui/carousel.tsx: 2 instances\n  - src/components/ui/cart-indicator.tsx: 1 instances\n  - src/components/ui/data-table.tsx: 4 instances\n  - src/components/ui/error-boundary.tsx: 1 instances\n  - src/components/ui/export-system.tsx: 1 instances\n  - src/components/ui/file-upload.tsx: 3 instances\n  - src/components/ui/floating-cart.tsx: 1 instances\n  - src/components/ui/footer.tsx: 4 instances\n  - src/components/ui/global-search.tsx: 3 instances\n  - src/components/ui/horizontal-scroll.tsx: 2 instances\n  - src/components/ui/live-chat.tsx: 6 instances\n  - src/components/ui/loading-states.tsx: 1 instances\n  - src/components/ui/location-selector.tsx: 2 instances\n  - src/components/ui/modern-cart.tsx: 11 instances\n  - src/components/ui/occasion-grid.tsx: 1 instances\n  - src/components/ui/pagination.tsx: 1 instances\n  - src/components/ui/preview.tsx: 6 instances\n  - src/components/ui/price-comparison.tsx: 1 instances\n  - src/components/ui/recently-viewed.tsx: 2 instances\n  - src/components/ui/sidebar.tsx: 1 instances\n  - src/components/ui/unified-business-system.tsx: 6 instances\n  - src/components/ui/unified-cart.tsx: 11 instances\n  - src/components/ui/unified-checkout-flow.tsx: 3 instances\n  - src/components/ui/unified-product-card.tsx: 3 instances\n  - src/components/ui/vendor-carousel.tsx: 4 instances\n  - src/components/ui/wishlist-button.tsx: 2 instances\n  - src/pages/NotFound.tsx: 1 instances\n  - src/pages/Unauthorized.tsx: 2 instances\n  - src/pages/admin/Analytics.tsx: 2 instances\n  - src/pages/admin/Audit.tsx: 4 instances\n  - src/pages/admin/Content.tsx: 4 instances\n  - src/pages/admin/Dashboard.tsx: 6 instances\n  - src/pages/admin/DisputeEscalations.tsx: 4 instances\n  - src/pages/admin/Finances.tsx: 4 instances\n  - src/pages/admin/KAMManagement.tsx: 9 instances\n  - src/pages/admin/Orders.tsx: 4 instances\n  - src/pages/admin/PlatformConfig.tsx: 1 instances\n  - src/pages/admin/System.tsx: 4 instances\n  - src/pages/admin/Users.tsx: 4 instances\n  - src/pages/admin/VendorManagement.tsx: 3 instances\n  - src/pages/auth/BusinessLogin.tsx: 1 instances\n  - src/pages/auth/ForgotPassword.tsx: 1 instances\n  - src/pages/auth/Login.tsx: 1 instances\n  - src/pages/auth/Register.tsx: 1 instances\n  - src/pages/customer/Account.tsx: 3 instances\n  - src/pages/customer/BecomeVendor.tsx: 7 instances\n  - src/pages/customer/BulkOrders.tsx: 4 instances\n  - src/pages/customer/Cart.tsx: 15 instances\n  - src/pages/customer/Checkout.tsx: 3 instances\n  - src/pages/customer/DeveloperAPI.tsx: 2 instances\n  - src/pages/customer/Help.tsx: 4 instances\n  - src/pages/customer/Home.tsx: 1 instances\n  - src/pages/customer/Orders.tsx: 10 instances\n  - src/pages/customer/Partnerships.tsx: 3 instances\n  - src/pages/customer/Press.tsx: 3 instances\n  - src/pages/customer/Product.tsx: 15 instances\n  - src/pages/customer/Search.tsx: 4 instances\n  - src/pages/customer/TrackOrder.tsx: 8 instances\n  - src/pages/customer/VendorStore.tsx: 8 instances\n  - src/pages/customer/Vendors.tsx: 1 instances\n  - src/pages/customer/Wishlist.tsx: 4 instances\n  - src/pages/kam/Analytics.tsx: 3 instances\n  - src/pages/kam/Communications.tsx: 4 instances\n  - src/pages/kam/Contracts.tsx: 4 instances\n  - src/pages/kam/Dashboard.tsx: 6 instances\n  - src/pages/kam/DashboardEnhanced.tsx: 6 instances\n  - src/pages/kam/Disputes.tsx: 9 instances\n  - src/pages/kam/Onboarding.tsx: 8 instances\n  - src/pages/kam/Performance.tsx: 4 instances\n  - src/pages/kam/Portfolio.tsx: 4 instances\n  - src/pages/kam/Reports.tsx: 4 instances\n  - src/pages/kam/Settings.tsx: 3 instances\n  - src/pages/kam/Targets.tsx: 2 instances\n  - src/pages/kam/Vendors.tsx: 4 instances\n  - src/pages/seller/Account.tsx: 10 instances\n  - src/pages/seller/Analytics.tsx: 3 instances\n  - src/pages/seller/Customers.tsx: 4 instances\n  - src/pages/seller/Dashboard.tsx: 5 instances\n  - src/pages/seller/DashboardEnhanced.tsx: 6 instances\n  - src/pages/seller/Earnings.tsx: 4 instances\n  - src/pages/seller/Inventory.tsx: 4 instances\n  - src/pages/seller/Onboarding.tsx: 6 instances\n  - src/pages/seller/Orders.tsx: 10 instances\n  - src/pages/seller/Pricing.tsx: 4 instances\n  - src/pages/seller/Products.tsx: 13 instances\n  - src/pages/seller/Reports.tsx: 4 instances\n  - src/pages/seller/Settings.tsx: 3 instances\n  - src/pages/seller/Support.tsx: 4 instances

#### Card Component
- **Total Usage**: 1240 instances
- **Files Using**: 103 files
    - src/components/ComponentRegistry.tsx: 2 instances\n  - src/components/RoleSwitcher.tsx: 5 instances\n  - src/components/admin/VendorComplianceTracker.tsx: 12 instances\n  - src/components/business/CheckoutFlow.tsx: 18 instances\n  - src/components/business/MultiVendorCart.tsx: 10 instances\n  - src/components/business/OrderTimeline.tsx: 4 instances\n  - src/components/business/ProductCustomization.tsx: 18 instances\n  - src/components/business/QuickCommerceMarketing.tsx: 2 instances\n  - src/components/customer/CartItem.tsx: 2 instances\n  - src/components/customer/ProductCard.tsx: 4 instances\n  - src/components/customer/SearchBar.tsx: 2 instances\n  - src/components/dev/SecurityAuditSummary.tsx: 4 instances\n  - src/components/kam/VendorPerformanceAnalytics.tsx: 22 instances\n  - src/components/seller/AnalyticsChart.tsx: 5 instances\n  - src/components/seller/BulkEditModal.tsx: 6 instances\n  - src/components/seller/ComplianceModal.tsx: 20 instances\n  - src/components/seller/CrossListingModal.tsx: 12 instances\n  - src/components/seller/EditProductModal.tsx: 17 instances\n  - src/components/seller/ExportReportModal.tsx: 16 instances\n  - src/components/seller/InventoryTable.tsx: 4 instances\n  - src/components/seller/OrderCard.tsx: 2 instances\n  - src/components/seller/OrderFiltersModal.tsx: 24 instances\n  - src/components/seller/PreviewUploader.tsx: 4 instances\n  - src/components/seller/StatsCard.tsx: 2 instances\n  - src/components/seller/StockManagementModal.tsx: 12 instances\n  - src/components/seller/VendorOnboardingModal.tsx: 20 instances\n  - src/components/seller/VendorRewardsModal.tsx: 16 instances\n  - src/components/shared/UnifiedDashboard.tsx: 16 instances\n  - src/components/ui/ProductPreview.tsx: 18 instances\n  - src/components/ui/advanced-filters.tsx: 4 instances\n  - src/components/ui/analytics-integration.tsx: 9 instances\n  - src/components/ui/bulk-operations.tsx: 4 instances\n  - src/components/ui/caching-system.tsx: 4 instances\n  - src/components/ui/error-boundary.tsx: 5 instances\n  - src/components/ui/export-system.tsx: 4 instances\n  - src/components/ui/global-search.tsx: 2 instances\n  - src/components/ui/lazy-loading.tsx: 2 instances\n  - src/components/ui/live-chat.tsx: 4 instances\n  - src/components/ui/loading-states.tsx: 5 instances\n  - src/components/ui/modern-cart.tsx: 2 instances\n  - src/components/ui/occasion-grid.tsx: 2 instances\n  - src/components/ui/preview.tsx: 4 instances\n  - src/components/ui/unified-business-system.tsx: 9 instances\n  - src/components/ui/unified-cart.tsx: 6 instances\n  - src/components/ui/unified-checkout-flow.tsx: 14 instances\n  - src/components/ui/unified-product-card.tsx: 4 instances\n  - src/components/ui/vendor-carousel.tsx: 2 instances\n  - src/pages/NotFound.tsx: 4 instances\n  - src/pages/Unauthorized.tsx: 5 instances\n  - src/pages/admin/Analytics.tsx: 70 instances\n  - src/pages/admin/Audit.tsx: 18 instances\n  - src/pages/admin/Content.tsx: 18 instances\n  - src/pages/admin/DisputeEscalations.tsx: 40 instances\n  - src/pages/admin/Finances.tsx: 18 instances\n  - src/pages/admin/KAMManagement.tsx: 25 instances\n  - src/pages/admin/Orders.tsx: 18 instances\n  - src/pages/admin/PlatformConfig.tsx: 20 instances\n  - src/pages/admin/System.tsx: 18 instances\n  - src/pages/admin/Users.tsx: 18 instances\n  - src/pages/admin/VendorManagement.tsx: 7 instances\n  - src/pages/auth/BusinessLogin.tsx: 5 instances\n  - src/pages/auth/ForgotPassword.tsx: 5 instances\n  - src/pages/auth/Login.tsx: 5 instances\n  - src/pages/auth/Register.tsx: 5 instances\n  - src/pages/customer/Account.tsx: 8 instances\n  - src/pages/customer/BecomeVendor.tsx: 10 instances\n  - src/pages/customer/BulkOrders.tsx: 16 instances\n  - src/pages/customer/Cart.tsx: 8 instances\n  - src/pages/customer/Checkout.tsx: 14 instances\n  - src/pages/customer/DeveloperAPI.tsx: 16 instances\n  - src/pages/customer/Help.tsx: 10 instances\n  - src/pages/customer/Home.tsx: 2 instances\n  - src/pages/customer/Orders.tsx: 4 instances\n  - src/pages/customer/Partnerships.tsx: 6 instances\n  - src/pages/customer/Press.tsx: 12 instances\n  - src/pages/customer/Search.tsx: 2 instances\n  - src/pages/customer/TrackOrder.tsx: 32 instances\n  - src/pages/customer/VendorStore.tsx: 2 instances\n  - src/pages/customer/Wishlist.tsx: 6 instances\n  - src/pages/kam/Analytics.tsx: 34 instances\n  - src/pages/kam/Communications.tsx: 18 instances\n  - src/pages/kam/Contracts.tsx: 18 instances\n  - src/pages/kam/DashboardEnhanced.tsx: 22 instances\n  - src/pages/kam/Disputes.tsx: 10 instances\n  - src/pages/kam/Onboarding.tsx: 10 instances\n  - src/pages/kam/Performance.tsx: 18 instances\n  - src/pages/kam/Portfolio.tsx: 18 instances\n  - src/pages/kam/Reports.tsx: 18 instances\n  - src/pages/kam/Settings.tsx: 16 instances\n  - src/pages/kam/Targets.tsx: 16 instances\n  - src/pages/kam/Vendors.tsx: 4 instances\n  - src/pages/seller/Account.tsx: 28 instances\n  - src/pages/seller/Analytics.tsx: 16 instances\n  - src/pages/seller/Customers.tsx: 18 instances\n  - src/pages/seller/DashboardEnhanced.tsx: 22 instances\n  - src/pages/seller/Earnings.tsx: 18 instances\n  - src/pages/seller/Inventory.tsx: 18 instances\n  - src/pages/seller/Onboarding.tsx: 6 instances\n  - src/pages/seller/Pricing.tsx: 18 instances\n  - src/pages/seller/Products.tsx: 10 instances\n  - src/pages/seller/Reports.tsx: 18 instances\n  - src/pages/seller/Settings.tsx: 16 instances\n  - src/pages/seller/Support.tsx: 18 instances

#### Badge Component
- **Total Usage**: 208 instances
- **Files Using**: 91 files
    - src/components/RoleSwitcher.tsx: 1 instances\n  - src/components/admin/VendorComplianceTracker.tsx: 3 instances\n  - src/components/business/CheckoutFlow.tsx: 2 instances\n  - src/components/business/MultiVendorCart.tsx: 5 instances\n  - src/components/business/OrderTimeline.tsx: 1 instances\n  - src/components/business/ProductCustomization.tsx: 7 instances\n  - src/components/business/QuickCommerceMarketing.tsx: 2 instances\n  - src/components/customer/CartItem.tsx: 1 instances\n  - src/components/customer/ProductCard.tsx: 2 instances\n  - src/components/customer/SearchBar.tsx: 3 instances\n  - src/components/dev/SecurityAuditSummary.tsx: 1 instances\n  - src/components/kam/VendorPerformanceAnalytics.tsx: 4 instances\n  - src/components/seller/BulkEditModal.tsx: 2 instances\n  - src/components/seller/ComplianceModal.tsx: 12 instances\n  - src/components/seller/CrossListingModal.tsx: 8 instances\n  - src/components/seller/ExportReportModal.tsx: 1 instances\n  - src/components/seller/InventoryTable.tsx: 6 instances\n  - src/components/seller/OrderCard.tsx: 1 instances\n  - src/components/seller/OrderFiltersModal.tsx: 2 instances\n  - src/components/seller/StockManagementModal.tsx: 1 instances\n  - src/components/seller/VendorOnboardingModal.tsx: 2 instances\n  - src/components/seller/VendorRewardsModal.tsx: 1 instances\n  - src/components/shared/UnifiedDashboard.tsx: 2 instances\n  - src/components/ui/ProductPreview.tsx: 5 instances\n  - src/components/ui/advanced-filters.tsx: 5 instances\n  - src/components/ui/analytics-integration.tsx: 1 instances\n  - src/components/ui/cart-indicator.tsx: 1 instances\n  - src/components/ui/delivery-estimate.tsx: 1 instances\n  - src/components/ui/export-system.tsx: 1 instances\n  - src/components/ui/floating-cart.tsx: 1 instances\n  - src/components/ui/footer.tsx: 3 instances\n  - src/components/ui/global-search.tsx: 2 instances\n  - src/components/ui/live-chat.tsx: 2 instances\n  - src/components/ui/location-selector.tsx: 1 instances\n  - src/components/ui/occasion-grid.tsx: 1 instances\n  - src/components/ui/preview.tsx: 1 instances\n  - src/components/ui/price-comparison.tsx: 3 instances\n  - src/components/ui/status-indicator.tsx: 1 instances\n  - src/components/ui/unified-business-system.tsx: 1 instances\n  - src/components/ui/unified-cart.tsx: 1 instances\n  - src/components/ui/unified-product-card.tsx: 2 instances\n  - src/components/ui/vendor-carousel.tsx: 3 instances\n  - src/pages/admin/Analytics.tsx: 5 instances\n  - src/pages/admin/Audit.tsx: 2 instances\n  - src/pages/admin/Content.tsx: 2 instances\n  - src/pages/admin/DisputeEscalations.tsx: 3 instances\n  - src/pages/admin/Finances.tsx: 2 instances\n  - src/pages/admin/KAMManagement.tsx: 2 instances\n  - src/pages/admin/Orders.tsx: 2 instances\n  - src/pages/admin/PlatformConfig.tsx: 1 instances\n  - src/pages/admin/System.tsx: 2 instances\n  - src/pages/admin/Users.tsx: 2 instances\n  - src/pages/admin/VendorManagement.tsx: 2 instances\n  - src/pages/customer/Account.tsx: 1 instances\n  - src/pages/customer/BecomeVendor.tsx: 1 instances\n  - src/pages/customer/BulkOrders.tsx: 4 instances\n  - src/pages/customer/Cart.tsx: 2 instances\n  - src/pages/customer/DeveloperAPI.tsx: 2 instances\n  - src/pages/customer/Orders.tsx: 1 instances\n  - src/pages/customer/Partnerships.tsx: 1 instances\n  - src/pages/customer/Press.tsx: 1 instances\n  - src/pages/customer/Product.tsx: 1 instances\n  - src/pages/customer/Products.tsx: 1 instances\n  - src/pages/customer/Search.tsx: 5 instances\n  - src/pages/customer/TrackOrder.tsx: 3 instances\n  - src/pages/customer/VendorStore.tsx: 3 instances\n  - src/pages/customer/Wishlist.tsx: 1 instances\n  - src/pages/kam/Analytics.tsx: 1 instances\n  - src/pages/kam/Communications.tsx: 2 instances\n  - src/pages/kam/Contracts.tsx: 2 instances\n  - src/pages/kam/DashboardEnhanced.tsx: 1 instances\n  - src/pages/kam/Disputes.tsx: 5 instances\n  - src/pages/kam/Onboarding.tsx: 3 instances\n  - src/pages/kam/Performance.tsx: 2 instances\n  - src/pages/kam/Portfolio.tsx: 2 instances\n  - src/pages/kam/Reports.tsx: 2 instances\n  - src/pages/kam/Settings.tsx: 1 instances\n  - src/pages/kam/Targets.tsx: 2 instances\n  - src/pages/kam/Vendors.tsx: 1 instances\n  - src/pages/seller/Account.tsx: 4 instances\n  - src/pages/seller/Analytics.tsx: 2 instances\n  - src/pages/seller/Customers.tsx: 2 instances\n  - src/pages/seller/DashboardEnhanced.tsx: 1 instances\n  - src/pages/seller/Earnings.tsx: 2 instances\n  - src/pages/seller/Inventory.tsx: 2 instances\n  - src/pages/seller/Onboarding.tsx: 1 instances\n  - src/pages/seller/Pricing.tsx: 2 instances\n  - src/pages/seller/Products.tsx: 5 instances\n  - src/pages/seller/Reports.tsx: 2 instances\n  - src/pages/seller/Settings.tsx: 1 instances\n  - src/pages/seller/Support.tsx: 2 instances

#### Input Component
- **Total Usage**: 128 instances
- **Files Using**: 39 files
    - src/components/admin/VendorComplianceTracker.tsx: 1 instances\n  - src/components/business/CheckoutFlow.tsx: 2 instances\n  - src/components/business/ProductCustomization.tsx: 1 instances\n  - src/components/customer/CartItem.tsx: 1 instances\n  - src/components/customer/SearchBar.tsx: 1 instances\n  - src/components/seller/BulkEditModal.tsx: 2 instances\n  - src/components/seller/ComplianceModal.tsx: 3 instances\n  - src/components/seller/CrossListingModal.tsx: 2 instances\n  - src/components/seller/EditProductModal.tsx: 4 instances\n  - src/components/seller/InventoryTable.tsx: 1 instances\n  - src/components/seller/OrderFiltersModal.tsx: 3 instances\n  - src/components/seller/StockManagementModal.tsx: 2 instances\n  - src/components/seller/VendorOnboardingModal.tsx: 6 instances\n  - src/components/seller/VendorRewardsModal.tsx: 1 instances\n  - src/components/ui/advanced-filters.tsx: 2 instances\n  - src/components/ui/data-table.tsx: 1 instances\n  - src/components/ui/global-search.tsx: 1 instances\n  - src/components/ui/location-selector.tsx: 1 instances\n  - src/components/ui/sidebar.tsx: 1 instances\n  - src/components/ui/unified-cart.tsx: 1 instances\n  - src/components/ui/unified-checkout-flow.tsx: 12 instances\n  - src/pages/admin/PlatformConfig.tsx: 5 instances\n  - src/pages/auth/BusinessLogin.tsx: 2 instances\n  - src/pages/auth/ForgotPassword.tsx: 2 instances\n  - src/pages/auth/Login.tsx: 2 instances\n  - src/pages/auth/Register.tsx: 2 instances\n  - src/pages/customer/BecomeVendor.tsx: 14 instances\n  - src/pages/customer/BulkOrders.tsx: 5 instances\n  - src/pages/customer/Cart.tsx: 1 instances\n  - src/pages/customer/Checkout.tsx: 1 instances\n  - src/pages/customer/Help.tsx: 1 instances\n  - src/pages/customer/Search.tsx: 2 instances\n  - src/pages/customer/TrackOrder.tsx: 2 instances\n  - src/pages/customer/VendorStore.tsx: 1 instances\n  - src/pages/kam/Settings.tsx: 7 instances\n  - src/pages/seller/Account.tsx: 11 instances\n  - src/pages/seller/Onboarding.tsx: 12 instances\n  - src/pages/seller/Products.tsx: 4 instances\n  - src/pages/seller/Settings.tsx: 5 instances

#### Progress Component
- **Total Usage**: 10 instances
- **Files Using**: 9 files
    - src/components/admin/VendorComplianceTracker.tsx: 1 instances\n  - src/components/kam/VendorPerformanceAnalytics.tsx: 1 instances\n  - src/components/seller/ComplianceModal.tsx: 1 instances\n  - src/components/seller/PreviewUploader.tsx: 1 instances\n  - src/components/seller/VendorOnboardingModal.tsx: 1 instances\n  - src/components/ui/file-upload.tsx: 1 instances\n  - src/components/ui/progress.tsx: 2 instances\n  - src/pages/kam/Targets.tsx: 1 instances\n  - src/pages/seller/Onboarding.tsx: 1 instances

#### Alert Component
- **Total Usage**: 50 instances
- **Files Using**: 25 files
    - src/components/admin/VendorComplianceTracker.tsx: 2 instances\n  - src/components/business/OrderTimeline.tsx: 1 instances\n  - src/components/dev/SecurityAuditSummary.tsx: 2 instances\n  - src/components/seller/ComplianceModal.tsx: 4 instances\n  - src/components/seller/CrossListingModal.tsx: 1 instances\n  - src/components/seller/InventoryTable.tsx: 1 instances\n  - src/components/seller/StockManagementModal.tsx: 2 instances\n  - src/components/seller/VendorOnboardingModal.tsx: 2 instances\n  - src/components/shared/UnifiedDashboard.tsx: 1 instances\n  - src/components/ui/alert-dialog.tsx: 8 instances\n  - src/components/ui/bulk-operations.tsx: 1 instances\n  - src/components/ui/error-boundary.tsx: 1 instances\n  - src/components/ui/unified-cart.tsx: 1 instances\n  - src/pages/NotFound.tsx: 1 instances\n  - src/pages/admin/Analytics.tsx: 3 instances\n  - src/pages/admin/DisputeEscalations.tsx: 1 instances\n  - src/pages/admin/KAMManagement.tsx: 2 instances\n  - src/pages/admin/PlatformConfig.tsx: 1 instances\n  - src/pages/admin/VendorManagement.tsx: 1 instances\n  - src/pages/customer/Orders.tsx: 1 instances\n  - src/pages/kam/Dashboard.tsx: 1 instances\n  - src/pages/kam/Disputes.tsx: 1 instances\n  - src/pages/kam/Onboarding.tsx: 1 instances\n  - src/pages/seller/Account.tsx: 9 instances\n  - src/pages/seller/Dashboard.tsx: 1 instances

#### Tabs Component
- **Total Usage**: 220 instances
- **Files Using**: 29 files
    - src/components/business/MultiVendorCart.tsx: 4 instances\n  - src/components/business/ProductCustomization.tsx: 4 instances\n  - src/components/kam/VendorPerformanceAnalytics.tsx: 8 instances\n  - src/components/seller/AnalyticsChart.tsx: 6 instances\n  - src/components/seller/ComplianceModal.tsx: 10 instances\n  - src/components/seller/CrossListingModal.tsx: 8 instances\n  - src/components/seller/EditProductModal.tsx: 10 instances\n  - src/components/seller/VendorRewardsModal.tsx: 8 instances\n  - src/components/ui/ProductPreview.tsx: 8 instances\n  - src/components/ui/tabs.tsx: 3 instances\n  - src/pages/admin/Analytics.tsx: 12 instances\n  - src/pages/admin/DisputeEscalations.tsx: 10 instances\n  - src/pages/admin/KAMManagement.tsx: 8 instances\n  - src/pages/admin/VendorManagement.tsx: 8 instances\n  - src/pages/customer/BulkOrders.tsx: 8 instances\n  - src/pages/customer/Cart.tsx: 4 instances\n  - src/pages/customer/DeveloperAPI.tsx: 8 instances\n  - src/pages/customer/Orders.tsx: 7 instances\n  - src/pages/customer/Products.tsx: 4 instances\n  - src/pages/customer/TrackOrder.tsx: 6 instances\n  - src/pages/customer/Vendors.tsx: 4 instances\n  - src/pages/kam/Analytics.tsx: 10 instances\n  - src/pages/kam/DashboardEnhanced.tsx: 10 instances\n  - src/pages/kam/Disputes.tsx: 6 instances\n  - src/pages/kam/Onboarding.tsx: 8 instances\n  - src/pages/kam/Settings.tsx: 10 instances\n  - src/pages/kam/Targets.tsx: 8 instances\n  - src/pages/seller/DashboardEnhanced.tsx: 10 instances\n  - src/pages/seller/Settings.tsx: 10 instances

#### Avatar Component
- **Total Usage**: 26 instances
- **Files Using**: 9 files
    - src/components/customer/ProductCard.tsx: 3 instances\n  - src/components/ui/avatar.tsx: 3 instances\n  - src/components/ui/unified-business-system.tsx: 3 instances\n  - src/components/ui/unified-product-card.tsx: 3 instances\n  - src/pages/admin/DisputeEscalations.tsx: 2 instances\n  - src/pages/admin/KAMManagement.tsx: 4 instances\n  - src/pages/customer/Account.tsx: 3 instances\n  - src/pages/kam/Onboarding.tsx: 2 instances\n  - src/pages/kam/Vendors.tsx: 3 instances

#### Tooltip Component
- **Total Usage**: 9 instances
- **Files Using**: 3 files
    - src/components/seller/AnalyticsChart.tsx: 4 instances\n  - src/components/ui/sidebar.tsx: 4 instances\n  - src/components/ui/tooltip.tsx: 1 instances

#### Dialog Component
- **Total Usage**: 93 instances
- **Files Using**: 21 files
    - src/components/seller/BulkEditModal.tsx: 4 instances\n  - src/components/seller/ComplianceModal.tsx: 4 instances\n  - src/components/seller/CrossListingModal.tsx: 4 instances\n  - src/components/seller/EditProductModal.tsx: 4 instances\n  - src/components/seller/ExportReportModal.tsx: 4 instances\n  - src/components/seller/OrderFiltersModal.tsx: 4 instances\n  - src/components/seller/StockManagementModal.tsx: 4 instances\n  - src/components/seller/VendorOnboardingModal.tsx: 4 instances\n  - src/components/seller/VendorRewardsModal.tsx: 4 instances\n  - src/components/ui/ProductPreview.tsx: 5 instances\n  - src/components/ui/command.tsx: 2 instances\n  - src/components/ui/dialog.tsx: 7 instances\n  - src/components/ui/location-selector.tsx: 5 instances\n  - src/components/ui/preview.tsx: 5 instances\n  - src/pages/admin/DisputeEscalations.tsx: 5 instances\n  - src/pages/admin/KAMManagement.tsx: 5 instances\n  - src/pages/customer/Search.tsx: 5 instances\n  - src/pages/kam/Disputes.tsx: 5 instances\n  - src/pages/kam/Onboarding.tsx: 5 instances\n  - src/pages/seller/Orders.tsx: 4 instances\n  - src/pages/seller/Products.tsx: 4 instances

#### Popover Component
- **Total Usage**: 20 instances
- **Files Using**: 4 files
    - src/components/seller/ComplianceModal.tsx: 6 instances\n  - src/components/seller/ExportReportModal.tsx: 6 instances\n  - src/components/seller/OrderFiltersModal.tsx: 6 instances\n  - src/components/ui/popover.tsx: 2 instances

#### Dropdown Component
- **Total Usage**: 48 instances
- **Files Using**: 6 files
    - src/components/seller/InventoryTable.tsx: 13 instances\n  - src/components/ui/analytics-integration.tsx: 4 instances\n  - src/components/ui/data-table.tsx: 8 instances\n  - src/components/ui/dropdown-menu.tsx: 11 instances\n  - src/pages/kam/Vendors.tsx: 6 instances\n  - src/pages/seller/Orders.tsx: 6 instances



### Mobile-First Validation

#### Mobile-First Features Found

- **src/components/admin/VendorComplianceTracker.tsx**: 6 touch-targets instances

- **src/components/customer/CartItem.tsx**: 8 touch-targets instances

- **src/components/customer/ProductCard.tsx**: 6 touch-targets instances

- **src/components/customer/SearchBar.tsx**: 10 touch-targets instances

- **src/components/kam/VendorPerformanceAnalytics.tsx**: 8 touch-targets instances

- **src/components/seller/AnalyticsChart.tsx**: 2 touch-targets instances

- **src/components/seller/BulkEditModal.tsx**: 4 touch-targets instances

- **src/components/seller/ComplianceModal.tsx**: 8 touch-targets instances

- **src/components/seller/EditProductModal.tsx**: 6 touch-targets instances

- **src/components/seller/ExportReportModal.tsx**: 6 touch-targets instances

- **src/components/seller/InventoryTable.tsx**: 6 touch-targets instances

- **src/components/seller/OrderCard.tsx**: 2 touch-targets instances

- **src/components/seller/PreviewUploader.tsx**: 2 touch-targets instances

- **src/components/seller/StockManagementModal.tsx**: 6 touch-targets instances

- **src/components/seller/VendorRewardsModal.tsx**: 6 touch-targets instances

- **src/components/shared/UnifiedDashboard.tsx**: 4 touch-targets instances

- **src/components/ui/ProductPreview.tsx**: 16 touch-targets instances

- **src/components/ui/advanced-filters.tsx**: 2 touch-targets instances

- **src/components/ui/analytics-integration.tsx**: 6 touch-targets instances

- **src/components/ui/bulk-operations.tsx**: 8 touch-targets instances

- **src/components/ui/caching-system.tsx**: 4 touch-targets instances

- **src/components/ui/data-table.tsx**: 4 touch-targets instances

- **src/components/ui/export-system.tsx**: 2 touch-targets instances

- **src/components/ui/footer.tsx**: 8 touch-targets instances

- **src/components/ui/global-search.tsx**: 2 touch-targets instances

- **src/components/ui/horizontal-scroll.tsx**: 1 touch-targets instances

- **src/components/ui/live-chat.tsx**: 4 touch-targets instances

- **src/components/ui/location-selector.tsx**: 2 touch-targets instances

- **src/components/ui/mobile-bleeding-fix.tsx**: 15 responsive-queries instances

- **src/components/ui/modern-cart.tsx**: 16 touch-targets instances

- **src/components/ui/occasion-grid.tsx**: 2 touch-targets instances

- **src/components/ui/preview.tsx**: 12 touch-targets instances

- **src/components/ui/price-comparison.tsx**: 2 touch-targets instances

- **src/components/ui/recently-viewed.tsx**: 2 touch-targets instances

- **src/components/ui/unified-business-system.tsx**: 10 touch-targets instances

- **src/components/ui/unified-cart.tsx**: 18 touch-targets instances

- **src/components/ui/unified-product-card.tsx**: 12 touch-targets instances

- **src/components/ui/vendor-carousel.tsx**: 4 touch-targets instances

- **src/components/ui/wishlist-button.tsx**: 2 touch-targets instances



### DLS Mobile Patterns

#### Mobile Navigation
- **Files Found**: 30
- **Compliance**: partial
- **Requirements**: hamburger-menu, bottom-tabs, slide-out-drawers

#### Mobile Forms
- **Files Found**: 117
- **Compliance**: partial
- **Requirements**: proper-input-types, keyboard-optimization, validation-states

#### Mobile Cards
- **Files Found**: 122
- **Compliance**: partial
- **Requirements**: stackable, swipeable, thumb-sized

#### Mobile Modals
- **Files Found**: 38
- **Compliance**: partial
- **Requirements**: bottom-sheets, full-screen-modals, escape-mechanisms


## 📱 Page-by-Page Mobile-First Deep Audit

### Admin Pages Mobile Issues


#### src/pages/admin/Analytics.tsx
- **Issues**: 1
  - **export-accessibility** (medium): Export buttons may not be accessible on mobile - consider dropdown menu

#### src/pages/admin/VendorManagement.tsx
- **Issues**: 0


#### src/pages/admin/KAMManagement.tsx
- **Issues**: 1
  - **export-accessibility** (medium): Export buttons may not be accessible on mobile - consider dropdown menu

#### src/pages/admin/DisputeEscalations.tsx
- **Issues**: 0




### E-commerce Pages Mobile Issues


#### src/pages/customer/Home.tsx
- **Issues**: 0


#### src/pages/customer/Search.tsx
- **Issues**: 0


#### src/pages/customer/Cart.tsx
- **Issues**: 0


#### src/pages/customer/Checkout.tsx
- **Issues**: 0


#### src/pages/seller/DashboardEnhanced.tsx
- **Issues**: 0


#### src/pages/seller/Orders.tsx
- **Issues**: 0




### Content Pages Mobile Issues


#### src/pages/customer/Help.tsx
- **Issues**: 0


#### src/pages/customer/Orders.tsx
- **Issues**: 0




## 🔍 Mobile Overflow Issues Detection


### Critical Mobile Overflow Issues Found

#### src/components/ComponentRegistry.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/RoleSwitcher.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/admin/VendorComplianceTracker.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/business/CheckoutFlow.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/business/MultiVendorCart.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/business/OrderTimeline.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/business/ProductCustomization.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/business/QuickCommerceMarketing.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/customer/SearchBar.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/kam/VendorPerformanceAnalytics.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/seller/AnalyticsChart.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/seller/BulkEditModal.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/seller/ComplianceModal.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/seller/CrossListingModal.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/seller/EditProductModal.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/seller/ExportReportModal.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/seller/InventoryTable.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/seller/OrderFiltersModal.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/seller/StockManagementModal.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/seller/VendorOnboardingModal.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/seller/VendorRewardsModal.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/shared/UnifiedDashboard.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/ui/ProductPreview.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/advanced-filters.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/analytics-integration.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/bulk-operations.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/button.tsx
- **button-text-overflow** (medium): Button text may overflow on mobile - consider responsive text or truncation

#### src/components/ui/caching-system.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/ui/carousel.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/component-registry.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/data-virtualization.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/ui/delivery-estimate.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/ui/dropdown-menu.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/error-boundary.tsx
- **code-block-overflow** (medium): Code blocks need overflow-x-auto to prevent horizontal scroll

#### src/components/ui/export-system.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/file-upload.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/footer.tsx
- **url-overflow** (medium): Long URLs may break layout - add break-all or break-words class

#### src/components/ui/global-search.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/infinite-scroll.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/location-selector.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/mobile-bleeding-fix.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/modern-cart.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/navigation-indicator.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/recently-viewed.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/segmented-button.tsx
- **button-text-overflow** (medium): Button text may overflow on mobile - consider responsive text or truncation

#### src/components/ui/select.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/status-indicator.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/components/ui/table.tsx
- **table-horizontal-scroll** (high): Table will cause horizontal scroll on mobile - needs overflow-x-auto wrapper

#### src/components/ui/unified-business-system.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/unified-cart.tsx
- **export-button-hidden** (critical): Export buttons may be hidden by overflow hidden on mobile

#### src/components/ui/unified-checkout-flow.tsx
- **export-button-hidden** (critical): Export buttons may be hidden by overflow hidden on mobile

#### src/components/ui/unified-checkout-flow.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/components/ui/vendor-carousel.tsx
- **button-text-overflow** (medium): Button text may overflow on mobile - consider responsive text or truncation

#### src/components/ui/wishlist-button.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/admin/Analytics.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/admin/Audit.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/admin/Content.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/admin/DisputeEscalations.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/admin/Finances.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/admin/KAMManagement.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/admin/Orders.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/admin/PlatformConfig.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/admin/System.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/admin/Users.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/admin/VendorManagement.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/Account.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/customer/BecomeVendor.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/BulkOrders.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/Cart.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/customer/Checkout.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/DeveloperAPI.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/customer/DeveloperAPI.tsx
- **url-overflow** (medium): Long URLs may break layout - add break-all or break-words class\n- **code-block-overflow** (medium): Code blocks need overflow-x-auto to prevent horizontal scroll

#### src/pages/customer/Home.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/Orders.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/Press.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/customer/Product.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/Products.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/Search.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/VendorStore.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/Vendors.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/customer/Wishlist.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/kam/Analytics.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/kam/Communications.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/kam/Contracts.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/kam/Disputes.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/kam/Onboarding.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/kam/Performance.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/kam/Portfolio.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/kam/Reports.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/kam/Settings.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/seller/Account.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/seller/Customers.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/seller/DashboardEnhanced.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/seller/Earnings.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/seller/Inventory.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/seller/Onboarding.tsx
- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/seller/Pricing.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/seller/Products.tsx
- **export-button-hidden** (critical): Export buttons may be hidden by overflow hidden on mobile

#### src/pages/seller/Products.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile\n- **dropdown-overflow** (medium): Dropdown menus may extend beyond viewport on mobile

#### src/pages/seller/Reports.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/seller/Settings.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile

#### src/pages/seller/Support.tsx
- **date-picker-overflow** (medium): Date picker may extend beyond viewport on mobile



## 🔧 Pre-Backend Integration Audit

### API Contract Definition
✅ API contract definition is ready

### Mock API Setup
✅ Mock API setup is ready

### Data Layer Architecture
✅ Data layer architecture is ready

### Frontend Integration
✅ Frontend integration is ready

### Performance Optimization
✅ Performance optimization is ready

### Error Handling
✅ Error handling is ready

### Security Measures
✅ Security measures are ready

### Testing Infrastructure
✅ Testing infrastructure is ready

## 🎯 Priority Recommendations

### Critical Issues (Fix Immediately)

- Address 3 critical mobile overflow issues
- Fix export button accessibility problems
- Resolve table responsiveness issues


### High Priority Issues (Next Sprint)

- Resolve 1777 high priority DLS compliance issues
- Implement missing API contracts and data layer architecture
- Add error boundaries and security measures


### Medium Priority Issues (Future Sprints)

- Address 317 medium priority issues
- Implement performance optimizations
- Add comprehensive testing infrastructure


## 🚀 Next Steps

### Immediate Actions
1. **Fix Critical Mobile Issues**: Address export button and table overflow problems
2. **DLS Compliance**: Remove hardcoded styles and implement proper DLS usage
3. **Mobile Optimization**: Ensure all components are mobile-first compliant

### Short-term Goals
1. **API Integration**: Set up proper API contracts and mock data
2. **State Management**: Implement comprehensive state management architecture
3. **Error Handling**: Add error boundaries and comprehensive error handling

### Long-term Goals
1. **Performance**: Implement caching strategies and offline support
2. **Testing**: Set up comprehensive testing infrastructure
3. **Security**: Implement all security measures and best practices

## 📊 Audit Summary

### Overall Health Score
- **DLS Compliance**: ⚠️ Needs Improvement
- **Mobile Optimization**: ⚠️ Needs Improvement
- **Backend Integration Readiness**: ✅ Ready

### Production Readiness
❌ **NOT READY** - Critical issues must be resolved first

---

**Audit Completed**: 2025-09-27T07:14:15.659Z  
**Total Files Scanned**: 191  
**Issues Identified**: 2100  
**Next Review**: Recommended in 2 weeks
