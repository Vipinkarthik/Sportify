import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import Header from '../../components/Header';
import { COLORS } from '../../theme';

export default function JumpScreen({ navigation }) {
  const [height, setHeight] = useState(0);
  const [evaluated, setEvaluated] = useState(false);

  const startEvaluation = () => {
    const h = (1.2 + Math.random() * 0.8).toFixed(2);
    setHeight(h);
    setEvaluated(true);
    Alert.alert('Evaluation complete', `Estimated jump: ${h} m`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header title="Jump Evaluation" onBack={() => navigation.goBack()} />
      <View style={{ padding: 20, alignItems: 'center' }}>
        <Text style={{ color: COLORS.textMuted, marginBottom: 10 }}>
          Mock vertical jump evaluation. Replace with model inference.
        </Text>

        <Text style={{ color: COLORS.textLight, fontSize: 42, fontWeight: '900' }}>
          {height} m
        </Text>

        <TouchableOpacity
          onPress={startEvaluation}
          disabled={evaluated}
          style={{
            marginTop: 18,
            backgroundColor: evaluated ? COLORS.textMuted : COLORS.primary,
            padding: 14,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: '#fff' }}>
            {evaluated ? 'Done' : 'Start Jump Eval'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
