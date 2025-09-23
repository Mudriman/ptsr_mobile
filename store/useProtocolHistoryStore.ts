import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from "zustand";

interface ProtocolHistoryItem {
  id: string;
  title: string;
  date: string;
}

interface ProtocolHistoryStore {
  history: ProtocolHistoryItem[];
  addProtocol: (protocol: { id: string; title: string }) => void;
  clearHistory: () => void;
  loadHistory: () => void;
}

export const useProtocolHistoryStore = create<ProtocolHistoryStore>((set, get) => ({
  history: [],
  
  addProtocol: async (protocol) => {
    const newItem = { ...protocol, date: new Date().toISOString() };
    const newHistory = [...get().history, newItem];
    
    set({ history: newHistory });
    
    // Сохраняем в AsyncStorage
    try {
      await AsyncStorage.setItem('protocolHistory', JSON.stringify(newHistory));
    } catch (error) {
      console.error('Failed to save history:', error);
    }
  },
  
  clearHistory: async () => {
    set({ history: [] });
    try {
      await AsyncStorage.removeItem('protocolHistory');
    } catch (error) {
      console.error('Failed to clear history:', error);
    }
  },
  
  loadHistory: async () => {
    try {
      const stored = await AsyncStorage.getItem('protocolHistory');
      if (stored) {
        set({ history: JSON.parse(stored) });
      }
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  },
}));