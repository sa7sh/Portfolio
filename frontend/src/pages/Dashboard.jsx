import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard() {
  const { user, logout, updateUser } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('inquiries'); // 'inquiries' | 'settings'

  // Settings form state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    username: user?.username || '',
    password: ''
  });
  const [settingsStatus, setSettingsStatus] = useState({ type: '', message: '' });
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name,
        username: user.username,
        password: ''
      });
    }
  }, [user]);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem('token');
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const response = await fetch(`${apiUrl}/api/messages`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await response.json();
        
        if (data.success) {
          setMessages(data.data);
        } else {
          setError(data.message || 'Failed to fetch messages');
        }
      } catch (err) {
        setError('Server error');
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Are you sure you want to delete this inquiry?')) return;

    try {
      const token = localStorage.getItem('token');
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/messages/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        setMessages(messages.filter(msg => msg._id !== id));
      } else {
        alert(data.message || 'Failed to delete message');
      }
    } catch (err) {
      alert('Server error');
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setSettingsStatus({ type: '', message: '' });
    setIsUpdating(true);

    try {
      const token = localStorage.getItem('token');
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/api/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(profileData)
      });

      const data = await response.json();

      if (data.success) {
        updateUser(data.user);
        setSettingsStatus({ type: 'success', message: 'Profile updated successfully!' });
        setProfileData(prev => ({ ...prev, password: '' }));
      } else {
        setSettingsStatus({ type: 'error', message: data.message || 'Update failed' });
      }
    } catch (err) {
      setSettingsStatus({ type: 'error', message: 'Server error. Please try again.' });
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      {/* Top Navbar */}
      <nav className="border-b border-[#2a2a2a] bg-[#151515]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold">Portfolio<span className="text-indigo-500">CMS</span></div>
          <div className="flex items-center gap-6">
            <span className="text-sm text-neutral-400">Welcome, {user?.name}</span>
            <button
              onClick={logout}
              className="text-sm text-red-400 hover:text-red-300 transition-colors border border-red-500/30 px-4 py-2 rounded-full hover:bg-red-500/10"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-neutral-400">Manage your portfolio content and view messages.</p>
          </div>
          
          {/* Tabs */}
          <div className="flex bg-[#151515] p-1 rounded-lg border border-[#2a2a2a]">
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'inquiries' ? 'bg-indigo-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Inquiries
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === 'settings' ? 'bg-indigo-600 text-white shadow-lg' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Account Settings
            </button>
          </div>
        </div>

        {activeTab === 'inquiries' ? (
          <>
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-[#151515] border border-[#2a2a2a] p-6 rounded-xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="text-neutral-400 text-sm font-semibold uppercase tracking-wider mb-2">Total Messages</div>
                <div className="text-5xl font-bold text-white">{messages.length}</div>
              </div>
            </div>

            {/* Messages List */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Recent Inquiries
              </h2>

              {loading ? (
                <div className="flex justify-center py-20">
                  <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : error ? (
                <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg">{error}</div>
              ) : messages.length === 0 ? (
                <div className="p-10 text-center border border-[#2a2a2a] border-dashed rounded-xl text-neutral-500">
                  No messages yet. They will appear here when someone fills out your contact form.
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div key={msg._id} className="bg-[#151515] border border-[#2a2a2a] p-6 rounded-xl hover:border-indigo-500/50 transition-colors group/msg">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-[#2a2a2a]">
                        <div>
                          <div className="font-semibold text-lg flex items-center gap-2">
                            {msg.subject}
                            <button
                              onClick={() => handleDeleteMessage(msg._id)}
                              className="opacity-0 group-hover/msg:opacity-100 p-1 text-red-500 hover:bg-red-500/10 rounded transition-all"
                              title="Delete inquiry"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                          <div className="text-sm text-neutral-400">From: {msg.name} ({msg.email})</div>
                        </div>
                        <div className="text-xs text-neutral-500 whitespace-nowrap bg-[#0a0a0a] px-3 py-1 rounded-full border border-[#2a2a2a]">
                          {new Date(msg.createdAt).toLocaleString()}
                        </div>
                      </div>
                      <div className="text-neutral-300 leading-relaxed whitespace-pre-wrap">
                        {msg.message}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          /* Settings Tab */
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <svg className="w-6 h-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Account Settings
            </h2>

            <div className="bg-[#151515] border border-[#2a2a2a] p-8 rounded-xl shadow-xl">
              {settingsStatus.message && (
                <div className={`mb-6 p-4 rounded-lg border text-sm ${
                  settingsStatus.type === 'success' 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                    : 'bg-red-500/10 border-red-500/30 text-red-400'
                }`}>
                  {settingsStatus.message}
                </div>
              )}

              <form onSubmit={handleProfileUpdate} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Display Name</label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] text-white focus:outline-none focus:border-indigo-500 transition-colors rounded-lg"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">Username</label>
                  <input
                    type="text"
                    value={profileData.username}
                    onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] text-white focus:outline-none focus:border-indigo-500 transition-colors rounded-lg"
                    placeholder="admin_username"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">New Password (Leave blank to keep current)</label>
                  <input
                    type="password"
                    value={profileData.password}
                    onChange={(e) => setProfileData({ ...profileData, password: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#2a2a2a] text-white focus:outline-none focus:border-indigo-500 transition-colors rounded-lg"
                    placeholder="••••••••"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isUpdating}
                  className="w-full px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold tracking-wide transition-colors rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isUpdating ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : 'Update Profile'}
                </button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
