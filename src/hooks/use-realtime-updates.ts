import { useEffect, useRef, useCallback, useState } from 'react';
import { useToast } from './use-toast';

import { getInitials, safeString, safeNumber, safeSplit, safeFilterText } from '@/utils/safe-operations';
import { safeUserDisplay, safeVendorDisplay, safeProductDisplay, safeRatingDisplay } from '@/utils/runtime-safety';
// Real-time Updates Hook - WebSocket integration for live data
// Following modern e-commerce patterns for order tracking and notifications

interface RealtimeUpdate {
  type: 'order_status' | 'delivery_update' | 'preview_ready' | 'payment_update' | 'notification';
  data: any;
  timestamp: number;
  orderId?: string;
  userId?: string;
}

interface UseRealtimeUpdatesOptions {
  userId?: string;
  orderIds?: string[];
  enabled?: boolean;
  onOrderUpdate?: (update: RealtimeUpdate) => void;
  onDeliveryUpdate?: (update: RealtimeUpdate) => void;
  onPreviewReady?: (update: RealtimeUpdate) => void;
  onPaymentUpdate?: (update: RealtimeUpdate) => void;
  onNotification?: (update: RealtimeUpdate) => void;
  showToast?: boolean;
  reconnectInterval?: number;
  maxReconnectAttempts?: number;
}

export const useRealtimeUpdates = (options: UseRealtimeUpdatesOptions = {}) => {
  const {
    userId,
    orderIds = [],
    enabled = true,
    onOrderUpdate,
    onDeliveryUpdate,
    onPreviewReady,
    onPaymentUpdate,
    onNotification,
    showToast = true,
    reconnectInterval = 5000,
    maxReconnectAttempts = 5
  } = options;

  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected');
  const [lastUpdate, setLastUpdate] = useState<RealtimeUpdate | null>(null);
  
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const { toast } = useToast();

  // WebSocket URL - in production, this would be from environment variables
  const getWebSocketUrl = useCallback(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = process.env.NODE_ENV === 'production' 
      ? 'api.wyshkit.com' 
      : 'localhost:3001';
    return `${protocol}//${host}/ws`;
  }, []);

  // Handle incoming messages
  const handleMessage = useCallback((event: MessageEvent) => {
    try {
      const update: RealtimeUpdate = JSON.parse(event.data);
      setLastUpdate(update);

      // Route to appropriate handler
      switch (update.type) {
        case 'order_status':
          onOrderUpdate?.(update);
          if (showToast) {
            toast({
              title: "Order Update",
              description: `Order ${update.orderId} status updated`,
            });
          }
          break;

        case 'delivery_update':
          onDeliveryUpdate?.(update);
          if (showToast) {
            toast({
              title: "Delivery Update",
              description: `Your order is ${update.data.status}`,
            });
          }
          break;

        case 'preview_ready':
          onPreviewReady?.(update);
          if (showToast) {
            toast({
              title: "Preview Ready",
              description: `Preview for order ${update.orderId} is ready for approval`,
              variant: "default",
            });
          }
          break;

        case 'payment_update':
          onPaymentUpdate?.(update);
          if (showToast) {
            toast({
              title: "Payment Update",
              description: `Payment ${update.data.status}`,
            });
          }
          break;

        case 'notification':
          onNotification?.(update);
          if (showToast) {
            toast({
              title: update.data.title || "Notification",
              description: update.data.message,
            });
          }
          break;

        default:
          console.warn('Unknown update type:', update.type);
      }
    } catch (error) {
      console.error('Error parsing WebSocket message:', error);
    }
  }, [onOrderUpdate, onDeliveryUpdate, onPreviewReady, onPaymentUpdate, onNotification, showToast, toast]);

  // Connect to WebSocket
  const connect = useCallback(() => {
    if (!enabled || wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    try {
      setConnectionStatus('connecting');
      const ws = new WebSocket(getWebSocketUrl());
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        setConnectionStatus('connected');
        reconnectAttemptsRef.current = 0;

        // Send initial subscription
        if (userId || orderIds?.length > 0) {
          ws.send(JSON.stringify({
            type: 'subscribe',
            userId,
            orderIds,
            timestamp: Date.now()
          }));
        }
      };

      ws.onmessage = handleMessage;

      ws.onclose = (event) => {
        setIsConnected(false);
        setConnectionStatus('disconnected');
        
        // Attempt to reconnect if not a clean close
        if (event.code !== 1000 && reconnectAttemptsRef.current < maxReconnectAttempts) {
          reconnectAttemptsRef.current++;
          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, reconnectInterval);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setConnectionStatus('error');
      };

    } catch (error) {
      console.error('Error connecting to WebSocket:', error);
      setConnectionStatus('error');
    }
  }, [enabled, getWebSocketUrl, handleMessage, userId, orderIds, reconnectInterval, maxReconnectAttempts]);

  // Disconnect from WebSocket
  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (wsRef.current) {
      wsRef.current.close(1000, 'User disconnected');
      wsRef.current = null;
    }

    setIsConnected(false);
    setConnectionStatus('disconnected');
  }, []);

  // Send message to WebSocket
  const sendMessage = useCallback((message: any) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
    } else {
      console.warn('WebSocket is not connected');
    }
  }, []);

  // Subscribe to specific orders
  const subscribeToOrders = useCallback((newOrderIds: string[]) => {
    sendMessage({
      type: 'subscribe_orders',
      orderIds: newOrderIds,
      timestamp: Date.now()
    });
  }, [sendMessage]);

  // Unsubscribe from orders
  const unsubscribeFromOrders = useCallback((orderIds: string[]) => {
    sendMessage({
      type: 'unsubscribe_orders',
      orderIds,
      timestamp: Date.now()
    });
  }, [sendMessage]);

  // Request order status update
  const requestOrderUpdate = useCallback((orderId: string) => {
    sendMessage({
      type: 'request_update',
      orderId,
      timestamp: Date.now()
    });
  }, [sendMessage]);

  // Connect on mount and when dependencies change
  useEffect(() => {
    if (enabled) {
      connect();
    } else {
      disconnect();
    }

    return () => {
      disconnect();
    };
  }, [enabled, connect, disconnect]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  return {
    isConnected,
    connectionStatus,
    lastUpdate,
    connect,
    disconnect,
    sendMessage,
    subscribeToOrders,
    unsubscribeFromOrders,
    requestOrderUpdate
  };
};

// Hook for order-specific real-time updates
export const useOrderRealtimeUpdates = (orderId: string, options: {
  enabled?: boolean;
  onStatusUpdate?: (status: string) => void;
  onDeliveryUpdate?: (update: any) => void;
  onPreviewReady?: () => void;
  showToast?: boolean;
} = {}) => {
  const { onStatusUpdate, onDeliveryUpdate, onPreviewReady, showToast = true } = options;

  const {
    isConnected,
    connectionStatus,
    lastUpdate,
    subscribeToOrders,
    unsubscribeFromOrders,
    requestOrderUpdate
  } = useRealtimeUpdates({
    orderIds: [orderId],
    enabled: options.enabled,
    onOrderUpdate: (update) => {
      if (update.orderId === orderId) {
        onStatusUpdate?.(update.data.status);
      }
    },
    onDeliveryUpdate: (update) => {
      if (update.orderId === orderId) {
        onDeliveryUpdate?.(update.data);
      }
    },
    onPreviewReady: (update) => {
      if (update.orderId === orderId) {
        onPreviewReady?.();
      }
    },
    showToast
  });

  // Subscribe to this specific order
  useEffect(() => {
    if (orderId) {
      subscribeToOrders([orderId]);
    }

    return () => {
      if (orderId) {
        unsubscribeFromOrders([orderId]);
      }
    };
  }, [orderId, subscribeToOrders, unsubscribeFromOrders]);

  return {
    isConnected,
    connectionStatus,
    lastUpdate,
    requestOrderUpdate
  };
};

// Hook for user notifications
export const useUserNotifications = (userId: string, options: {
  enabled?: boolean;
  onNotification?: (notification: any) => void;
  showToast?: boolean;
} = {}) => {
  const { onNotification, showToast = true } = options;

  return useRealtimeUpdates({
    userId,
    enabled: options.enabled,
    onNotification: (update) => {
      onNotification?.(update.data);
    },
    showToast
  });
};
