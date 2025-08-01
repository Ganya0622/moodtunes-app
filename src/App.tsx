import { useState } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import MoodSelector from './components/MoodSelector';
import SongList from './components/SongList';
import PlaylistManager from './components/PlaylistManager';
import GeminiChat from './components/GeminiChat';

export default function App() {
  const [tab, setTab] = useState('Discover');

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-100 to-white text-gray-800">
      <Header />
      <Tabs active={tab} onChange={setTab} />
      {tab === 'Discover' && <>
        <MoodSelector />
        <SongList />
        
      </>}
      {tab === 'Playlists' && <PlaylistManager />}
      {tab === 'Ask AI' && <GeminiChat />}
    </div>
  );
}
