// App.tsx
import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { StatusBar } from 'react-native';

const App: React.FC = () => {
  return (
    <>
    <StatusBar barStyle='dark-content' />
    <AppNavigator />
    </>
)
};

export default App;