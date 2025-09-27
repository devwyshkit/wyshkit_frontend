import { useState } from "react";
import { Button } from "./button";
import { Badge } from "./badge";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { Checkbox } from "./checkbox";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from "./dropdown-menu";
import { 
  MoreHorizontal, 
  Trash2, 
  Edit, 
  Download, 
  Mail, 
  Archive,
  CheckCircle,
  AlertTriangle,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface BulkOperation {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  variant?: "default" | "destructive" | "secondary";
  requiresConfirmation?: boolean;
  confirmationMessage?: string;
}

interface BulkOperationsProps<T> {
  selectedItems: T[];
  totalItems: number;
  onSelectAll: () => void;
  onClearSelection: () => void;
  onBulkAction: (action: string, items: T[]) => void;
  operations: BulkOperation[];
  context?: "seller" | "kam" | "admin";
  className?: string;
}

export function BulkOperations<T>({
  selectedItems,
  totalItems,
  onSelectAll,
  onClearSelection,
  onBulkAction,
  operations,
  context = "seller",
  className
}: BulkOperationsProps<T>) {
  const [showConfirmation, setShowConfirmation] = useState<string | null>(null);

  const getContextStyles = () => {
    const contextStyles = {
      seller: "border-primary/20 bg-primary/5",
      kam: "border-warning/20 bg-warning/5",
      admin: "border-destructive/20 bg-destructive/5"
    };
    return contextStyles[context];
  };

  const handleBulkAction = (operation: BulkOperation) => {
    if (operation.requiresConfirmation) {
      setShowConfirmation(operation.id);
    } else {
      onBulkAction(operation.id, selectedItems);
    }
  };

  const confirmAction = (operation: BulkOperation) => {
    onBulkAction(operation.id, selectedItems);
    setShowConfirmation(null);
  };

  const cancelAction = () => {
    setShowConfirmation(null);
  };

  if (selectedItems?.length === 0) {
    return null;
  }

  return (
    <Card className={cn("border-2", getContextStyles(), className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Checkbox
              checked={selectedItems?.length === totalItems}
              onCheckedChange={(checked) => {
                if (checked) {
                  onSelectAll();
                } else {
                  onClearSelection();
                }
              }}
            />
            <div>
              <CardTitle className="text-lg">
                {selectedItems?.length} of {totalItems} selected
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Choose an action to perform on selected items
              </p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClearSelection}>
            Clear Selection
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-2">
          {operations?.map((operation) => {
            const Icon = operation.icon;
            return (
              <Button
                key={operation.id}
                variant={operation.variant || "outline"}
                size="sm"
                onClick={() => handleBulkAction(operation)}
                className="flex items-center gap-2"
              >
                <Icon className="h-4 w-4" />
                {operation.label}
              </Button>
            );
          })}
        </div>

        {/* Confirmation Dialog */}
        {showConfirmation && (
          <div className="mt-4 p-4 bg-muted/50 rounded-lg border">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-foreground">Confirm Action</h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {operations?.find(op => op.id === showConfirmation)?.confirmationMessage || 
                   "Are you sure you want to perform this action on the selected items?"}
                </p>
                <div className="flex gap-2 mt-3">
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => confirmAction(operations?.find(op => op.id === showConfirmation)!)}
                  >
                    Confirm
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={cancelAction}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Context-specific bulk operations
export const getSellerBulkOperations = (): BulkOperation[] => [
  {
    id: "mark-completed",
    label: "Mark Completed",
    icon: CheckCircle,
    variant: "default"
  },
  {
    id: "send-invoice",
    label: "Send Invoice",
    icon: Mail,
    variant: "default"
  },
  {
    id: "export-orders",
    label: "Export Orders",
    icon: Download,
    variant: "secondary"
  },
  {
    id: "archive-orders",
    label: "Archive Orders",
    icon: Archive,
    variant: "secondary",
    requiresConfirmation: true,
    confirmationMessage: "Are you sure you want to archive these orders? This action cannot be undone."
  }
];

export const getKAMBulkOperations = (): BulkOperation[] => [
  {
    id: "send-message",
    label: "Send Message",
    icon: Mail,
    variant: "default"
  },
  {
    id: "export-vendors",
    label: "Export Vendors",
    icon: Download,
    variant: "secondary"
  },
  {
    id: "update-status",
    label: "Update Status",
    icon: Edit,
    variant: "default"
  },
  {
    id: "archive-vendors",
    label: "Archive Vendors",
    icon: Archive,
    variant: "secondary",
    requiresConfirmation: true,
    confirmationMessage: "Are you sure you want to archive these vendors? This action cannot be undone."
  }
];

export const getAdminBulkOperations = (): BulkOperation[] => [
  {
    id: "suspend-users",
    label: "Suspend Users",
    icon: AlertTriangle,
    variant: "destructive",
    requiresConfirmation: true,
    confirmationMessage: "Are you sure you want to suspend these users? They will lose access to the platform."
  },
  {
    id: "send-notification",
    label: "Send Notification",
    icon: Mail,
    variant: "default"
  },
  {
    id: "export-data",
    label: "Export Data",
    icon: Download,
    variant: "secondary"
  },
  {
    id: "bulk-edit",
    label: "Bulk Edit",
    icon: Edit,
    variant: "default"
  }
];
