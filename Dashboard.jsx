import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [settings, setSettings] = useState({ prefix: '!', welcomeMsg: true, language: 'English' });
  const [loading, setLoading] = useState(false);

  const saveSettings = async () => {
    setLoading(true);
    await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    setLoading(false);
    alert("Settings Saved!");
  };

  return (
    <div className="flex h-screen bg-[#0f111a] text-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-[#161925] flex flex-col border-r border-gray-800/50">
        <div className="p-6 text-2xl font-black text-blue-500 tracking-tighter text-center">DRASHBOARD</div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600/10 text-blue-500 rounded-xl border border-blue-600/20">🏠 General</button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 rounded-xl text-gray-400">🛡️ Moderation</button>
          <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-800/50 rounded-xl text-gray-400">📊 Analytics</button>
        </nav>
        <div className="p-4 bg-[#11131f] border-t border-gray-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">U</div>
          <div><p className="text-sm font-bold">Admin User</p><p className="text-xs text-gray-500">Connected</p></div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 border-b border-gray-800/50 flex items-center justify-between px-8 bg-[#0f111a]">
          <span className="text-gray-400 text-sm">Server / <span className="text-white">Main Server</span></span>
          <button onClick={saveSettings} disabled={loading} className="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-lg font-bold transition disabled:opacity-50">
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </header>

        <div className="p-8 max-w-5xl mx-auto w-full">
          <h2 className="text-3xl font-bold mb-6">Bot Configuration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#161925] p-6 rounded-2xl border border-gray-800">
              <h3 className="text-gray-400 text-sm font-bold uppercase mb-4">Command Prefix</h3>
              <input type="text" value={settings.prefix} onChange={(e) => setSettings({...settings, prefix: e.target.value})} className="w-full bg-[#0f111a] border border-gray-700 rounded-xl px-4 py-3 focus:border-blue-500 outline-none text-xl"/>
            </div>

            <div className="bg-[#161925] p-6 rounded-2xl border border-gray-800 flex justify-between items-center">
              <div>
                <h3 className="text-gray-400 text-sm font-bold uppercase">Welcome Module</h3>
                <p className="text-xs text-gray-500">Sends a message when users join</p>
              </div>
              <button onClick={() => setSettings({...settings, welcomeMsg: !settings.welcomeMsg})} className={`w-12 h-6 rounded-full transition ${settings.welcomeMsg ? 'bg-green-500' : 'bg-gray-600'} relative`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.welcomeMsg ? 'right-1' : 'left-1'}`}></div>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;