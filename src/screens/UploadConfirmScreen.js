import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Video } from 'expo-av'; // use expo-av
import Header from '../components/Header';
import { COLORS } from '../theme';

export default function UploadConfirmScreen({ route, navigation }) {
  const { uri, type, location } = route.params || {};

  const uploadVideo = () => {
    Alert.alert(
      'Upload',
      `Video uploaded!\nType: ${type}\nLocation: ${location?.latitude}, ${location?.longitude}`
    );
    navigation.popToTop();
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Header title="Confirm Upload" onBack={() => navigation.goBack()} />

      <View style={{ flex: 1, padding: 20 }}>
        {uri ? (
          <Video
            source={{ uri }}
            style={{ width: '100%', height: 300, borderRadius: 12 }}
            useNativeControls
            resizeMode="contain"
          />
        ) : (
          <Text style={{ color: COLORS.textMuted }}>No video selected</Text>
        )}

        <TouchableOpacity
          onPress={uploadVideo}
          style={{ marginTop: 20, backgroundColor: COLORS.primary, padding: 14, borderRadius: 12 }}
        >
          <Text style={{ color: '#fff', textAlign: 'center', fontWeight: '700' }}>
            Upload Video
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
