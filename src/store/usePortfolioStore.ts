import { create } from "zustand";

interface PortfolioState {
  activeProject: string | null;
  setActiveProject: (id: string | null) => void;
  introComplete: boolean;
  setIntroComplete: () => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  activeProject: null,
  setActiveProject: (id) => set({ activeProject: id }),
  introComplete: false,
  setIntroComplete: () => set({ introComplete: true }),
}));
