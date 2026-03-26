import React, { useState } from 'react';
import { Bell, Plus, ShoppingCart, MapPin, CheckSquare, Calendar, MessageCircle, Settings, Home, Package, Cog, Inbox } from 'lucide-react';

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState('home');

  const days = ['Pn', 'Wt', 'Wto', 'Ws', 'Pt', 'Sob', 'Nd'];
  const dates = [21, 22, 23, 24, 25, 26, 27];

  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-100 p-4'>
      <div style={{boxShadow: '0 25px 50px rgba(168, 85, 247, 0.25), 0 0 100px rgba(168, 85, 247, 0.15), inset 0 1px 0 rgba(255,255,255,0.6)'}} className='w-full max-w-md rounded-5xl overflow-hidden bg-gradient-to-br from-purple-50 via-purple-50 to-blue-50'>
        
        {/* Header */}
        <div className='bg-gradient-to-r from-purple-200/30 to-blue-200/30 backdrop-blur-sm px-6 py-5 flex justify-between items-center rounded-t-5xl border-b border-white/50'>
          <div className='flex items-center gap-3'>
            <div className='bg-purple-200/40 rounded-2xl p-2.5'>
              <Home className='w-5 h-5 text-purple-600' />
            </div>
            <div>
              <h1 className='text-2xl font-bold text-slate-900'>Home</h1>
              <div className='text-xs text-slate-500 font-medium'>v9.7.5</div>
            </div>
          </div>
          <div className='flex items-center gap-3'>
            <div className='relative'>
              <div className='bg-white/50 backdrop-blur rounded-full p-2.5'>
                <Bell className='w-5 h-5 text-slate-600' />
              </div>
              <div className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg'>3</div>
            </div>
            <div className='w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-blue-200 overflow-hidden shadow-md'>
              <img src='https://i.pravatar.cc/40?img=12' alt='Profile' className='w-full h-full object-cover' />
            </div>
          </div>
        </div>

        {/* Greeting with Robot */}
        <div className='px-6 py-6 bg-gradient-to-b from-purple-100/40 to-transparent'>
          <div className='flex gap-5 items-center'>
            <div className='bg-white/60 backdrop-blur rounded-3xl p-4 shadow-sm flex-shrink-0'>
              <img src='/robot.png' alt='Robot' className='w-16 h-16 object-contain' />
            </div>
            <div className='flex-1'>
              <h2 className='text-2xl font-bold text-slate-900'>Witaj Mateusz,</h2>
              <p className='text-slate-600 text-sm mt-2 leading-relaxed'>Masz dziś <strong>10 zadań</strong> i <strong>1 spotkanie o 11:00.</strong></p>
            </div>
          </div>
        </div>

        {/* Task Cards Grid - 2x2 */}
        <div className='px-6 py-5 grid grid-cols-2 gap-4'>
          <div className='bg-gradient-to-br from-orange-100/80 to-orange-50/60 rounded-3xl p-5 shadow-sm hover:shadow-md transition'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='bg-gradient-to-br from-orange-300 to-orange-400 rounded-2xl p-2.5 shadow-sm'>
                <CheckSquare className='w-5 h-5 text-white' />
              </div>
              <span className='font-bold text-sm text-slate-900'>Dzisiaj</span>
            </div>
            <div className='text-4xl font-bold text-slate-900'>10</div>
            <div className='text-xs text-slate-600 mt-2'>zadań</div>
          </div>

          <div className='bg-gradient-to-br from-purple-100/80 to-purple-50/60 rounded-3xl p-5 shadow-sm hover:shadow-md transition'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-2.5 shadow-sm'>
                <CheckSquare className='w-5 h-5 text-white' />
              </div>
              <span className='font-bold text-sm text-slate-900'>Do zrobienia</span>
            </div>
            <div className='text-4xl font-bold text-slate-900'>5</div>
            <div className='text-xs text-slate-600 mt-2'>zadań</div>
          </div>

          <div className='bg-gradient-to-br from-cyan-100/80 to-cyan-50/60 rounded-3xl p-5 shadow-sm hover:shadow-md transition'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-2xl p-2.5 shadow-sm'>
                <Calendar className='w-5 h-5 text-white' />
              </div>
              <span className='font-bold text-sm text-slate-900'>Ten tydzień</span>
            </div>
            <div className='text-4xl font-bold text-slate-900'>3</div>
            <div className='text-xs text-slate-600 mt-2'>zadań</div>
          </div>

          <div className='bg-gradient-to-br from-indigo-100/80 to-indigo-50/60 rounded-3xl p-5 shadow-sm hover:shadow-md transition'>
            <div className='flex items-center gap-3 mb-4'>
              <div className='bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-2.5 shadow-sm'>
                <Inbox className='w-5 h-5 text-white' />
              </div>
              <span className='font-bold text-sm text-slate-900'>Inbox</span>
            </div>
            <div className='text-4xl font-bold text-slate-900'>15</div>
            <div className='text-xs text-slate-600 mt-2'>zadań</div>
          </div>
        </div>

        {/* Calendar Section */}
        <div className='px-6 py-5'>
          <div className='flex justify-between items-center mb-4'>
            <div className='flex items-center gap-2'>
              <Calendar className='w-5 h-5 text-purple-600' />
              <h3 className='font-bold text-slate-900'>Kalendarz</h3>
            </div>
            <span className='text-xs text-purple-600 font-semibold hover:text-purple-700 cursor-pointer'>v9.7.5 ›</span>
          </div>
          <div className='bg-white/50 backdrop-blur rounded-3xl p-5 shadow-sm'>
            <div className='grid grid-cols-7 gap-2.5 text-center'>
              {days.map((day, idx) => (
                <div key={idx}>
                  <div className='text-xs text-slate-600 font-semibold mb-2.5'>{day}</div>
                  <div className={`text-sm font-bold rounded-full w-9 h-9 flex items-center justify-center mx-auto transition ${dates[idx] === 24 ? 'bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-md' : 'text-slate-700 hover:bg-purple-100/60'}`}>
                    {dates[idx]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Nadchodzące Section */}
        <div className='px-6 py-5'>
          <div className='flex items-center gap-2 mb-4'>
            <div className='bg-purple-200/40 rounded-xl p-2'>
              <Settings className='w-5 h-5 text-purple-600' />
            </div>
            <h3 className='font-bold text-slate-900'>Nadchodzące</h3>
          </div>

          <div className='space-y-3'>
            <div className='flex items-center gap-3 bg-white/40 backdrop-blur rounded-2xl p-4 shadow-sm hover:shadow-md transition'>
              <div className='w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 flex-shrink-0 shadow-md'></div>
              <div className='flex-1 min-w-0'>
                <p className='text-sm font-semibold text-slate-900'>11:00</p>
                <p className='text-xs text-slate-700'>Umówione spotkanie z zespołem</p>
              </div>
            </div>

            <div className='flex items-center gap-3 bg-white/40 backdrop-blur rounded-2xl p-4 shadow-sm hover:shadow-md transition'>
              <div className='w-3 h-3 rounded-full bg-gradient-to-r from-orange-400 to-orange-500 flex-shrink-0 shadow-md'></div>
              <div className='flex-1 min-w-0'>
                <p className='text-sm font-semibold text-slate-900'>15:30</p>
                <p className='text-xs text-slate-700'>Przegląd zadań tygodniowych</p>
              </div>
            </div>
          </div>
        </div>

        {/* Szybkie akcje */}
        <div className='px-6 py-5'>
          <h3 className='font-bold text-slate-900 mb-4'>Szybkie akcje</h3>
          <div className='grid grid-cols-4 gap-3'>
            <div className='bg-gradient-to-br from-orange-200/70 to-orange-100/50 rounded-2xl p-4 text-center cursor-pointer hover:shadow-lg hover:scale-105 transition transform'>
              <Plus className='w-6 h-6 text-orange-600 mx-auto mb-2' />
              <span className='text-xs font-semibold text-slate-900'>Nowe zadanie</span>
            </div>
            <div className='bg-gradient-to-br from-cyan-200/70 to-cyan-100/50 rounded-2xl p-4 text-center cursor-pointer hover:shadow-lg hover:scale-105 transition transform'>
              <ShoppingCart className='w-6 h-6 text-cyan-600 mx-auto mb-2' />
              <span className='text-xs font-semibold text-slate-900'>Lista zakupów</span>
            </div>
            <div className='bg-gradient-to-br from-blue-200/70 to-blue-100/50 rounded-2xl p-4 text-center cursor-pointer hover:shadow-lg hover:scale-105 transition transform'>
              <MapPin className='w-6 h-6 text-blue-600 mx-auto mb-2' />
              <span className='text-xs font-semibold text-slate-900'>Pomysty</span>
            </div>
            <div className='bg-gradient-to-br from-amber-200/70 to-amber-100/50 rounded-2xl p-4 text-center cursor-pointer hover:shadow-lg hover:scale-105 transition transform'>
              <Home className='w-6 h-6 text-amber-600 mx-auto mb-2' />
              <span className='text-xs font-semibold text-slate-900'>Adres Ania</span>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className='bg-white/30 backdrop-blur-md px-6 py-4 flex justify-around items-center border-t border-white/50 rounded-b-5xl'>
          <button onClick={() => setActiveTab('home')} className='flex flex-col items-center gap-2 transition' style={{color: activeTab === 'home' ? '#5b21b6' : '#d1d5db'}}>
            <div className={`p-2.5 rounded-2xl transition ${activeTab === 'home' ? 'bg-purple-200/40' : 'bg-transparent'}`}>
              <Home className='w-6 h-6' />
            </div>
            <span className='text-xs font-medium'>Home</span>
          </button>
          <button onClick={() => setActiveTab('chat')} className='flex flex-col items-center gap-2 transition' style={{color: activeTab === 'chat' ? '#5b21b6' : '#d1d5db'}}>
            <div className={`p-2.5 rounded-2xl transition ${activeTab === 'chat' ? 'bg-purple-200/40' : 'bg-transparent'}`}>
              <MessageCircle className='w-6 h-6' />
            </div>
            <span className='text-xs font-medium'>Czat</span>
          </button>
          <button onClick={() => setActiveTab('calendar')} className='flex flex-col items-center gap-2 transition' style={{color: activeTab === 'calendar' ? '#5b21b6' : '#d1d5db'}}>
            <div className={`p-2.5 rounded-2xl transition ${activeTab === 'calendar' ? 'bg-purple-200/40' : 'bg-transparent'}`}>
              <Calendar className='w-6 h-6' />
            </div>
            <span className='text-xs font-medium'>Kalendarz</span>
          </button>
          <button onClick={() => setActiveTab('projects')} className='flex flex-col items-center gap-2 transition' style={{color: activeTab === 'projects' ? '#5b21b6' : '#d1d5db'}}>
            <div className={`p-2.5 rounded-2xl transition ${activeTab === 'projects' ? 'bg-purple-200/40' : 'bg-transparent'}`}>
              <Package className='w-6 h-6' />
            </div>
            <span className='text-xs font-medium'>Projekty</span>
          </button>
          <button onClick={() => setActiveTab('settings')} className='flex flex-col items-center gap-2 transition' style={{color: activeTab === 'settings' ? '#5b21b6' : '#d1d5db'}}>
            <div className={`p-2.5 rounded-2xl transition ${activeTab === 'settings' ? 'bg-purple-200/40' : 'bg-transparent'}`}>
              <Cog className='w-6 h-6' />
            </div>
            <span className='text-xs font-medium'>Ustawienia</span>
          </button>
        </div>
      </div>
    </div>
  );
}
