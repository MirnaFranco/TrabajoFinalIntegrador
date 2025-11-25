// app/note/[id].tsx
import React, { useEffect, useState } from "react";
import { View, TextInput, Text, Pressable, Image, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import useNotes from "../../hooks/useNotes";
import CameraButton from "../../components/CameraButton";

export default function EditNote() {
  const { id } = useLocalSearchParams();
  const { notes, ready, updateNote, removeNote } = useNotes();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState<string | null>(null);

  // Cargar datos iniciales
  useEffect(() => {
    if (!ready) return;

    const n = notes.find((n) => n.id === id);
    if (n) {
      setTitle(n.title);
      setDesc(n.description);
      setImage(n.image || null);
    }
  }, [ready, notes, id]);

  if (!ready) {
    return (
      <View style={styles.center}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  const note = notes.find((n) => n.id === id);
  if (!note) {
    return (
      <View style={styles.center}>
        <Text>No encontrada</Text>
      </View>
    );
  }

  const save = async () => {
    await updateNote(id as string, {
      title,
      description: desc,
      image,
    });

    router.replace("/");
  };

  const remove = async () => {
    await removeNote(id as string);
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Nota</Text>

      {/* 🟦 Fechas de creación y edición */}
      <Text style={styles.date}>
        Creada: {new Date(note.createdAt).toLocaleString("es-AR")}
      </Text>

      <Text style={[styles.date, { marginBottom: 20 }]}>
        Última modificación: {new Date(note.updatedAt).toLocaleString("es-AR")}
      </Text>

      <TextInput
        value={title}
        onChangeText={setTitle}
        style={styles.input}
        placeholder="Título"
      />

      <TextInput
        value={desc}
        multiline
        onChangeText={setDesc}
        style={[styles.input, { height: 100 }]}
        placeholder="Descripción"
      />

      <CameraButton onPhoto={setImage} />

      {image && <Image source={{ uri: image }} style={styles.preview} />}

      <Pressable style={styles.saveBtn} onPress={save}>
        <Text style={styles.saveText}>Guardar Cambios</Text>
      </Pressable>

      <Pressable style={styles.deleteBtn} onPress={remove}>
        <Text style={styles.deleteText}>Eliminar Nota</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 10,
  },
  date: {
    color: "#666",
    fontSize: 13,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    marginBottom: 12,
    padding: 10,
  },
  preview: {
    width: "100%",
    height: 200,
    marginVertical: 16,
    borderRadius: 8,
  },
  saveBtn: {
    backgroundColor: "#0a84ff",
    padding: 12,
    borderRadius: 8,
  },
  saveText: {
    color: "white",
    textAlign: "center",
    fontWeight: "700",
  },
  deleteBtn: {
    marginTop: 20,
    backgroundColor: "#ff3b30",
    padding: 12,
    borderRadius: 8,
  },
  deleteText: {
    color: "white",
    textAlign: "center",
    fontWeight: "700",
  },
});
