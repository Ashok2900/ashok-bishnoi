import { useState, useEffect, useCallback } from 'react';
import {
  configurePushNotifications,
  showLocalNotification,
  scheduleNotification,
  cancelAllNotifications,
  removeAllDeliveredNotifications,
  getScheduledLocalNotifications,
} from '../utils/pushNotification';

interface ScheduledNotification {
  id: string;
  title: string;
  message: string;
  date: Date;
  [key: string]: unknown;
}

interface NotificationData {
  title?: string;
  message?: string;
  [key: string]: unknown;
}

interface NotificationToken {
  token: string;
  os?: string;
}

interface NotificationError {
  message: string;
  code?: string | number;
}

interface PushNotificationConfig {
  onNotification?: (notification: NotificationData) => void;
  onRegister?: (token: NotificationToken) => void;
  onAction?: (notification: NotificationData & { action?: string }) => void;
  onRegistrationError?: (error: NotificationError) => void;
  autoInitialize?: boolean;
}

export const usePushNotifications = (config: PushNotificationConfig = {}) => {
  const [isConfigured, setIsConfigured] = useState(false);
  const [scheduledNotifications, setScheduledNotifications] = useState<ScheduledNotification[]>([]);

  // Initialize push notifications
  useEffect(() => {
    configurePushNotifications({
      onRegister: config.onRegister || ((_token: NotificationToken) => {
        console.log('TOKEN:', _token);
      }),
      onNotification: (notification: NotificationData) => {
        console.log('NOTIFICATION:', notification);
        config.onNotification?.(notification);

        // Required on iOS only - called when Registered Action is pressed
        if (notification.finish && typeof notification.finish === 'function') {
          notification.finish('UIBackgroundFetchResultNoData');
        }
      },
      onAction: config.onAction || ((_notification: NotificationData & { action?: string }) => {
        console.log('ACTION:', _notification.action);
        console.log('NOTIFICATION:', _notification);
      }),
      onRegistrationError: config.onRegistrationError || ((_err: NotificationError) => {
        console.error(_err.message, _err);
      }),
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },
      popInitialNotification: true,
      requestPermissions: true,
    });

    if (config.autoInitialize !== false) {
      setIsConfigured(true);
    }

    // Cleanup function
    return () => {
      // Cancel any scheduled notifications when component unmounts
      try {
        cancelAllNotifications();
      } catch (error) {
        console.error('Error during cleanup:', error);
      }
    };
  }, [config]);

  // Get scheduled notifications
  const refreshScheduledNotifications = useCallback(() => {
    getScheduledLocalNotifications((notifications: ScheduledNotification[]) => {
      setScheduledNotifications(notifications || []);
    });
  }, []);

  // Show immediate notification
  const showNotification = useCallback((title: string, message: string) => {
    showLocalNotification(title, message);
  }, []);

  // Schedule notification for future date
  const scheduleNotificationAt = useCallback((title: string, message: string, date: Date) => {
    try {
      scheduleNotification(title, message, date);
      // Refresh the list after scheduling with a small delay to ensure it's scheduled
      setTimeout(() => refreshScheduledNotifications(), 100);
    } catch (error) {
      console.error('Failed to schedule notification:', error);
    }
  }, [refreshScheduledNotifications]);

  // Cancel all notifications
  const cancelAll = useCallback(() => {
    try {
      cancelAllNotifications();
      setScheduledNotifications([]);
    } catch (error) {
      console.error('Failed to cancel notifications:', error);
    }
  }, []);

  // Remove all delivered notifications
  const removeAllDelivered = useCallback(() => {
    try {
      removeAllDeliveredNotifications();
    } catch (error) {
      console.error('Failed to remove delivered notifications:', error);
    }
  }, []);

  // Refresh scheduled notifications list
  useEffect(() => {
    if (isConfigured) {
      getScheduledLocalNotifications((_notifications: ScheduledNotification[]) => {
        setScheduledNotifications(_notifications || []);
      });
    }
  }, [isConfigured]);

  return {
    isConfigured,
    scheduledNotifications,
    showNotification,
    scheduleNotificationAt,
    cancelAll,
    removeAllDelivered,
    refreshScheduledNotifications,
  };
};