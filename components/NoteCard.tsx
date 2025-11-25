import React from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { Note } from "@/types/note";

export default function NoteCard({ note }: { note: Note }) {
  return (
    <Link
      href={{
        pathname: "/note/[id]",
        params: { id: note.id },
      }}
      asChild
    >
      <Pressable style={styles.card}>
        {note.image && <Image source={{ uri: note.image }} style={styles.img} />}

        <Text style={styles.title}>{note.title}</Text>
        <Text numberOfLines={2} style={styles.desc}>
          {note.description}
        </Text>

        {/* 🟦 NUEVO: Fecha de creación */}
        <Text style={styles.date}>
          Creada: {new Date(note.createdAt).toLocaleString("es-AR")}
        </Text>

        {/* 🟦 NUEVO: Última actualización */}
        <Text style={styles.date}>
          Modificada: {new Date(note.updatedAt).toLocaleString("es-AR")}
        </Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 12,
  },
  img: {
    width: "100%",
    height: 150,
    marginBottom: 8,
    borderRadius: 6,
  },
  title: { fontWeight: "700", fontSize: 16 },
  desc: { color: "#555", marginTop: 4 },

  // 🟦 NUEVO
  date: {
    fontSize: 12,
    color: "#777",
    marginTop: 6,
  },
});
