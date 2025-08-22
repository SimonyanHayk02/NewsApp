import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainStack from './src/navigation/mainStack';
import { StatusBar } from 'react-native';

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />
      <MainStack />
    </NavigationContainer>
  );
}
