import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
import { 
  BusinessStatsCard, 
  BusinessOrderCard, 
  BusinessVendorCard,
  BusinessSearch,
  BusinessGrid,
  BusinessSectionHeader,
  BusinessActionBar
} from '@/components/ui/unified-business-system';
import { 
  TrendingUp, 
  Users, 
  Store, 
  AlertTriangle,
  CheckCircle,
  DollarSign,
  ShoppingBag,
  Settings,
  BarChart3,
  Activity,
  Shield,
  Globe
} from 'lucide-react';

// Mobile-First Admin Dashboard using Customer UI DLS
const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // Platform Statistics
  const platformStats = [
    {
      title: 'Total Users',
      value: '12.5K',
      icon: Users,
      trend: { direction: 'up' as const, value: '+8%' },
      status: 'success' as const,
      description: 'Active users'
    },
    {
      title: 'Total Vendors',
      value: '1,247',
      icon: Store,
      trend: { direction: 'up' as const, value: '+15' },
      status: 'success' as const,
      description: 'Registered vendors'
    },
    {
      title: 'Platform Revenue',
      value: '₹2.4M',
      icon: DollarSign,
      trend: { direction: 'up' as const, value: '+12%' },
      status: 'success' as const,
      description: 'Monthly revenue'
    },
    {
      title: 'System Health',
      value: '99.9%',
      icon: Activity,
      trend: { direction: 'stable' as const, value: '0%' },
      status: 'success' as const,
      description: 'Uptime'
    }
  ];

  // Critical Alerts
  const criticalAlerts = [
    {
      id: 'a1',
      title: 'High Server Load',
      subtitle: 'Server capacity at 95%',
      status: 'pending' as const,
      timeAgo: '15m ago',
      priority: 'high' as const,
      description: 'Consider scaling server resources'
    },
    {
      id: 'a2',
      title: 'Payment Gateway Issue',
      subtitle: 'Stripe API errors detected',
      status: 'pending' as const,
      timeAgo: '1h ago',
      priority: 'high' as const,
      description: 'Multiple payment failures reported'
    },
    {
      id: 'a3',
      title: 'Vendor Compliance',
      subtitle: '5 vendors pending verification',
      status: 'pending' as const,
      timeAgo: '2h ago',
      priority: 'medium' as const,
      description: 'Vendor documents need review'
    }
  ];

  // Recent Vendors
  const recentVendors = [
    {
      id: 'v1',
      name: 'New Vendor Corp',
      business: 'Corporate Gifts',
      location: 'Mumbai, MH',
      rating: 0,
      status: 'pending' as const,
      sales: 0,
      orders: 0,
      avatar: '/placeholder.svg'
    },
    {
      id: 'v2',
      name: 'ABC Enterprises',
      business: 'Custom Merchandise',
      location: 'Delhi, DL',
      rating: 4.2,
      status: 'active' as const,
      sales: 45000,
      orders: 12,
      avatar: '/placeholder.svg'
    },
    {
      id: 'v3',
      name: 'XYZ Industries',
      business: 'Promotional Items',
      location: 'Bangalore, KA',
      rating: 4.7,
      status: 'active' as const,
      sales: 78000,
      orders: 25,
      avatar: '/placeholder.svg'
    }
  ];

  const handleAlertAction = (alertId: string, action: string) => {
    console.log(`${action} alert:`, alertId);
    // Handle alert actions
  };

  const handleViewAlert = (alertId: string) => {
    console.log('View alert:', alertId);
    // Navigate to alert details
  };

  const handleVendorAction = (vendorId: string, action: string) => {
    console.log(`${action} vendor:`, vendorId);
    // Handle vendor actions
  };

  const handleViewVendor = (vendorId: string) => {
    navigate(`/admin/vendor-management/${vendorId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <BusinessActionBar
        title="Admin Dashboard"
        subtitle="Platform overview and system management"
        actions={
          <BusinessSearch
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={(query) => console.log('Admin search:', query)}
            role="admin"
            className="max-w-md"
          />
        }
      />

      {/* Platform Statistics */}
      <section>
        <BusinessSectionHeader
          title="Platform Overview"
          subtitle="Key platform metrics and statistics"
        />
        <BusinessGrid columns={{ mobile: 2, tablet: 2, desktop: 4 }} gap="md">
          {platformStats?.map((stat, index) => (
            <BusinessStatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              trend={stat.trend}
              status={stat.status}
              description={stat.description}
              role="admin"
              onClick={() => console.log('View details:', stat.title)}
            />
          ))}
        </BusinessGrid>
      </section>

      {/* Critical Alerts */}
      <section>
        <BusinessSectionHeader
          title="Critical Alerts"
          subtitle="System alerts requiring immediate attention"
          action={
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => console.log('View all alerts')}
            >
              View All
            </Button>
          }
        />
        <BusinessGrid columns={{ mobile: 1, tablet: 1, desktop: 1 }} gap="md">
          {criticalAlerts?.map((alert) => (
            <BusinessOrderCard
              key={alert.id}
              id={alert.id}
              title={alert.title}
              subtitle={alert.subtitle}
              status={alert.status}
              timeAgo={alert.timeAgo}
              priority={alert.priority}
              description={alert.description}
              role="admin"
              onViewDetails={handleViewAlert}
              onAction={handleAlertAction}
            />
          ))}
        </BusinessGrid>
      </section>

      {/* Recent Vendors */}
      <section>
        <BusinessSectionHeader
          title="Recent Vendors"
          subtitle="Newly registered and active vendors"
          action={
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => navigate('/admin/vendor-management')}
            >
              View All
            </Button>
          }
        />
        <BusinessGrid columns={{ mobile: 1, tablet: 2, desktop: 3 }} gap="md">
          {recentVendors?.map((vendor) => (
            <BusinessVendorCard
              key={vendor.id}
              id={vendor.id}
              name={vendor.name}
              business={vendor.business}
              location={vendor.location}
              rating={vendor.rating}
              status={vendor.status}
              sales={vendor.sales}
              orders={vendor.orders}
              avatar={vendor.avatar}
              role="admin"
              onViewDetails={handleViewVendor}
              onCall={(id) => handleVendorAction(id, 'call')}
              onMessage={(id) => handleVendorAction(id, 'message')}
            />
          ))}
        </BusinessGrid>
      </section>

      {/* Quick Actions */}
      <section>
        <BusinessSectionHeader
          title="Quick Actions"
          subtitle="Common administrative tasks"
        />
        <BusinessGrid columns={{ mobile: 2, tablet: 3, desktop: 4 }} gap="md">
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/admin/vendor-management')}
          >
            <Users className="h-6 w-6" />
            <span className="text-sm">Manage Vendors</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/admin/kam-management')}
          >
            <Shield className="h-6 w-6" />
            <span className="text-sm">KAM Management</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/admin/analytics')}
          >
            <BarChart3 className="h-6 w-6" />
            <span className="text-sm">Analytics</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/admin/platform-config')}
          >
            <Settings className="h-6 w-6" />
            <span className="text-sm">Platform Config</span>
          </Button>
        </BusinessGrid>
      </section>
    </div>
  );
};

export default Dashboard;