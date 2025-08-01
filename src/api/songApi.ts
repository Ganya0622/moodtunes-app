import { Song } from '../types';

const API_KEY = "7836da2f7f509b2959abcc5d5a4a0b76"; // Replace with yours

export async function fetchSongsForMood(mood: string): Promise<Song[]> {
  const res = await fetch(
    `https://ws.audioscrobbler.com/2.0/?method=tag.gettoptracks&tag=${mood}&api_key=${API_KEY}&format=json`
  );
  const data = await res.json();

  if (!data.tracks?.track) throw new Error("No songs found");

  return data.tracks.track.slice(0, 5).map((track: any) => ({
    title: track.name,
    artist: track.artist.name,
  }));
}
