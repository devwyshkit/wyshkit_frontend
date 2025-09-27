import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, AlertTriangle, Shield } from 'lucide-react';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
export const SecurityAuditSummary = () => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  const securityChecks = [
    {
      id: 'auth-context',
      title: 'Single Auth Context',
      status: 'fixed',
      description: 'Removed duplicate AuthProvider in BusinessLayout'
    },
    {
      id: 'customer-protection',
      title: 'Customer Route Protection',
      status: 'fixed',
      description: 'Added authentication guards for sensitive customer routes'
    },
    {
      id: 'session-management',
      title: 'Unified Session Management',
      status: 'fixed',
      description: 'Extended session management to all user roles'
    },
    {
      id: 'role-based-navigation',
      title: 'Centralized Role Navigation',
      status: 'fixed',
      description: 'Created unified role-based navigation system'
    },
    {
      id: 'role-utilities',
      title: 'Role Validation Utilities',
      status: 'fixed',
      description: 'Added comprehensive role checking and permission system'
    },
    {
      id: 'notification-segregation',
      title: 'Role-Based Notifications',
      status: 'fixed',
      description: 'Properly segregated notifications by user role'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'fixed':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-warning" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'fixed':
        return 'bg-success/10 text-success';
      case 'warning':
        return 'bg-warning/10 text-warning';
      case 'error':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto mt-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          Security Audit Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Current User Status */}
        <div className="p-4 bg-primary/10 rounded-lg">
          <h3 className="font-semibold mb-2">Current Authentication Status</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <strong>Authenticated:</strong> {isAuthenticated ? 'Yes' : 'No'}
            </div>
            <div>
              <strong>User Role:</strong> {user?.role || 'None'}
            </div>
            <div>
              <strong>Current Route:</strong> {location.pathname}
            </div>
            <div>
              <strong>User ID:</strong> {user?.id || 'None'}
            </div>
          </div>
        </div>

        {/* Security Fixes */}
        <div>
          <h3 className="font-semibold mb-4">Implemented Security Fixes</h3>
          <div className="space-y-3">
            {securityChecks?.map((check) => (
              <div key={check.id} className="flex items-start gap-3 p-3 border rounded-lg">
                {getStatusIcon(check.status)}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{check.title}</span>
                    <Badge className={getStatusColor(check.status)}>
                      {check.status?.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{check.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold text-success">
              {securityChecks?.filter(c => c.status === 'fixed').length}
            </div>
            <div className="text-sm text-muted-foreground">Fixed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">
              {securityChecks?.filter(c => c.status === 'warning').length}
            </div>
            <div className="text-sm text-muted-foreground">Warnings</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-destructive">
              {securityChecks?.filter(c => c.status === 'error').length}
            </div>
            <div className="text-sm text-muted-foreground">Critical</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};