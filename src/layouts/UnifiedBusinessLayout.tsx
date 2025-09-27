import * as React from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { TopAppBar } from "@/components/ui/top-app-bar";
import { BottomAppBar, BottomAppBarItem } from "@/components/ui/bottom-app-bar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useIsMobile, useDeviceType } from "@/hooks/use-mobile";
import { Toaster } from "@/components/ui/toaster";
import { MobileBleedingFix } from "@/components/ui/mobile-bleeding-fix";
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  BarChart3, 
  Settings,
  Users,
  Store,
  DollarSign,
  AlertTriangle,
  Target,
  Phone,
  Search,
  Bell,
  Menu,
  User,
  TrendingUp,
  FileText,
  Shield,
  MessageSquare
} from "lucide-react";

interface UnifiedBusinessLayoutProps {
  role: "seller" | "admin" | "kam";
}

// Role-specific branding and navigation
const getRoleConfig = (role: "seller" | "admin" | "kam") => {
  const configs = {
    seller: {
      title: "Seller Central",
      subtitle: "Manage your business",
      logo: "/wyshkit-seller-logo.png",
      primaryColor: "bg-primary",
      navigation: [
        { icon: LayoutDashboard, label: "Dashboard", path: "/seller/dashboard" },
        { icon: Package, label: "Products", path: "/seller/products" },
        { icon: ShoppingBag, label: "Orders", path: "/seller/orders" },
        { icon: BarChart3, label: "Analytics", path: "/seller/analytics" },
        { icon: Settings, label: "Settings", path: "/seller/settings" }
      ]
    },
    kam: {
      title: "KAM Portal",
      subtitle: "Key Account Management",
      logo: "/wyshkit-business-logo.png",
      primaryColor: "bg-secondary",
      navigation: [
        { icon: LayoutDashboard, label: "Dashboard", path: "/kam/dashboard" },
        { icon: Users, label: "Vendors", path: "/kam/vendors" },
        { icon: Target, label: "Targets", path: "/kam/targets" },
        { icon: BarChart3, label: "Analytics", path: "/kam/analytics" },
        { icon: Settings, label: "Settings", path: "/kam/settings" }
      ]
    },
    admin: {
      title: "Admin Panel",
      subtitle: "Platform Management",
      logo: "/wyshkit-business-logo.png",
      primaryColor: "bg-destructive",
      navigation: [
        { icon: LayoutDashboard, label: "Dashboard", path: "/admin/dashboard" },
        { icon: Users, label: "Vendors", path: "/admin/vendor-management" },
        { icon: Users, label: "KAMs", path: "/admin/kam-management" },
        { icon: BarChart3, label: "Analytics", path: "/admin/analytics" },
        { icon: Settings, label: "Platform", path: "/admin/platform-config" }
      ]
    }
  };
  
  return configs[role];
};

export default function UnifiedBusinessLayout({ role }: UnifiedBusinessLayoutProps) {
  const isMobile = useIsMobile();
  const deviceType = useDeviceType();
  const navigate = useNavigate();
  const location = useLocation();
  
  const config = getRoleConfig(role);
  const navigationItems = config.navigation;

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

  // Mobile Layout - Following Customer UI DLS
  if (isMobile) {
    return (
      <>
        <MobileBleedingFix />
        
        {/* Mobile TopAppBar with Business Branding */}
        <TopAppBar 
          variant="medium"
          position="sticky"
          className="bg-card border-b border-border/50 z-app-bar"
          leading={
            <div className="flex items-center gap-3">
              <img 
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
                aria-label={`Go to ${config.title} dashboard`}
              />
              <div>
                <p className="text-sm font-medium text-foreground">{config.title}</p>
                <p className="text-xs text-muted-foreground">{config.subtitle}</p>
              </div>
            </div>
          }
          trailing={
            <div className="flex items-center gap-2">
              <Button size="icon" variant="ghost" className="h-8 w-8 relative">
                <Bell className="h-4 w-4" />
                <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-destructive">3</Badge>
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <User className="h-4 w-4" />
              </Button>
            </div>
          }
        />
        
        <main className="pb-20 px-4 mobile-container-fix min-h-screen">
          <Outlet />
        </main>

        {/* PWA Bottom Navigation - Business Context */}
        <BottomAppBar className="border-t border-border/50 bg-card/95 backdrop-blur-md fixed bottom-0 left-0 right-0 z-bottom-bar">
          {navigationItems?.slice(0, 5).map((item) => (
            <BottomAppBarItem
              key={item.path}
              active={location.pathname === item.path}
              icon={<item.icon className="h-5 w-5" />}
              label={item.label}
              onClick={() => navigate(item.path)}
            />
          ))}
        </BottomAppBar>
        
        <Toaster />
      </>
    );
  }

  // Desktop/Tablet Layout - Clean, no old sidebars
  return (
    <>
      <MobileBleedingFix />
      
      {/* Desktop Header */}
      <header className="h-16 flex items-center border-b border-border bg-card sticky top-0 z-50">
        <div className="flex items-center gap-4 px-6 w-full">
          <div className="flex items-center gap-3">
            <img 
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
              aria-label={`Go to ${config.title} dashboard`}
            />
            <div>
              <p className="text-sm font-medium text-foreground">{config.title}</p>
              <p className="text-xs text-muted-foreground">{config.subtitle}</p>
            </div>
          </div>
          
          <div className="flex-1" />
          
          {/* Desktop Navigation */}
          <nav className="flex items-center gap-1">
            {navigationItems?.map((item) => (
              <Button
                key={item.path}
                variant={location.pathname === item.path ? "default" : "ghost"}
                size="sm"
                onClick={() => navigate(item.path)}
                className="flex items-center gap-2"
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden md:inline">{item.label}</span>
              </Button>
            ))}
          </nav>
          
          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" className="h-8 w-8 relative">
              <Bell className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-destructive">3</Badge>
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="min-h-screen bg-background">
        <div className="p-6 mobile-container-fix">
          <Outlet />
        </div>
      </main>
      
      <Toaster />
    </>
  );
}