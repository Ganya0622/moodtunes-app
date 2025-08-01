export default function Tabs({ active, onChange }: { active: string; onChange: (tab: string) => void }) {
  const tabs = ['Discover', 'Playlists', 'Ask AI'];
  return (
    <div className="flex justify-center space-x-4 p-4">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-4 py-2 rounded ${active === tab ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-800'}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
