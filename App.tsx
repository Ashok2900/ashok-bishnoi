import React from 'react';
import { StatusBar } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { usePushNotifications } from './src/hooks/usePushNotifications';

const App: React.FC = () => {
 usePushNotifications({
    onNotification: (notification) => {
      // Handle specific notification logic here
      console.log('App received notification:', notification);
    },
    autoInitialize: true,
  });


  return (
    <>
      <StatusBar barStyle="dark-content" />
      <AppNavigator />

    </>
  );
};

export default App;
