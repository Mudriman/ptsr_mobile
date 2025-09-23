import { create } from 'zustand';

interface Attack {
  id: string;
  date: string;
  state: string;
  protocol: Array<{ title: string; action: string }>;
  feedback?: number;
}

interface AttackHistoryStore {
  attacks: Attack[];
  addAttack: (attack: Attack) => void;
  updateFeedback: (id: string, feedback: number) => void;
  removeAttack: (id: string) => void;
}

export const useAttackHistoryStore = create<AttackHistoryStore>((set) => ({
  attacks: [],
  addAttack: (newAttack) =>
    set((state) => {
      console.log("[Store] addAttack", newAttack, "before:", state.attacks);
      const updated = [...state.attacks, newAttack];
      console.log("[Store] updated attacks:", updated);
      return { attacks: updated };
    }),
  updateFeedback: (id, feedback) =>
    set((state) => {
      console.log("[Store] updateFeedback", { id, feedback }, "before:", state.attacks);
      const updatedAttacks = state.attacks.map((a) =>
        a.id === id ? { ...a, feedback } : a
      );
      console.log("[Store] after update:", updatedAttacks);
      return { attacks: updatedAttacks };
    }),
  removeAttack: (id) =>
    set((state) => {
      console.log("[Store] removeAttack", id, "before:", state.attacks);
      const updated = state.attacks.filter((a) => a.id !== id);
      console.log("[Store] after remove:", updated);
      return { attacks: updated };
    }),
}));
