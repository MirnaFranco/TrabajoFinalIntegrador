// components/CameraButton.tsx
import React, { useEffect, useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function CameraButton({ onPhoto }: { onPhoto: (uri: string) => void }) {
  const [permission, setPermission] = useState(false);

  useEffect(() => {
    (async () => {
      const cameraStatus = await ImagePicker.requestCameraPermissionsAsync();
      setPermission(cameraStatus.status === "granted");
    })();
  }, []);

  const openCamera = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      onPhoto(result.assets[0].uri);
    }
  };

  if (!permission) {
    return <Text style={{ color: "red" }}>Sin permiso de cámara</Text>;
  }

  return (
    <Pressable style={styles.btn} onPress={openCamera}>
      <Text style={styles.text}>📸 Tomar Foto</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#0a84ff",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
  },
  text: { color: "white", fontWeight: "600", textAlign: "center" },
});
