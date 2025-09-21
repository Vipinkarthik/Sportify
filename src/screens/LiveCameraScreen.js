import React, { useRef, useEffect } from 'react';
import { View, Text } from 'react-native';
import { Camera } from 'expo-camera';

export default function EmergencyCamera() {
  const cameraRef = useRef(null);
  const [permission, setPermission] = React.useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setPermission(status === 'granted');
    })();
  }, []);

  if (permission === null) return <Text>Requesting permission...</Text>;
  if (!permission) return <Text>No camera access</Text>;

  return <Camera ref={cameraRef} style={{ flex: 1 }} type={1} />;
}
