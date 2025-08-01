import { useMoodStore } from '../store/moodStore';

export default function SongList() {
  const songs = useMoodStore(s => s.moodSongs);
  if (!songs.length) return null;

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {songs.map((song, i) => (
        <div key={i} className="bg-white shadow p-4 rounded">
          <h2 className="font-semibold">{song.title}</h2>
          <p className="text-sm text-gray-600">{song.artist}</p>
        </div>
      ))}
    </div>
  );
}
