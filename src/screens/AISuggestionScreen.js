import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../theme';

export default function AISuggestionScreen({ navigation }) {
  const suggestions = [
    { id: '1', title: 'Improve knee drive in sprint', detail: 'Focus on explosive knee drive in the first 10m, add resisted sprint drills.' },
    { id: '2', title: 'Increase situp tempo safely', detail: 'Try 3 sets of 20 with 60s rest; maintain core stability.' },
    { id: '3', title: 'Better arm swing for jump', detail: 'Use bounding drills and practice coordination of arm swing on approach.' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header title="AI Suggestions" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={{ color: COLORS.textMuted, marginBottom: 12 }}>Personalised tips & drills based on your performance</Text>

        {suggestions.map(s => (
          <View key={s.id} style={{ backgroundColor: '#061426', padding: 14, borderRadius: 12, marginBottom: 12 }}>
            <Text style={{ color: COLORS.textLight, fontWeight: '700' }}>{s.title}</Text>
            <Text style={{ color: COLORS.textMuted, marginTop: 8 }}>{s.detail}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
