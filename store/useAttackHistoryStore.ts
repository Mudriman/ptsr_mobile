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
      return {
        attacks: [...state.attacks, newAttack],
      };
    }),
  updateFeedback: (id, feedback) =>
    set((state) => {
      const updatedAttacks = state.attacks.map((a) =>
        a.id === id ? { ...a, feedback } : a
      );
      return { attacks: updatedAttacks };
    }),
  removeAttack: (id) =>
    set((state) => ({
      attacks: state.attacks.filter((a) => a.id !== id),
    })),
}));