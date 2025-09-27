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
  Users, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Phone,
  MessageSquare,
  TrendingUp,
  FileText,
  Target,
  DollarSign
} from 'lucide-react';

// Mobile-First KAM Dashboard using Customer UI DLS
const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  // KAM Performance Stats
  const kamStats = [
    {
      title: 'Active Vendors',
      value: '24',
      icon: Users,
      trend: { direction: 'up' as const, value: '+3' },
      status: 'success' as const,
      description: 'Vendors this month'
    },
    {
      title: 'Pending Tasks',
      value: '12',
      icon: Clock,
      trend: { direction: 'down' as const, value: '-5' },
      status: 'warning' as const,
      description: 'Tasks to complete'
    },
    {
      title: 'Revenue Target',
      value: '85%',
      icon: Target,
      trend: { direction: 'up' as const, value: '+12%' },
      status: 'success' as const,
      description: 'Monthly target'
    },
    {
      title: 'Avg Response',
      value: '2.4h',
      icon: MessageSquare,
      trend: { direction: 'stable' as const, value: '0%' },
      status: 'info' as const,
      description: 'Response time'
    }
  ];

  // Priority Tasks
  const pendingTasks = [
    {
      id: 't1',
      title: 'Vendor Onboarding - ABC Corp',
      subtitle: 'Documentation pending',
      status: 'pending' as const,
      timeAgo: '1h ago',
      priority: 'high' as const,
      description: 'Complete vendor verification process'
    },
    {
      id: 't2',
      title: 'Contract Renewal - XYZ Ltd',
      subtitle: 'Expires in 5 days',
      status: 'pending' as const,
      timeAgo: '2h ago',
      priority: 'high' as const,
      description: 'Renewal terms discussion needed'
    },
    {
      id: 't3',
      title: 'Performance Review - DEF Inc',
      subtitle: 'Monthly review due',
      status: 'pending' as const,
      timeAgo: '4h ago',
      priority: 'medium' as const,
      description: 'Review vendor performance metrics'
    }
  ];

  // Top Vendors
  const topVendors = [
    {
      id: 'v1',
      name: 'ABC Corporation',
      business: 'Corporate Gifts',
      location: 'Mumbai, MH',
      rating: 4.8,
      status: 'active' as const,
      sales: 125000,
      orders: 45,
      avatar: '/placeholder.svg'
    },
    {
      id: 'v2',
      name: 'XYZ Enterprises',
      business: 'Custom Merchandise',
      location: 'Delhi, DL',
      rating: 4.6,
      status: 'active' as const,
      sales: 98000,
      orders: 32,
      avatar: '/placeholder.svg'
    },
    {
      id: 'v3',
      name: 'DEF Industries',
      business: 'Promotional Items',
      location: 'Bangalore, KA',
      rating: 4.9,
      status: 'active' as const,
      sales: 156000,
      orders: 58,
      avatar: '/placeholder.svg'
    }
  ];

  const handleTaskAction = (taskId: string, action: string) => {
    // TODO: Implement task action functionality
    // Handle task actions
  };

  const handleViewTask = (taskId: string) => {
    // TODO: Implement view task functionality
    // Navigate to task details
  };

  const handleVendorAction = (vendorId: string, action: string) => {
    // TODO: Implement vendor action functionality
    // Handle vendor actions
  };

  const handleViewVendor = (vendorId: string) => {
    navigate(`/kam/vendors/${vendorId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <BusinessActionBar
        title="KAM Dashboard"
        subtitle="Manage vendor relationships and track performance"
        actions={
          <BusinessSearch
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={(query) => {
            // TODO: Implement KAM search functionality
          }}
            role="kam"
            className="max-w-md"
          />
        }
      />

      {/* KAM Performance Stats */}
      <section>
        <BusinessSectionHeader
          title="Performance Overview"
          subtitle="Key metrics for vendor management"
        />
        <BusinessGrid columns={{ mobile: 2, tablet: 2, desktop: 4 }} gap="md">
          {kamStats?.map((stat, index) => (
            <BusinessStatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              trend={stat.trend}
              status={stat.status}
              description={stat.description}
              role="kam"
              onClick={() => {
            // TODO: Implement view details functionality
          }}
            />
          ))}
        </BusinessGrid>
      </section>

      {/* Priority Tasks */}
      <section>
        <BusinessSectionHeader
          title="Priority Tasks"
          subtitle="Tasks requiring immediate attention"
          action={
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => {
            // TODO: Implement view all tasks functionality
          }}
            >
              View All
            </Button>
          }
        />
        <BusinessGrid columns={{ mobile: 1, tablet: 1, desktop: 1 }} gap="md">
          {pendingTasks?.map((task) => (
            <BusinessOrderCard
              key={task.id}
              id={task.id}
              title={task.title}
              subtitle={task.subtitle}
              status={task.status}
              timeAgo={task.timeAgo}
              priority={task.priority}
              description={task.description}
              role="kam"
              onViewDetails={handleViewTask}
              onAction={handleTaskAction}
            />
          ))}
        </BusinessGrid>
      </section>

      {/* Top Vendors */}
      <section>
        <BusinessSectionHeader
          title="Top Performing Vendors"
          subtitle="Your best performing vendor partners"
          action={
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => navigate('/kam/vendors')}
            >
              View All
            </Button>
          }
        />
        <BusinessGrid columns={{ mobile: 1, tablet: 2, desktop: 3 }} gap="md">
          {topVendors?.map((vendor) => (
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
              role="kam"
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
          subtitle="Common tasks and shortcuts"
        />
        <BusinessGrid columns={{ mobile: 2, tablet: 3, desktop: 4 }} gap="md">
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/kam/vendors')}
          >
            <Users className="h-6 w-6" />
            <span className="text-sm">Manage Vendors</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/kam/targets')}
          >
            <Target className="h-6 w-6" />
            <span className="text-sm">Set Targets</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/kam/analytics')}
          >
            <TrendingUp className="h-6 w-6" />
            <span className="text-sm">Analytics</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col gap-2"
            onClick={() => navigate('/kam/settings')}
          >
            <AlertTriangle className="h-6 w-6" />
            <span className="text-sm">Settings</span>
          </Button>
        </BusinessGrid>
      </section>
    </div>
  );
};

export default Dashboard;