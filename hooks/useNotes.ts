import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Note } from "../types/note";

const STORAGE_KEY = "NOTES_STORAGE";

export default function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [ready, setReady] = useState(false);

  // -----------------------------
  // Cargar notas al iniciar
  // -----------------------------
  useEffect(() => {
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setNotes(JSON.parse(raw));
        }
      } catch (e) {
        console.error("Error cargando notas", e);
      } finally {
        setReady(true);
      }
    };

    load();
  }, []);

  // -----------------------------
  // Guardar automáticamente
  // -----------------------------
  const persist = async (newNotes: Note[]) => {
    setNotes(newNotes);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newNotes));
  };

  // -----------------------------
  // Crear nota
  // -----------------------------
  const createNote = async (note: Omit<Note, "updatedAt">) => {
    const newNote: Note = {
      ...note,
      updatedAt: note.createdAt, // Al crear, updatedAt = createdAt
    };

    await persist([...notes, newNote]);
  };

  // -----------------------------
  // Actualizar nota
  // -----------------------------
  const updateNote = async (id: string, data: Partial<Note>) => {
    const newNotes = notes.map(n =>
      n.id === id
        ? { ...n, ...data, updatedAt: new Date().toISOString() }
        : n
    );

    await persist(newNotes);
  };

  // -----------------------------
  // Eliminar nota
  // -----------------------------
  const removeNote = async (id: string) => {
    await persist(notes.filter(n => n.id !== id));
  };

  return { notes, ready, createNote, updateNote, removeNote };
}
