import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { COLORS } from '../theme';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ title, right, onBack }) {
  return (
    <View style={{
      paddingTop: 40,
      paddingHorizontal: 20,
      paddingBottom: 16,
      backgroundColor: COLORS.bg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {onBack && (
          <TouchableOpacity onPress={onBack} style={{ marginRight: 12 }}>
            <Ionicons name="chevron-back" size={24} color={COLORS.textLight} />
          </TouchableOpacity>
        )}
        <Text style={{ color: COLORS.textLight, fontSize: 20, fontWeight: '700' }}>{title}</Text>
      </View>

      <View>{right}</View>
    </View>
  );
}
