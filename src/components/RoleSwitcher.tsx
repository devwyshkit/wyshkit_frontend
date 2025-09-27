import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { UserRole } from "@/utils/roleUtils";
import { User, Shield, Store, Target } from "lucide-react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface RoleOption {
  role: UserRole;
  title: string;
  description: string;
  icon: React.ReactNode;
  badge?: string;
  path: string;
}

const RoleSwitcher = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const roleOptions: RoleOption[] = [
    {
      role: 'customer',
      title: 'Customer Portal',
      description: 'Browse and order gifts',
      icon: <User className="h-6 w-6" />,
      path: '/'
    },
    {
      role: 'seller',
      title: 'Seller Central',
      description: 'Manage your business',
      icon: <Store className="h-6 w-6" />,
      badge: 'B2C Mobile-First',
      path: '/seller/dashboard'
    },
    {
      role: 'kam',
      title: 'KAM Dashboard',
      description: 'Vendor relationship management',
      icon: <Target className="h-6 w-6" />,
      badge: 'Preview Mode',
      path: '/kam/dashboard'
    },
    {
      role: 'admin',
      title: 'Admin Panel',
      description: 'Platform management',
      icon: <Shield className="h-6 w-6" />,
      badge: 'Preview Mode',
      path: '/admin/dashboard'
    }
  ];

  const handleRoleSwitch = (role: UserRole, path: string) => {
    // In a real app, this would update the user's role in the auth context
    // For preview purposes, we'll just navigate to the role's dashboard
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-background p-4 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Wyshkit Platform Access</h1>
          <p className="text-muted-foreground">Choose your role to access the platform</p>
          {user && (
            <p className="text-sm text-primary mt-2">Currently logged in as: {user.name}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roleOptions?.map((option) => (
            <Card 
              key={option.role} 
              className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-primary/50"
              onClick={() => handleRoleSwitch(option.role, option.path)}
            >
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  {option.icon}
                </div>
                <CardTitle className="flex items-center justify-center gap-2">
                  {option.title}
                  {option.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {option.badge}
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription>{option.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full" 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRoleSwitch(option.role, option.path);
                  }}
                >
                  Access {option.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            This is a preview interface. In production, roles are assigned based on your account type.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSwitcher;