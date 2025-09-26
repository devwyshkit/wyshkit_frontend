
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { ErrorBoundary } from "@/components/ui/error-boundary";
import { LinearProgress } from "@/components/ui/linear-progress";

// Auth Pages - Removed during strategic cleanup
// Will be rebuilt with Supabase integration
import NotFound from "./pages/NotFound";

// Layouts (Not lazy loaded - needed for navigation)  
import UnifiedBusinessLayout from "./layouts/UnifiedBusinessLayout";

// Lazy Loaded Pages - Code Splitting
import * as LazyPages from "./components/LazyRoutes";

const queryClient = new QueryClient();


const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
            {/* Customer Routes - Mobile-First B2C Marketplace */}
            <Route path="/" element={<LazyPages.CustomerLayout />}>
              <Route index element={<LazyPages.Home />} />
              <Route path="search" element={<LazyPages.Search />} />
              <Route path="product/:productId" element={<LazyPages.Product />} />
              <Route path="vendor/:vendorId" element={<LazyPages.VendorStore />} />
              <Route path="cart" element={<LazyPages.Cart />} />
              <Route path="checkout" element={<LazyPages.Checkout />} />
              <Route path="orders" element={<LazyPages.Orders />} />
              <Route path="orders/:orderId" element={<LazyPages.TrackOrder />} />
              <Route path="track" element={<LazyPages.TrackOrder />} />
              <Route path="account" element={<LazyPages.CustomerAccount />} />
              <Route path="saved" element={<LazyPages.Wishlist />} />
              <Route path="bulk-orders" element={<LazyPages.BulkOrders />} />
              <Route path="vendors" element={<LazyPages.Vendors />} />
              <Route path="products/trending" element={<LazyPages.CustomerProducts />} />
              <Route path="returns" element={<LazyPages.Help />} />
              <Route path="size-guide" element={<LazyPages.Help />} />
              <Route path="help" element={<LazyPages.Help />} />
              <Route path="privacy" element={<LazyPages.Help />} />
              <Route path="terms" element={<LazyPages.Help />} />
              <Route path="refund" element={<LazyPages.Help />} />
              <Route path="partnerships" element={<LazyPages.Partnerships />} />
              <Route path="api" element={<LazyPages.DeveloperAPI />} />
              <Route path="press" element={<LazyPages.Press />} />
              <Route path="become-vendor" element={<LazyPages.BecomeVendor />} />
            </Route>
          
          {/* Seller Central Routes */}
          <Route path="/seller" element={<UnifiedBusinessLayout role="seller" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<LazyPages.SellerDashboard />} />
            <Route path="products" element={<LazyPages.Products />} />
            <Route path="orders" element={<LazyPages.SellerOrders />} />
            <Route path="analytics" element={<LazyPages.SellerAnalytics />} />
            <Route path="account" element={<LazyPages.Account />} />
            <Route path="settings" element={<LazyPages.SellerSettings />} />
            <Route path="onboarding" element={<LazyPages.SellerOnboarding />} />
            <Route path="dashboard-enhanced" element={<LazyPages.SellerDashboardEnhanced />} />
          </Route>

          {/* KAM Routes */}
          <Route path="/kam" element={<UnifiedBusinessLayout role="kam" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<LazyPages.KAMDashboard />} />
            <Route path="vendors" element={<LazyPages.KAMVendors />} />
            <Route path="onboarding" element={<LazyPages.KAMOnboarding />} />
            <Route path="disputes" element={<LazyPages.KAMDisputes />} />
            <Route path="analytics" element={<LazyPages.KAMAnalytics />} />
            <Route path="targets" element={<LazyPages.KAMTargets />} />
            <Route path="settings" element={<LazyPages.KAMSettings />} />
            <Route path="dashboard-enhanced" element={<LazyPages.KAMDashboardEnhanced />} />
            {/* Aliases for legacy/mismatched nav paths */}
            <Route path="portfolio" element={<Navigate to="vendors" replace />} />
            <Route path="performance" element={<Navigate to="analytics" replace />} />
            <Route path="contracts" element={<Navigate to="onboarding" replace />} />
            <Route path="reports" element={<Navigate to="analytics" replace />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<UnifiedBusinessLayout role="admin" />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<LazyPages.AdminDashboard />} />
            <Route path="vendor-management" element={<LazyPages.AdminVendorManagement />} />
            <Route path="kam-management" element={<LazyPages.AdminKAMManagement />} />
            <Route path="platform-config" element={<LazyPages.AdminPlatformConfig />} />
            <Route path="dispute-escalations" element={<LazyPages.AdminDisputeEscalations />} />
            <Route path="analytics" element={<LazyPages.AdminAnalytics />} />
            {/* Aliases for legacy/mismatched nav paths */}
            <Route path="vendors" element={<Navigate to="vendor-management" replace />} />
            <Route path="users" element={<Navigate to="kam-management" replace />} />
            <Route path="orders" element={<Navigate to="dashboard" replace />} />
            <Route path="finances" element={<Navigate to="platform-config" replace />} />
            <Route path="disputes" element={<Navigate to="dispute-escalations" replace />} />
          </Route>

          {/* Utility Routes */}
          <Route path="/unauthorized" element={<LazyPages.Unauthorized />} />

          {/* Wildcard Routes for nested navigation */}
          <Route path="/kam/*" element={<Navigate to="/kam/dashboard" replace />} />
          <Route path="/admin/*" element={<Navigate to="/admin/dashboard" replace />} />

            <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
