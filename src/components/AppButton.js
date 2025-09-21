import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { COLORS } from '../theme';

export default function AppButton({ title, onPress, style }) {
  return (
    <TouchableOpacity onPress={onPress} style={[{ backgroundColor: COLORS.primary, padding: 14, borderRadius: 12, alignItems: 'center' }, style]}>
      <Text style={{ color: COLORS.textLight, fontWeight: '700' }}>{title}</Text>
    </TouchableOpacity>
  );
}
