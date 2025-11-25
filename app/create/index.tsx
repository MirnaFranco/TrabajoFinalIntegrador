// app/create/index.tsx
import React, { useState } from "react";
import { View, TextInput, Text, Pressable, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import useNotes from "../../hooks/useNotes";
import CameraButton from "../../components/CameraButton";

export default function CreateNote() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState<string | null>(null);

  const { createNote } = useNotes();
  const router = useRouter();

  const save = async () => {
    await createNote({
      id: Date.now().toString(),
      title,
      description: desc,
      image: image,                    // ✅ string | null (correcto)
      createdAt: new Date().toISOString(),  // ✅ fecha creación
    });

    router.replace("/"); // vuelve a la lista y refresca
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nueva Nota</Text>

      <TextInput placeholder="Título" style={styles.input} onChangeText={setTitle} />

      <TextInput
        placeholder="Descripción"
        style={[styles.input, { height: 100 }]}
        multiline
        onChangeText={setDesc}
      />

      <CameraButton onPhoto={setImage} />

      {image && <Image source={{ uri: image }} style={styles.preview} />}

      <Pressable style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveText}>Guardar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 6, marginBottom: 12, padding: 10 },
  preview: { width: "100%", height: 200, marginVertical: 16, borderRadius: 8 },
  saveBtn: { backgroundColor: "#0a84ff", padding: 12, borderRadius: 8 },
  saveText: { color: "white", textAlign: "center", fontWeight: "700" },
});
