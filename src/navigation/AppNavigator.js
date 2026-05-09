import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import TestScreen from '../screens/TestScreen';
import CameraScreen from '../screens/CameraScreen';
import ScanAnimationScreen from '../screens/ScanAnimationScreen';
import RevealScreen from '../screens/RevealScreen';
import RewardScreen from '../screens/RewardScreen';
import CollectionScreen from '../screens/CollectionScreen';

const Stack = createStackNavigator();

function AppNavigator() {
  return (
    <Stack.Navigator 
      initialRouteName="Camera"
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="Camera" component={CameraScreen} />
      <Stack.Screen name="ScanAnimation" component={ScanAnimationScreen} />
      <Stack.Screen name="Reveal" component={RevealScreen} />
      <Stack.Screen name="Reward" component={RewardScreen} />
      <Stack.Screen name="Collection" component={CollectionScreen} />
    </Stack.Navigator>
  );
}

export default AppNavigator;
