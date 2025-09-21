import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../contexts/AuthContext';

import LoginScreen from '../screens/Auth/LoginScreen';
import SignupScreen from '../screens/Auth/SignupScreen';
import Dashboard from '../screens/Dashboard';
import HistoryScreen from '../screens/HistoryScreen';
import AISuggestionScreen from '../screens/AISuggestionScreen';
import UploadScreen from '../screens/UploadScreen';
import SitupsScreen from '../screens/Evaluation/SitupsScreen';
import SprintScreen from '../screens/Evaluation/SprintScreen';
import JumpScreen from '../screens/Evaluation/JumpScreen';
import LeaderboardScreen from '../screens/LeaderboardScreen';
import InstructionScreen from '../screens/InstructionScreen';
import LiveCameraScreen from '../screens/LiveCameraScreen';
import UploadConfirmScreen from '../screens/UploadConfirmScreen';

const Stack = createNativeStackNavigator();

export default function RootStack() {
  const { user } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="Dashboard" component={Dashboard} />
          <Stack.Screen name="History" component={HistoryScreen} />
          <Stack.Screen name="AI" component={AISuggestionScreen} />
          <Stack.Screen name="Instruction" component={InstructionScreen} />
          <Stack.Screen name="LiveCamera" component={LiveCameraScreen} />
          <Stack.Screen name="UploadConfirm" component={UploadConfirmScreen} />
          <Stack.Screen name="Upload" component={UploadScreen} />
          <Stack.Screen name="Situps" component={SitupsScreen} />
          <Stack.Screen name="Sprint" component={SprintScreen} />
          <Stack.Screen name="Jump" component={JumpScreen} />
          <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
