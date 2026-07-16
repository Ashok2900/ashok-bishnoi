import PushNotification from 'react-native-push-notification';
import { Platform } from 'react-native';

interface NotificationToken {
  token: string;
  os?: string;
}

interface NotificationData {
  title?: string;
  message?: string;
  [key: string]: unknown;
}

interface NotificationError {
  message: string;
  code?: string | number;
}

interface PushNotificationConfig {
  onRegister?: (token: NotificationToken) => void;
  onNotification?: (notification: NotificationData) => void;
  onAction?: (notification: NotificationData & { action?: string }) => void;
  onRegistrationError?: (error: NotificationError) => void;
  permissions?: {
    alert?: boolean;
    badge?: boolean;
    sound?: boolean;
  };
  popInitialNotification?: boolean;
  requestPermissions?: boolean;
}

export const configurePushNotifications = (config: PushNotificationConfig = {}) => {
  PushNotification.configure({
    onRegister: function (token: any) {
      config.onRegister ? config.onRegister(token) : console.log('TOKEN:', token);
    },

    onNotification: function (notification: any) {
      if (config.onNotification) {
        config.onNotification(notification);
      } else {
        console.log('NOTIFICATION:', notification);
      }

      // Required on iOS only - called when Registered Action is pressed
      if (notification.finish) {
        notification.finish('UIBackgroundFetchResultNoData');
      }
    },

    onAction: function (notification: any) {
      config.onAction ? config.onAction(notification) : (() => {
        console.log('ACTION:', notification.action);
        console.log('NOTIFICATION:', notification);
      })();
    },

    onRegistrationError: function (err: any) {
      config.onRegistrationError ? config.onRegistrationError(err) : console.error(err.message, err);
    },

    permissions: {
      alert: true,
      badge: true,
      sound: true,
      ...config.permissions,
    },

    // Should the initial notification be popped automatically
    // default: true
    popInitialNotification: config.popInitialNotification ?? true,
    requestPermissions: config.requestPermissions ?? true,
  });

  if (Platform.OS === 'android') {
    PushNotification.createChannel(
      {
        channelId: 'default-channel',
        channelName: 'Default Channel',
        channelDescription: 'A default channel for notifications',
        soundName: 'default',
        importance: 4,
        vibrate: true,
      },
      (created) => console.log(`createChannel returned '${created}'`)
    );
  }
};

export const showLocalNotification = (title: string, message: string) => {
  PushNotification.localNotification({
    title: title,
    message: message,
    playSound: true,
    soundName: 'default',
    importance: 'high',
    priority: 'high',
  });
};

export const scheduleNotification = (
  title: string,
  message: string,
  date: Date
) => {
  PushNotification.localNotificationSchedule({
    title: title,
    message: message,
    date: date,
    playSound: true,
    soundName: 'default',
    importance: 'high',
    priority: 'high',
  });
};

export const cancelAllNotifications = () => {
  PushNotification.cancelAllLocalNotifications();
};

export const removeAllDeliveredNotifications = () => {
  PushNotification.removeAllDeliveredNotifications();
};

export const getScheduledLocalNotifications = (callback: (notifications: any[]) => void) => {
  PushNotification.getScheduledLocalNotifications(callback);
};

export default PushNotification;