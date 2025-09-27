import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { GlobalSearch } from "@/components/ui/global-search";
import { DataTable } from "@/components/ui/data-table";
import { Stepper } from "@/components/ui/stepper";
import { Timeline } from "@/components/ui/timeline";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  BusinessStatsCard, 
  BusinessOrderCard, 
  BusinessSearch,
  BusinessGrid,
  BusinessSectionHeader,
  BusinessActionBar
} from "@/components/ui/unified-business-system";
import { ShoppingBag, TrendingUp, Star, Eye, Plus, AlertCircle, Package, DollarSign, Users, CheckCircle, Clock, AlertTriangle } from "lucide-react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Mobile-First Seller Dashboard using Customer UI DLS
const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // Key Metrics - Following Customer UI DLS patterns
  const metrics = [
    {
      title: 'Total Sales',
      value: '₹1.2M',
      icon: TrendingUp,
      trend: { direction: 'up' as const, value: '+10%' },
      status: 'success' as const,
      description: 'Revenue this month'
    },
    {
      title: 'New Orders',
      value: '250',
      icon: ShoppingBag,
      trend: { direction: 'up' as const, value: '+50' },
      status: 'info' as const,
      description: 'Orders today'
    },
    {
      title: 'Avg Rating',
      value: '4.7',
      icon: Star,
      trend: { direction: 'stable' as const, value: '0%' },
      status: 'success' as const,
      description: 'Overall rating'
    },
    {
      title: 'Products',
      value: '45',
      icon: Package,
      trend: { direction: 'up' as const, value: '+5' },
      status: 'info' as const,
      description: 'Active products'
    }
  ];

  // Urgent Orders - Following Customer UI DLS patterns
  const urgentOrders = [
    {
      id: 'o1',
      title: 'Custom T-Shirts',
      subtitle: 'Client A',
      status: 'pending' as const,
      amount: 15000,
      timeAgo: '2h ago',
      priority: 'high' as const,
      description: 'Urgent order'
    },
    {
      id: 'o2',
      title: 'Birthday Hampers',
      subtitle: 'Client B',
      status: 'approved' as const,
      amount: 8000,
      timeAgo: '1d ago',
      priority: 'medium' as const,
      description: 'Ready for dispatch'
    },
    {
      id: 'o3',
      title: 'Corporate Gifts',
      subtitle: 'Client C',
      status: 'pending' as const,
      amount: 25000,
      timeAgo: '3h ago',
      priority: 'high' as const,
      description: 'Bulk order'
    }
  ];

  const handleOrderAction = (orderId: string, action: string) => {
    console.log(`${action} order:`, orderId);
    // Handle order actions
  };

  const handleViewOrder = (orderId: string) => {
    navigate(`/seller/orders/${orderId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <BusinessActionBar
        title="Seller Dashboard"
        subtitle="Manage your business and track performance"
        actions={
          <BusinessSearch
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={(query) => console.log('Search:', query)}
            role="seller"
            className="max-w-md"
          />
        }
      />

      {/* Key Metrics */}
      <section>
        <BusinessSectionHeader
          title="Performance Overview"
          subtitle="Key metrics for your business"
        />
        <BusinessGrid columns={{ mobile: 2, tablet: 2, desktop: 4 }} gap="md">
          {metrics?.map((metric, index) => (
            <BusinessStatsCard
              key={index}
              title={metric.title}
              value={metric.value}
              icon={metric.icon}
              trend={metric.trend}
              status={metric.status}
              description={metric.description}
              role="seller"
              onClick={() => console.log('View details:', metric.title)}
            />
          ))}
        </BusinessGrid>
      </section>

      {/* Urgent Orders */}
      <section>
        <BusinessSectionHeader
          title="Urgent Orders"
          subtitle="Orders requiring immediate attention"
          action={
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => navigate('/seller/orders')}
            >
              View All
            </Button>
          }
        />
        <BusinessGrid columns={{ mobile: 1, tablet: 1, desktop: 1 }} gap="md">
          {urgentOrders?.map((order) => (
            <BusinessOrderCard
              key={order.id}
              id={order.id}
              title={order.title}
              subtitle={order.subtitle}
              status={order.status}
              amount={order.amount}
              timeAgo={order.timeAgo}
              priority={order.priority}
              description={order.description}
              role="seller"
              onViewDetails={handleViewOrder}
              onAction={handleOrderAction}
            />
          ))}
        </BusinessGrid>
      </section>

      {/* Quick Actions */}
      <section>
        <BusinessSectionHeader
          title="Quick Actions"
          subtitle="Common tasks and shortcuts"
        />
        <BusinessGrid columns={{ mobile: 2, tablet: 3, desktop: 4 }} gap="md">
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/seller/products')}
          >
            <Package className="h-6 w-6" />
            <span className="text-sm">Manage Products</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/seller/orders')}
          >
            <ShoppingBag className="h-6 w-6" />
            <span className="text-sm">View Orders</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/seller/analytics')}
          >
            <TrendingUp className="h-6 w-6" />
            <span className="text-sm">Analytics</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/seller/settings')}
          >
            <AlertCircle className="h-6 w-6" />
            <span className="text-sm">Settings</span>
          </Button>
        </BusinessGrid>
      </section>
    </div>
  );
};

export default Dashboard;