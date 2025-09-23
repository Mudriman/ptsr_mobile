// stores/useFavoritesStore.ts
import { TechniqueID } from "@/lib/data";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

interface FavoritesState {
  favorites: TechniqueID[];
  toggleFavorite: (id: TechniqueID) => void;
  loadFavorites: () => Promise<void>;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: [],

  toggleFavorite: async (id) => {
    const { favorites } = get();
    let updated: TechniqueID[];
    if (favorites.includes(id)) {
      updated = favorites.filter((f) => f !== id);
    } else {
      updated = [...favorites, id];
    }

    set({ favorites: updated });

    try {
      await AsyncStorage.setItem("favorites", JSON.stringify(updated));
    } catch (e) {
      console.warn("Ошибка сохранения избранного:", e);
    }
  },

  loadFavorites: async () => {
    try {
      const raw = await AsyncStorage.getItem("favorites");
      if (raw) {
        const parsed: TechniqueID[] = JSON.parse(raw);
        set({ favorites: parsed });
      }
    } catch (e) {
      console.warn("Ошибка загрузки избранного:", e);
    }
  },
}));
