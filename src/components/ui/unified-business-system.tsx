import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './card';
import { Button } from './button';
import { Badge } from './badge';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';
import { Input } from './input';
import { GlobalSearch } from './global-search';
import { DataTable } from './data-table';
import { StatusBadge } from './status-badge';
import { StatusChip } from './status-chip';
import { Skeleton } from './skeleton';
import { Separator } from './separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './dropdown-menu';
import { cn } from '@/lib/utils';
import { getInitials, safeString, safeNumber } from '@/utils/safe-operations';
import { 
  LucideIcon, 
  TrendingUp, 
  TrendingDown, 
  Star, 
  Phone, 
  MessageSquare, 
  Eye, 
  MoreVertical, 
  AlertCircle, 
  Package,
  Clock,
  DollarSign,
  Users,
  ShoppingBag,
  BarChart3,
  Target,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  Search,
  Filter,
  Download,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';

// ============================================================================
// UNIFIED BUSINESS SYSTEM - Leveraging Customer UI Components
// Following best product team practices for consistency and mobile-first design
// ============================================================================

// Business Stats Card - Following Customer UI Card patterns
interface BusinessStatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    direction: 'up' | 'down' | 'stable';
    value: string;
  };
  status?: 'success' | 'warning' | 'error' | 'info';
  description?: string;
  role: 'seller' | 'kam' | 'admin';
  className?: string;
  onClick?: () => void;
}

export const BusinessStatsCard = ({
  title,
  value,
  icon: Icon,
  trend,
  status = 'info',
  description,
  role,
  className,
  onClick
}: BusinessStatsCardProps) => {
  const getStatusColor = () => {
    const colors = {
      success: 'text-success bg-success/10 border-success/20',
      warning: 'text-warning bg-warning/10 border-warning/20',
      error: 'text-destructive bg-destructive/10 border-destructive/20',
      info: 'text-primary bg-primary/10 border-primary/20'
    };
    return colors[status];
  };

  const getRoleColor = () => {
    const colors = {
      seller: 'bg-primary/20 text-primary',
      kam: 'bg-secondary/20 text-secondary',
      admin: 'bg-destructive/20 text-destructive'
    };
    return colors[role];
  };

  return (
    <Card 
      className={cn(
        "group cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-[1.02]",
        "border-0 shadow-sm bg-card",
        className
      )}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <div className={cn("p-2 rounded-lg", getRoleColor())}>
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">{title}</span>
            </div>
            
            <div className="space-y-1">
              <div className="text-2xl font-bold text-foreground">
                {typeof value === 'number' ? value.toLocaleString() : value}
              </div>
              
              {trend && (
                <div className="flex items-center gap-1">
                  {trend.direction === 'up' && <TrendingUp className="h-3 w-3 text-success" />}
                  {trend.direction === 'down' && <TrendingDown className="h-3 w-3 text-destructive" />}
                  {trend.direction === 'stable' && <div className="h-3 w-3 rounded-full bg-muted" />}
                  <span className={cn(
                    "text-xs font-medium",
                    trend.direction === 'up' ? 'text-success' : 
                    trend.direction === 'down' ? 'text-destructive' : 'text-muted-foreground'
                  )}>
                    {trend.value}
                  </span>
                </div>
              )}
              
              {description && (
                <p className="text-xs text-muted-foreground">{description}</p>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Business Order Card - Following Customer UI patterns
interface BusinessOrderCardProps {
  id: string;
  title: string;
  subtitle: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  amount?: number;
  timeAgo: string;
  priority?: 'low' | 'medium' | 'high';
  description?: string;
  role: 'seller' | 'kam' | 'admin';
  className?: string;
  onViewDetails?: (id: string) => void;
  onAction?: (id: string, action: string) => void;
}

export const BusinessOrderCard = ({
  id,
  title,
  subtitle,
  status,
  amount,
  timeAgo,
  priority = 'medium',
  description,
  role,
  className,
  onViewDetails,
  onAction
}: BusinessOrderCardProps) => {
  const getStatusChipStatus = () => {
    const statusMap = {
      pending: 'pending' as const,
      approved: 'confirmed' as const,
      rejected: 'cancelled' as const,
      completed: 'delivered' as const,
      cancelled: 'cancelled' as const
    };
    return statusMap[status];
  };

  const getPriorityColor = () => {
    const colors = {
      low: 'bg-muted text-muted-foreground',
      medium: 'bg-warning/20 text-warning',
      high: 'bg-destructive/20 text-destructive'
    };
    return colors[priority];
  };

  const getStatusIcon = () => {
    const icons = {
      pending: Clock,
      approved: CheckCircle,
      rejected: XCircle,
      completed: CheckCircle,
      cancelled: XCircle
    };
    return icons[status];
  };

  const StatusIcon = getStatusIcon();

  return (
    <Card className={cn(
      "group cursor-pointer transition-all duration-200 hover:shadow-md",
      "border-0 shadow-sm bg-card",
      className
    )}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-sm text-foreground line-clamp-1">{title}</h3>
              <Badge className={cn("text-xs px-2 py-0.5", getPriorityColor())}>
                {priority}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{subtitle}</p>
          </div>
          <Button size="icon" variant="ghost" className="h-6 w-6 opacity-0 group-hover:opacity-100">
            <MoreVertical className="h-3 w-3" />
          </Button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <StatusIcon className="h-3 w-3" />
              <Badge className={cn(
                "text-xs px-2 py-0.5",
                status === 'pending' && "bg-warning/20 text-warning border-warning/20",
                status === 'approved' && "bg-success/20 text-success border-success/20",
                status === 'rejected' && "bg-destructive/20 text-destructive border-destructive/20",
                status === 'completed' && "bg-primary/20 text-primary border-primary/20",
                status === 'cancelled' && "bg-muted text-muted-foreground border-muted"
              )}>
                {status}
              </Badge>
            </div>
            <span className="text-xs text-muted-foreground">{timeAgo}</span>
          </div>

          {amount && (
            <div className="flex items-center gap-1">
              <DollarSign className="h-3 w-3 text-success" />
              <span className="text-sm font-semibold text-foreground">
                ₹{amount.toLocaleString()}
              </span>
            </div>
          )}

          {description && (
            <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
          )}

          <div className="flex gap-2 pt-2">
            <Button 
              size="sm" 
              variant="outline" 
              className="flex-1 h-7 text-xs"
              onClick={() => onViewDetails?.(id)}
            >
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
            {status === 'pending' && (
              <Button 
                size="sm" 
                className="flex-1 h-7 text-xs"
                onClick={() => onAction?.(id, 'approve')}
              >
                <CheckCircle className="h-3 w-3 mr-1" />
                Approve
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Business Vendor Card - Following Customer UI patterns
interface BusinessVendorCardProps {
  id: string;
  name: string;
  business: string;
  location: string;
  rating: number;
  status: 'active' | 'inactive' | 'pending';
  sales?: number;
  orders?: number;
  avatar?: string;
  role: 'seller' | 'kam' | 'admin';
  className?: string;
  onViewDetails?: (id: string) => void;
  onCall?: (id: string) => void;
  onMessage?: (id: string) => void;
}

export const BusinessVendorCard = ({
  id,
  name,
  business,
  location,
  rating,
  status,
  sales,
  orders,
  avatar,
  role,
  className,
  onViewDetails,
  onCall,
  onMessage
}: BusinessVendorCardProps) => {
  const getStatusChipStatus = () => {
    const statusMap = {
      active: 'ready' as const,
      inactive: 'cancelled' as const,
      pending: 'pending' as const
    };
    return statusMap[status];
  };

  return (
    <Card className={cn(
      "group cursor-pointer transition-all duration-200 hover:shadow-md",
      "border-0 shadow-sm bg-card",
      className
    )}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback className="bg-muted">
              {getInitials(name)}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-sm text-foreground truncate">{safeString(name, 'Unknown')}</h3>
              <Badge className={cn(
                "text-xs px-2 py-0.5",
                status === 'active' && "bg-success/20 text-success border-success/20",
                status === 'inactive' && "bg-muted text-muted-foreground border-muted",
                status === 'pending' && "bg-warning/20 text-warning border-warning/20"
              )}>
                {status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground truncate">{safeString(business, 'No business info')}</p>
            <p className="text-xs text-muted-foreground truncate">{safeString(location, 'No location')}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-accent text-accent" />
              <span className="text-sm font-medium">{safeNumber(rating).toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              {sales && <span>{safeNumber(sales).toLocaleString()} sales</span>}
              {orders && <span>{safeNumber(orders)} orders</span>}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button 
              size="sm" 
              variant="outline" 
              className="flex-1 h-7 text-xs"
              onClick={() => onViewDetails?.(id)}
            >
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className="h-7 w-7 p-0"
              onClick={() => onCall?.(id)}
            >
              <Phone className="h-3 w-3" />
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className="h-7 w-7 p-0"
              onClick={() => onMessage?.(id)}
            >
              <MessageSquare className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Business Search Component - Leveraging Customer UI GlobalSearch
interface BusinessSearchProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (query: string) => void;
  placeholder?: string;
  role: 'seller' | 'kam' | 'admin';
  className?: string;
}

export const BusinessSearch = ({
  value,
  onChange,
  onSearch,
  placeholder,
  role,
  className
}: BusinessSearchProps) => {
  const getRolePlaceholder = () => {
    const placeholders = {
      seller: "Search products, orders, customers...",
      kam: "Search vendors, tasks, disputes...",
      admin: "Search users, reports, settings..."
    };
    return placeholders[role];
  };

  return (
    <GlobalSearch
      value={value}
      onChange={onChange}
      onSearch={onSearch}
      placeholder={placeholder || getRolePlaceholder()}
      context={role}
      variant="business"
      features={["voice", "recent"]}
      className={className}
    />
  );
};

// Business Grid Container - Following Customer UI patterns
interface BusinessGridProps {
  children: React.ReactNode;
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BusinessGrid = ({
  children,
  columns = { mobile: 1, tablet: 2, desktop: 3 },
  gap = 'md',
  className
}: BusinessGridProps) => {
  const getGapClass = () => {
    const gaps = {
      sm: 'gap-2',
      md: 'gap-4',
      lg: 'gap-6'
    };
    return gaps[gap];
  };

  const getGridClass = () => {
    return `grid grid-cols-${columns.mobile} md:grid-cols-${columns.tablet} lg:grid-cols-${columns.desktop}`;
  };

  return (
    <div className={cn(getGridClass(), getGapClass(), className)}>
      {children}
    </div>
  );
};

// Business Section Header - Following Customer UI patterns
interface BusinessSectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export const BusinessSectionHeader = ({
  title,
  subtitle,
  action,
  className
}: BusinessSectionHeaderProps) => {
  return (
    <div className={cn("flex items-center justify-between mb-4", className)}>
      <div>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        {subtitle && (
          <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};

// Business Data Table - Leveraging Customer UI DataTable
interface BusinessDataTableProps<TData, TValue> {
  columns: any[];
  data: TData[];
  searchKey?: string;
  searchPlaceholder?: string;
  onRowSelectionChange?: (selectedRows: TData[]) => void;
  role: 'seller' | 'kam' | 'admin';
  features?: ('bulk-actions' | 'export' | 'analytics' | 'advanced-filters')[];
  className?: string;
}

export const BusinessDataTable = <TData, TValue>({
  columns,
  data,
  searchKey,
  searchPlaceholder,
  onRowSelectionChange,
  role,
  features = ['bulk-actions', 'export'],
  className
}: BusinessDataTableProps<TData, TValue>) => {
  const getRolePlaceholder = () => {
    const placeholders = {
      seller: "Search orders, customers, products...",
      kam: "Search vendors, tasks, disputes...",
      admin: "Search users, reports, settings..."
    };
    return placeholders[role];
  };

  return (
    <div className={cn("space-y-4", className)}>
      <DataTable
        columns={columns}
        data={data}
        searchKey={searchKey}
        searchPlaceholder={searchPlaceholder || getRolePlaceholder()}
        onRowSelectionChange={onRowSelectionChange}
      />
    </div>
  );
};

// Business Action Bar - Following Customer UI patterns
interface BusinessActionBarProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}

export const BusinessActionBar = ({
  title,
  subtitle,
  actions,
  className
}: BusinessActionBarProps) => {
  return (
    <div className={cn("flex items-center justify-between mb-6", className)}>
      <div>
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        {subtitle && (
          <p className="text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
};

// Business Loading Skeleton - Following Customer UI patterns
interface BusinessLoadingSkeletonProps {
  variant?: 'card' | 'list' | 'grid';
  count?: number;
  className?: string;
}

export const BusinessLoadingSkeleton = ({
  variant = 'card',
  count = 6,
  className
}: BusinessLoadingSkeletonProps) => {
  if (variant === 'list') {
    return (
      <div className={cn("space-y-4", className)}>
        {[...Array(count)].map((_, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-full max-w-[250px] sm:w-[250px]" />
                <Skeleton className="h-4 w-full max-w-[200px] sm:w-[200px]" />
              </div>
              <Skeleton className="h-8 w-20" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (variant === 'grid') {
    return (
      <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", className)}>
        {[...Array(count)].map((_, index) => (
          <Card key={index} className="p-4">
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  // Default card variant
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", className)}>
      {[...Array(count)].map((_, index) => (
        <Card key={index} className="p-4">
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <div className="flex gap-2">
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-8 w-16" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
