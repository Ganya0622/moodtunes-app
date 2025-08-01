import { useMoodStore } from '../store/moodStore';

export default function PlaylistManager() {
  const playlists = useMoodStore(s => s.playlists);
  const deletePlaylist = useMoodStore(s => s.deletePlaylist);

  if (!playlists.length) return <p className="text-center p-4">No playlists yet.</p>;

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {playlists.map(pl => (
        <div key={pl.id} className="bg-gray-100 p-4 rounded shadow">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-indigo-700">{pl.mood}</h3>
            <button onClick={() => deletePlaylist(pl.id)} className="text-red-500">🗑</button>
          </div>
          {pl.songs.map((s, i) => (
            <div key={i}>
              <strong>{s.title}</strong> <span className="text-sm text-gray-500">- {s.artist}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
