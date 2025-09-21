import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../theme';

export default function InstructionScreen({ route, navigation }) {
  const { evaluationType } = route.params;

  const instructions = {
    Situps: [
      "Keep your back straight",
      "Touch the mat with your back for each rep",
      "Perform as many situps as you can in the time limit"
    ],
    Sprint: [
      "Warm up before sprinting",
      "Run in a straight line",
      "Focus on your start and finish"
    ],
    Jump: [
      "Stand on both feet",
      "Bend knees and jump as high as possible",
      "Land safely and measure height"
    ]
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header title={`${evaluationType} Instructions`} onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {instructions[evaluationType].map((ins, idx) => (
          <Text key={idx} style={{ color: COLORS.textLight, fontSize: 16, marginBottom: 12 }}>• {ins}</Text>
        ))}

        <TouchableOpacity
          style={{ marginTop: 20, backgroundColor: COLORS.primary, padding: 14, borderRadius: 12 }}
          onPress={() => navigation.navigate('LiveCamera', { evaluationType })}
        >
          <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '700' }}>Proceed</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
