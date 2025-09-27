import { Timeline } from "@/components/ui/timeline";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useOrderWorkflow, type Order, type OrderStatus } from "@/hooks/useOrderWorkflow";
import { useState } from "react";
import { Clock, CheckCircle, AlertCircle, Package, Truck } from "lucide-react";

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
interface OrderTimelineProps {
  order: Order;
  canUpdate?: boolean;
}

const getStatusIcon = (status: OrderStatus) => {
  switch (status) {
    case 'pending': return <Clock className="h-4 w-4" />;
    case 'design_review': return <AlertCircle className="h-4 w-4" />;
    case 'approved': return <CheckCircle className="h-4 w-4" />;
    case 'production': return <Package className="h-4 w-4" />;
    case 'shipped': return <Truck className="h-4 w-4" />;
    case 'delivered': return <CheckCircle className="h-4 w-4" />;
    default: return <Clock className="h-4 w-4" />;
  }
};

  const getStatusColor = (status: OrderStatus): "current" | "pending" | "completed" => {
    switch (status) {
      case 'pending': return 'pending';
      case 'design_review': return 'current';
      case 'approved': return 'completed';
      case 'production': return 'current';
      case 'shipped': return 'current';
      case 'delivered': return 'completed';
      case 'cancelled': return 'pending';
      default: return 'pending';
    }
  };

export const OrderTimeline = ({ order, canUpdate = false }: OrderTimelineProps) => {
  const { updateOrderStatus, isLoading } = useOrderWorkflow();
  const [updateNote, setUpdateNote] = useState('');
  const [showUpdate, setShowUpdate] = useState(false);

  const handleStatusUpdate = async (newStatus: OrderStatus) => {
    if (updateNote?.trim()) {
      await updateOrderStatus(order.id, newStatus, updateNote);
      setUpdateNote('');
      setShowUpdate(false);
    }
  };

  const timelineItems = order.timeline?.map((event, index) => ({
    id: index.toString(),
    title: event.status?.replace('_', ' ').toUpperCase(),
    description: event.note || `Order status changed to ${event.status}`,
    timestamp: event.timestamp.toLocaleDateString(),
    icon: getStatusIcon(event.status),
    status: getStatusColor(event.status)
  }));

  const nextStatus: Record<OrderStatus, OrderStatus | null> = {
    'pending': 'design_review',
    'design_review': 'approved',
    'approved': 'production',
    'production': 'shipped',
    'shipped': 'delivered',
    'delivered': null,
    'cancelled': null
  };

  const canAdvance = nextStatus[order.status] && canUpdate;

  return (
    <Card className="border border-border shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Order Timeline</span>
          <Badge variant="outline" className="ml-2">
            {order.status?.replace('_', ' ').toUpperCase()}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Timeline items={timelineItems} />
        
        {canAdvance && (
          <div className="space-y-4 pt-4 border-t border-hsl(var(--outline-variant))">
            {!showUpdate ? (
              <Button 
                onClick={() => setShowUpdate(true)}
                className="w-full"
              >
                Update to {nextStatus[order.status]?.replace('_', ' ').toUpperCase()}
              </Button>
            ) : (
              <div className="space-y-3">
                <Textarea
                  placeholder="Add a note about this update..."
                  value={updateNote}
                  onChange={(e) => setUpdateNote(e.target.value)}
                  rows={3}
                />
                <div className="flex gap-2">
                  <Button 
                    onClick={() => handleStatusUpdate(nextStatus[order.status]!)}
                    disabled={!updateNote?.trim() || isLoading}
                    className="flex-1"
                  >
                    {isLoading ? 'Updating...' : 'Update Status'}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowUpdate(false)}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};