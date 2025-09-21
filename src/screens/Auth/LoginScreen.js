import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import AppButton from '../../components/AppButton';
import { useAuth } from '../../contexts/AuthContext';
import { COLORS } from '../../theme';
import * as Animatable from 'react-native-animatable';

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('demo@demo.com');
  const [password, setPassword] = useState('demo123');
  const [err, setErr] = useState('');

  const handleLogin = async () => {
    const res = signIn({ email, password });
    if (res.ok) {
      // success -> auth state will update
    } else setErr(res.error);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
        <Animatable.Text animation="fadeInUp" style={{ color: COLORS.textLight, fontSize: 32, fontWeight: '800', textAlign: 'center', marginBottom: 24 }}>Sportify</Animatable.Text>

        <Animatable.View animation="fadeInUp" delay={200} style={{ backgroundColor: '#0b1220', padding: 18, borderRadius: 16 }}>
          <Text style={{ color: COLORS.textMuted, marginBottom: 8 }}>Email</Text>
          <TextInput value={email} onChangeText={setEmail} placeholder="you@mail.com" placeholderTextColor="#374151" style={{ color: COLORS.textLight, paddingVertical: 8 }} />

          <Text style={{ color: COLORS.textMuted, marginTop: 12 }}>Password</Text>
          <TextInput secureTextEntry value={password} onChangeText={setPassword} placeholder="password" placeholderTextColor="#374151" style={{ color: COLORS.textLight, paddingVertical: 8 }} />

          {err ? <Text style={{ color: '#fb7185', marginTop: 8 }}>{err}</Text> : null}

          <AppButton title="Login" onPress={handleLogin} style={{ marginTop: 16 }} />

          <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={{ marginTop: 12 }}>
            <Text style={{ color: COLORS.textMuted, textAlign: 'center' }}>Don't have an account? <Text style={{ color: COLORS.accent }}>Sign up</Text></Text>
          </TouchableOpacity>
        </Animatable.View>
      </View>
    </KeyboardAvoidingView>
  );
}
