import React from 'react';
import { View, Text, FlatList } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../theme';
import { Ionicons } from '@expo/vector-icons';

const data = Array.from({ length: 50 }, (_, i) => ({
  id: (i + 1).toString(),
  name: i === 9 ? "You" : `Athlete ${i + 1}`, // place "You" at 10th position
  score: 200 - i * 3, // descending scores
}));

export default function LeaderboardScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header title="Leaderboard" />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item, index }) => (
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              backgroundColor: item.name === "You" ? '#0f172a' : '#1e293b',
              padding: 14,
              borderRadius: 12,
              marginBottom: 10,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons
                name="medal-outline"
                size={20}
                color={COLORS.accent}
                style={{ marginRight: 10 }}
              />
              <Text
                style={{
                  color: COLORS.textLight,
                  fontWeight: item.name === "You" ? '700' : '600',
                }}
              >
                {index + 1}. {item.name}
              </Text>
            </View>
            <Text style={{ color: COLORS.textMuted }}>{item.score} pts</Text>
          </View>
        )}
      />
    </View>
  );
}
