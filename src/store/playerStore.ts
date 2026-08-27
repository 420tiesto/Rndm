import { create } from 'zustand';
import { Track } from '../mockData';

interface PlayerState {
  queue: Track[];
  currentTrack: Track | null;
  isPlaying: boolean;
  isPlayerModalVisible: boolean;

  // Actions
  setQueue: (tracks: Track[]) => void;
  playTrack: (track: Track) => void;
  pause: () => void;
  resume: () => void;
  togglePlayPause: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  setPlayerModalVisible: (visible: boolean) => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  queue: [],
  currentTrack: null,
  isPlaying: false,
  isPlayerModalVisible: false,

  setQueue: (tracks) => set({ queue: tracks }),

  playTrack: (track) => {
    // We will sync with react-native-track-player in the player component/service
    set({ currentTrack: track, isPlaying: true });
  },

  pause: () => set({ isPlaying: false }),

  resume: () => {
    if (get().currentTrack) {
      set({ isPlaying: true });
    }
  },

  togglePlayPause: () => {
    const state = get();
    if (state.currentTrack) {
      set({ isPlaying: !state.isPlaying });
    }
  },

  nextTrack: () => {
    const { queue, currentTrack } = get();
    if (!currentTrack || queue.length === 0) return;

    const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % queue.length;
    set({ currentTrack: queue[nextIndex], isPlaying: true });
  },

  prevTrack: () => {
    const { queue, currentTrack } = get();
    if (!currentTrack || queue.length === 0) return;

    const currentIndex = queue.findIndex(t => t.id === currentTrack.id);
    // Go to previous or loop to the end if at the beginning
    const prevIndex = currentIndex - 1 < 0 ? queue.length - 1 : currentIndex - 1;
    set({ currentTrack: queue[prevIndex], isPlaying: true });
  },

  setPlayerModalVisible: (visible) => set({ isPlayerModalVisible: visible }),
}));
