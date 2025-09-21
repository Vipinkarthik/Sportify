import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './src/navigation/RootStack';
import { AuthProvider } from './src/contexts/AuthContext';
import { StatusBar } from 'expo-status-bar';
import { LogBox } from 'react-native';


LogBox.ignoreLogs(['Setting a timer']);


export default function App() {
return (
<AuthProvider>
<NavigationContainer>
<StatusBar style="light" />
<RootStack />
</NavigationContainer>
</AuthProvider>
);
}