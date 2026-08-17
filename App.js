import React, { useState } from 'react';

export default function OurLittleWorldApp() {
  const [currentTab, setCurrentTab] = useState('home');
  const [user, setUser] = useState('Hundi'); // Hundi or Abi
  const [userMood, setUserMood] = useState('🥰 Loved');
  const [partnerMood, setPartnerMood] = useState('😊 Happy');
  const [showMoodPicker, setShowMoodPicker] = useState(true);

  // Mood selector screen on first launch
  if (showMoodPicker) {
    return (
      <div className="min-h-screen bg-rose-50 flex flex-col justify-center items-center p-6 text-center">
        <h1 className="text-2xl font-bold text-rose-600 mb-2">❤️ Good Morning, {user}!</h1>
        <p className="text-sm text-gray-600 mb-6">Select your mood for today to notify Abi:</p>
        
        <div className="grid grid-cols-3 gap-4 w-full max-w-xs mb-8">
          {['🥰 Loved', '😊 Happy', '🥺 Upset', '😡 Angry', '😴 Tired', '🌸 Period'].map((m) => (
            <button 
              key={m}
              onClick={() => { setUserMood(m); setShowMoodPicker(false); }}
              className="bg-white p-4 rounded-2xl shadow-sm border border-rose-100 font-medium text-xs text-rose-700 active:scale-95 transition-transform"
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-rose-50/50 text-slate-800 pb-20 font-sans">
      {/* Header */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md px-4 py-3 border-b border-rose-100 flex justify-between items-center z-30">
        <button className="text-xl text-rose-600">☰</button>
        <div className="text-center">
          <h1 className="text-base font-bold text-rose-600">❤️ Our Little World</h1>
          <p className="text-[10px] text-gray-500 font-medium">Abi ❤️ Hundi</p>
        </div>
        <button className="text-xl text-rose-600">🔔</button>
      </header>

      {/* Main Content Render */}
      <main className="p-4 max-w-md mx-auto">
        {currentTab === 'home' && (
          <div className="space-y-4">
            {/* Relationship Card */}
            <div className="bg-gradient-to-br from-rose-500 to-pink-600 text-white p-5 rounded-3xl shadow-lg">
              <span className="text-[10px] bg-white/20 px-2.5 py-1 rounded-full uppercase font-semibold">🔐 Private World</span>
              <h2 className="text-xl font-bold mt-2">Welcome Back, {user} ❤️</h2>
              <p className="text-xs text-rose-100 mt-1">Abi is feeling: <span className="font-bold">{partnerMood}</span></p>
            </div>

            {/* Counter */}
            <div className="bg-white p-4 rounded-2xl border border-rose-100 text-center shadow-sm">
              <span className="text-xs text-rose-500 uppercase font-bold tracking-wider">❤️ Days Together</span>
              <div className="text-3xl font-black text-rose-600 my-1">1,248 Days</div>
              <p className="text-xs text-gray-400">3 Years • 5 Months</p>
            </div>

            {/* Quick App Icons Grid */}
            <div className="grid grid-cols-4 gap-3 pt-2">
              {[
                { name: 'Love Notes', icon: '💌' },
                { name: 'Calendar', icon: '📅' },
                { name: 'Our Story', icon: '📖' },
                { name: 'Gallery', icon: '🖼️' },
                { name: 'Private Chat', icon: '💬' },
                { name: 'Games', icon: '🎮' },
                { name: 'Challenges', icon: '🔥' },
                { name: 'Spiritual', icon: '🙏' },
              ].map((app, i) => (
                <button key={i} className="flex flex-col items-center p-3 rounded-2xl bg-white border border-rose-100 shadow-sm">
                  <span className="text-2xl">{app.icon}</span>
                  <span className="text-[10px] font-medium text-gray-700 mt-1">{app.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {currentTab === 'chat' && (
          <div className="bg-white p-4 rounded-2xl border border-rose-100 h-[70vh] flex flex-col justify-between shadow-sm">
            <div className="border-b border-rose-100 pb-2 font-bold text-center text-rose-600">💬 Chat with Abi</div>
            <div className="space-y-2 text-xs">
              <div className="bg-rose-100 p-2.5 rounded-xl max-w-[80%] text-rose-900">Good morning my love! ❤️</div>
              <div className="bg-gray-100 p-2.5 rounded-xl max-w-[80%] ml-auto text-gray-800">Good morning Abi! Have a wonderful day.</div>
            </div>
            <div className="flex gap-2 pt-2 border-t border-rose-100">
              <input type="text" placeholder="Type message..." className="flex-1 bg-rose-50 px-3 py-2 rounded-full text-xs outline-none" />
              <button className="bg-rose-500 text-white px-4 py-2 rounded-full text-xs font-bold">Send</button>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-rose-100 px-6 py-2 flex justify-between items-center z-30 shadow-md">
        <button onClick={() => setCurrentTab('home')} className={`flex flex-col items-center ${currentTab === 'home' ? 'text-rose-600' : 'text-gray-400'}`}>
          <span className="text-lg">🏠</span>
          <span className="text-[10px]">Home</span>
        </button>
        <button onClick={() => setCurrentTab('chat')} className="bg-rose-500 text-white p-3 rounded-full -mt-5 border-4 border-white shadow-lg">
          <span className="text-lg">💬</span>
        </button>
        <button onClick={() => setCurrentTab('story')} className={`flex flex-col items-center ${currentTab === 'story' ? 'text-rose-600' : 'text-gray-400'}`}>
          <span className="text-lg">📖</span>
          <span className="text-[10px]">Story</span>
        </button>
      </nav>
    </div>
  );
            }
  
