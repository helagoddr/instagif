import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import EditorScreen from './src/screens/EditorScreen';
import ExportScreen from './src/screens/ExportScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Export">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'InstaSticker' }} />
        <Stack.Screen name="Editor" component={EditorScreen} options={{ title: 'Edit Sticker' }} />
        <Stack.Screen name="Export" component={ExportScreen} options={{ title: 'Export & Share' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
