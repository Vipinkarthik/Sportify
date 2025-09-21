import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../contexts/AuthContext';
import { COLORS } from '../../theme';

export default function SignupScreen() {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = () => {
    const res = signUp({ name, email, password });
    // After sign up, user state is set and navigation will update
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg, padding: 20, justifyContent: 'center' }}>
      <Text style={{ color: COLORS.textLight, fontSize: 28, fontWeight: '800', marginBottom: 18 }}>Create account</Text>
      <View style={{ backgroundColor: '#071026', padding: 16, borderRadius: 14 }}>
        <Text style={{ color: COLORS.textMuted }}>Name</Text>
        <TextInput value={name} onChangeText={setName} placeholder="Your name" placeholderTextColor="#374151" style={{ color: COLORS.textLight, paddingVertical: 8 }} />

        <Text style={{ color: COLORS.textMuted, marginTop: 12 }}>Email</Text>
        <TextInput value={email} onChangeText={setEmail} placeholderTextColor="#374151" style={{ color: COLORS.textLight, paddingVertical: 8 }} />

        <Text style={{ color: COLORS.textMuted, marginTop: 12 }}>Password</Text>
        <TextInput secureTextEntry value={password} onChangeText={setPassword} placeholderTextColor="#374151" style={{ color: COLORS.textLight, paddingVertical: 8 }} />

        <AppButton title="Sign up" onPress={handleSignup} style={{ marginTop: 16 }} />
      </View>
    </View>
  );
}
