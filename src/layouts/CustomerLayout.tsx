import { Outlet } from "react-router-dom";
import { BottomAppBar, BottomAppBarItem } from "@/components/ui/bottom-app-bar";
import { TopAppBar } from "@/components/ui/top-app-bar";
import { FloatingCart } from "@/components/ui/floating-cart";
import { LocationSelector } from "@/components/ui/location-selector";
import { Footer } from "@/components/ui/footer";
import { Home, Search, ShoppingBag, Heart, User } from "lucide-react";
import { useIsMobile, useDeviceType } from "@/hooks/use-mobile";
import { useNavigate, useLocation as useRouterLocation } from "react-router-dom";
import { useLocation } from "@/hooks/useLocation";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Import LocationInfo type
interface LocationInfo {
  city: string;
  deliveryTime: string;
  displayText: string;
}

// Mobile-first customer layout following WYSHKIT specification
// ONE ACTION, ONE LOCATION principle with bottom navigation for mobile
export default function CustomerLayout() {
  const isMobile = useIsMobile();
  const deviceType = useDeviceType();
  const navigate = useNavigate();
  const routerLocation = useRouterLocation();
  const { location, updateLocation } = useLocation();
  
  
  const handleLogoClick = () => {
    navigate('/');
  };


  const handleLocationChange = (locationInfo: LocationInfo) => {
    updateLocation(locationInfo.city);
  };

  const navigationItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Search, label: "Search", href: "/search" },
    { icon: ShoppingBag, label: "Cart", href: "/cart" },
    { icon: Heart, label: "Saved", href: "/saved" },
    { icon: User, label: "Account", href: "/account" }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Mobile-first top header - minimal, location focused */}
        <TopAppBar 
        position="sticky"
        leading={
          <div className="flex items-center gap-3">
            <img 
              src="/wyshkit-customer-logo.png" 
              alt="Wyshkit" 
              className="h-8 w-auto"
            />
          </div>
        }
        trailing={
          <LocationSelector 
            currentLocation={location}
            onLocationChange={handleLocationChange}
          />
        }
        className="border-b border-border/50 z-app-bar"
      />

      {/* Main content with proper padding for mobile */}
        <main className="flex-1 pb-20 md:pb-4 mobile-container-fix">
          <Outlet />
        </main>

      {/* Footer - Desktop and Tablet Only */}
      {deviceType === 'desktop' && <Footer />}

      {/* Bottom navigation for mobile - Primary navigation */}
      {isMobile && (
        <BottomAppBar className="border-t border-border/50 bg-card/95 backdrop-blur-md fixed bottom-0 left-0 right-0 z-bottom-bar">
          {navigationItems?.map((item) => (
            <BottomAppBarItem
              key={item.href}
              active={routerLocation.pathname === item.href}
              icon={<item.icon className="h-5 w-5" />}
              label={item.label}
              onClick={() => navigate(item.href)}
            />
          ))}
        </BottomAppBar>
      )}

      {/* Floating cart - Above bottom navigation */}
      <FloatingCart className="fixed bottom-24 right-4 z-floating-cart md:bottom-4" />
    </div>
  );
}