import React from 'react';
import { View, Text, FlatList } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../theme';

const DATA = [
  { id: '1', type: 'Situps', date: '2025-09-20', score: '30 reps', notes: 'Good pace' },
  { id: '2', type: 'Sprint', date: '2025-09-18', score: '11.2s 100m', notes: 'Needs faster start' },
  { id: '3', type: 'Jump', date: '2025-09-15', score: '1.8m', notes: 'Great explosion' },
];

export default function HistoryScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header title="History" onBack={() => navigation.goBack()} />

      <FlatList data={DATA} keyExtractor={(i) => i.id} contentContainerStyle={{ padding: 20 }} renderItem={({ item }) => (
        <View style={{ backgroundColor: '#071026', padding: 14, borderRadius: 12, marginBottom: 12 }}>
          <Text style={{ color: COLORS.textLight, fontWeight: '700' }}>{item.type} — {item.score}</Text>
          <Text style={{ color: COLORS.textMuted, marginTop: 6 }}>{item.date} · {item.notes}</Text>
        </View>
      )} />
    </View>
  );
}
