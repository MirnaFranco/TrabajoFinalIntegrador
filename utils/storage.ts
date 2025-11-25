import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "@notas_fotograficas_v1";

export async function saveAll(data: any) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Error saving data", e);
  }
}

export async function loadAll() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Error loading data", e);
    return [];
  }
}

export async function clearAll() {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch (e) {
    console.warn("Error clearing storage", e);
  }
}
