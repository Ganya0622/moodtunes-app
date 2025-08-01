export interface Song {
  title: string;
  artist: string;
}

export interface Playlist {
  id: string;
  mood: string;
  songs: Song[];
}