import { create } from "zustand";

type GenderPreference = "male" | "female" | "both";

type Topic = {
  id: string;
  label: string;
  subtitle: string;
};

type AppState = {
  genderPreference: GenderPreference;
  selectedTopic: Topic;
  isSearching: boolean;
  callSeconds: number;
  setGenderPreference: (preference: GenderPreference) => void;
  setSelectedTopic: (topic: Topic) => void;
  startSearching: () => void;
  stopSearching: () => void;
  tickCall: () => void;
};

export const topics: Topic[] = [
  { id: "intro", label: "Introduce Yourself", subtitle: "Warm-up conversation" },
  { id: "travel", label: "Travel and Culture", subtitle: "Favorite places" },
  { id: "career", label: "Dream Job", subtitle: "Career goals" },
  { id: "tech", label: "Technology", subtitle: "Modern tools" }
];

export const useAppStore = create<AppState>((set) => ({
  genderPreference: "both",
  selectedTopic: topics[1],
  isSearching: false,
  callSeconds: 272,
  setGenderPreference: (genderPreference) => set({ genderPreference }),
  setSelectedTopic: (selectedTopic) => set({ selectedTopic }),
  startSearching: () => set({ isSearching: true }),
  stopSearching: () => set({ isSearching: false }),
  tickCall: () => set((state) => ({ callSeconds: state.callSeconds + 1 }))
}));

