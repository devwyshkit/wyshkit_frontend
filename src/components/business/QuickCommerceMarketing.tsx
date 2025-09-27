import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HorizontalScroll } from '@/components/ui/horizontal-scroll';
import { 
  Clock, 
  Zap, 
  Gift, 
  Percent, 
  Truck, 
  Star,
  Bell,
  Sparkles,
  Target,
  TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Quick Commerce Marketing Components - Swiggy/Zomato Pattern for Gifting
// Flash sales, time-sensitive offers, quick delivery promises

interface FlashSale {
  id: string;
  title: string;
  subtitle: string;
  discount: string;
  timeLeft: string;
  originalPrice: number;
  salePrice: number;
  image: string;
  category: string;
  vendorsCount: number;
}

interface QuickCommerceMarketingProps {
  className?: string;
}

export const QuickCommerceMarketing = ({ className }: QuickCommerceMarketingProps) => {
  const flashSales: FlashSale[] = [
    {
      id: "birthday-flash",
      title: "Birthday Flash Sale",
      subtitle: "Surprise someone today",
      discount: "40% OFF",
      timeLeft: "2h 35m",
      originalPrice: 599,
      salePrice: 359,
      image: "/placeholder.svg",
      category: "Birthday",
      vendorsCount: 25
    },
    {
      id: "corporate-mega",
      title: "Corporate Mega Deal",
      subtitle: "Bulk orders special",
      discount: "₹500 OFF",
      timeLeft: "5h 12m",
      originalPrice: 2999,
      salePrice: 2499,
      image: "/placeholder.svg", 
      category: "Corporate",
      vendorsCount: 45
    },
    {
      id: "custom-express",
      title: "Express Customization",
      subtitle: "Same day delivery",
      discount: "FREE Design",
      timeLeft: "1h 45m",
      originalPrice: 1299,
      salePrice: 1299,
      image: "/placeholder.svg",
      category: "Custom",
      vendorsCount: 15
    }
  ];

  return (
    <div className={cn("space-y-6 mobile-container-fix", className)}>
      {/* Quick Delivery Promise Banner */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 rounded-lg p-4 mx-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-primary">40-min Delivery</p>
              <p className="text-xs text-muted-foreground">Order before 6 PM for same-day delivery</p>
            </div>
          </div>
          <Badge variant="outline" className="border-primary text-primary">
            <Clock className="h-3 w-3 mr-1" />
            Express
          </Badge>
        </div>
      </div>

      {/* Flash Sales Carousel */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold">Flash Sales</h2>
            <Badge variant="destructive" className="text-xs animate-pulse">
              LIVE
            </Badge>
          </div>
          <Button variant="ghost" size="sm" className="text-primary">
            View All
          </Button>
        </div>

        <HorizontalScroll 
          cardType="product"
          gap="md"
          paddingX="md"
          snapAlign="start"
          className="pb-4"
        >
          {flashSales?.map((sale) => (
            <Card key={sale.id} className="w-64 border-0 shadow-md bg-card overflow-hidden group cursor-pointer hover:shadow-lg transition-all duration-200 h-fit">
              <CardContent className="p-0">
                {/* Flash Sale Image with Clean Overlay */}
                <div className="relative h-32 bg-gradient-to-br from-primary/20 to-primary/10">
                  <img 
                    src={sale.image} 
                    alt={sale.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Single Primary Badge - Top Left (Industry Standard) */}
                  <div className="absolute top-2 left-2 z-10">
                    <div className="bg-destructive text-destructive-foreground px-2 py-1 rounded-md shadow-sm">
                      <div className="flex items-center gap-1">
                        <span className="text-xs font-bold">{sale.discount}</span>
                        <div className="w-px h-2 bg-destructive-foreground/30" />
                        <Clock className="h-2.5 w-2.5" />
                        <span className="text-xs font-medium">{sale.timeLeft}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Category Badge - Bottom Left (Subtle) */}
                  <div className="absolute bottom-3 left-3 z-10">
                    <div className="bg-background/90 backdrop-blur-sm text-primary px-2 py-1 rounded-md text-xs font-medium border border-primary/20">
                      {sale.category}
                    </div>
                  </div>
                </div>

                {/* Sale Details - Clean Layout */}
                <div className="p-4 space-y-3">
                  {/* Title & Subtitle */}
                  <div className="space-y-1">
                    <h3 className="font-semibold leading-tight text-sm line-clamp-1">{sale.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">{sale.subtitle}</p>
                  </div>

                  {/* Price Section - Clean */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-primary">₹{sale.salePrice.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground line-through">₹{sale.originalPrice.toLocaleString()}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {sale.vendorsCount} vendors
                    </div>
                  </div>

                  {/* Action Button - Full Width */}
                  <Button size="sm" className="w-full h-9 text-sm font-medium">
                    <Gift className="h-4 w-4 mr-2" />
                    Shop Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </HorizontalScroll>
      </div>

      {/* Quick Commerce Features Strip */}
      <div className="bg-muted/30 py-4">
        <HorizontalScroll 
          cardType="category"
          gap="sm"
          paddingX="md"
          showIndicators={false}
        >
          {[
            { icon: Zap, text: "40-min Delivery", subtext: "Express gifting" },
            { icon: Percent, text: "Live Offers", subtext: "Update every hour" },
            { icon: Star, text: "Preview Before", subtext: "100% satisfaction" },
            { icon: Target, text: "Same Day Custom", subtext: "Rush orders available" },
            { icon: TrendingUp, text: "Price Match", subtext: "Lowest prices guaranteed" }
          ].map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center min-w-[100px] p-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-xs font-medium">{feature.text}</p>
              <p className="text-xs text-muted-foreground">{feature.subtext}</p>
            </div>
          ))}
        </HorizontalScroll>
      </div>

      {/* Notification Strip for Live Updates */}
      <div className="mx-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-center gap-3">
          <Bell className="h-4 w-4 text-primary animate-bounce" />
          <div className="flex-1">
            <p className="text-sm font-medium">
              <span className="text-primary">12 people</span> are viewing birthday gifts right now
            </p>
          </div>
          <Button variant="ghost" size="sm" className="text-primary text-xs">
            View Live
          </Button>
        </div>
      </div>
    </div>
  );
};