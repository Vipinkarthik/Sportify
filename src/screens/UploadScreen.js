// UploadScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../theme';
import * as Location from 'expo-location';

export default function UploadScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const evaluationTypes = ['Situps', 'Sprint', 'Jump'];

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return Alert.alert('Permission required', 'Please allow location');
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);
    Alert.alert(
      'Location captured',
      `Lat: ${loc.coords.latitude.toFixed(4)}, Lon: ${loc.coords.longitude.toFixed(4)}`
    );
  };

  const startEvaluation = (type) => {
    if (!location) {
      Alert.alert('GPS required', 'Please capture your location first!');
      return;
    }
    navigation.navigate('LiveCamera', { evaluationType: type, location });
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header title="Upload / Evaluate" onBack={() => navigation.goBack()} />

      <View style={{ padding: 20 }}>
        <Text style={{ color: COLORS.textMuted, marginBottom: 12 }}>
          Choose evaluation type
        </Text>

        {evaluationTypes.map((evalType) => (
          <TouchableOpacity
            key={evalType}
            style={{
              backgroundColor: '#071026',
              padding: 14,
              borderRadius: 12,
              marginBottom: 10,
            }}
            onPress={() => startEvaluation(evalType)}
          >
            <Text style={{ color: COLORS.textLight }}>{evalType} Evaluation</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          onPress={getLocation}
          style={{ marginTop: 12, backgroundColor: COLORS.accent, padding: 12, borderRadius: 10 }}
        >
          <Text style={{ color: '#042f2e', textAlign: 'center', fontWeight: '700' }}>
            Capture GPS (required)
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
