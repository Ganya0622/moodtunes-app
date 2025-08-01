import { useState } from 'react';
import { fetchSongsForMood } from '../api/songApi';
import { useMoodStore } from '../store/moodStore';
import Loader from './Loader';

export default function MoodSelector() {
  const [mood, setMood] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const setMoodSongs = useMoodStore(s => s.setMoodSongs);
  const addPlaylist = useMoodStore(s => s.addPlaylist);
  const songs = useMoodStore(s => s.moodSongs);

  const handleSubmit = async () => {
    try {
      setError('');
      setLoading(true);
      const data = await fetchSongsForMood(mood);
      setMoodSongs(data);
      addPlaylist(mood, data);
    } catch (err) {
      setError('Please enter your mood');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 flex flex-col items-center space-y-4">
      <input
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        className="border p-2 rounded-md w-full max-w-md"
        placeholder="Enter mood (e.g., happy, sad)"
      />
      <button onClick={handleSubmit} className="bg-indigo-600 text-white px-4 py-2 rounded">
        Get Songs
      </button>
      {loading && <Loader />}
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
}
