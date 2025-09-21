import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import Header from '../../components/Header';
import { COLORS } from '../../theme';

export default function SprintScreen({ navigation }) {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  const startEvaluation = () => {
    setRunning(true);
    setTime(0);
    const start = Date.now();
    const id = setInterval(() => {
      const t = ((Date.now() - start) / 1000).toFixed(2);
      setTime(parseFloat(t));
      if (t >= 12.5) {
        clearInterval(id);
        setRunning(false);
        Alert.alert('Evaluation complete', `Simulated 100m time: ${t}s`);
      }
    }, 100);
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header title="Sprint Evaluation" onBack={() => navigation.goBack()} />
      <View style={{ padding: 20, alignItems: 'center' }}>
        <Text style={{ color: COLORS.textMuted, marginBottom: 10 }}>
          Mock sprint timer. Replace with sensor-based timing.
        </Text>

        <Text style={{ color: COLORS.textLight, fontSize: 42, fontWeight: '900' }}>
          {time}s
        </Text>

        {running && <ActivityIndicator color={COLORS.accent} style={{ marginTop: 10 }} />}

        <TouchableOpacity
          onPress={startEvaluation}
          disabled={running}
          style={{
            marginTop: 18,
            backgroundColor: running ? COLORS.textMuted : COLORS.primary,
            padding: 14,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: '#fff' }}>
            {running ? 'Running...' : 'Start Sprint'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
