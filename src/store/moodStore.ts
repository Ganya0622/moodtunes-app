import { create } from 'zustand';
import { Song, Playlist } from '../types';

interface MoodState {
  moodSongs: Song[];
  playlists: Playlist[];
  setMoodSongs: (songs: Song[]) => void;
  addPlaylist: (mood: string, songs: Song[]) => void;
  deletePlaylist: (id: string) => void;
}

export const useMoodStore = create<MoodState>((set) => ({
  moodSongs: [],
  playlists: JSON.parse(localStorage.getItem("playlists") || "[]"),
  
  setMoodSongs: (songs) => set({ moodSongs: songs }),

  addPlaylist: (mood, songs) =>
    set((state) => {
      const newList = [...state.playlists, { id: Date.now().toString(), mood, songs }];
      localStorage.setItem("playlists", JSON.stringify(newList));
      return { playlists: newList };
    }),

  deletePlaylist: (id) =>
    set((state) => {
      const newList = state.playlists.filter(p => p.id !== id);
      localStorage.setItem("playlists", JSON.stringify(newList));
      return { playlists: newList };
    }),
}));
