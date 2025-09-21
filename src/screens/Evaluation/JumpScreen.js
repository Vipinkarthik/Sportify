import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import Header from '../../components/Header';
import { COLORS } from '../../theme';

export default function JumpScreen({ navigation }) {
  const [height, setHeight] = useState(0);

  const startMock = () => {
    const h = (1.2 + Math.random() * 0.8).toFixed(2);
    setHeight(h);
    Alert.alert('Evaluation complete', `Estimated jump: ${h} m`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header title="Jump Evaluation" onBack={() => navigation.goBack()} />
      <View style={{ padding: 20 }}>
        <Text style={{ color: COLORS.textMuted }}>Mock vertical jump evaluation (replace with pose-based estimate).</Text>
        <View style={{ marginTop: 30, alignItems: 'center' }}>
          <Text style={{ color: COLORS.textLight, fontSize: 42, fontWeight: '900' }}>{height} m</Text>
          <TouchableOpacity onPress={startMock} style={{ marginTop: 18, backgroundColor: COLORS.primary, padding: 14, borderRadius: 12 }}>
            <Text style={{ color: '#fff' }}>Start Jump Eval</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}