// app/index.tsx
import React from "react";
import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";
import NoteCard from "../components/NoteCard";
import  useNotes  from "../hooks/useNotes";

export default function Index() {
  const { notes, ready } = useNotes();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notas Fotográficas</Text>

        <Link href="/create" asChild>
          <Pressable style={styles.addBtn}>
            <Text style={styles.addText}>+ Nueva</Text>
          </Pressable>
        </Link>
      </View>

      {!ready ? (
        <Text>Cargando...</Text>
      ) : notes.length === 0 ? (
        <Text style={{ marginTop: 20 }}>No hay notas.</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <NoteCard note={item} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  header: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  title: { fontSize: 22, fontWeight: "700" },
  addBtn: { backgroundColor: "#0a84ff", paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6 },
  addText: { color: "white", fontWeight: "600" },
});
