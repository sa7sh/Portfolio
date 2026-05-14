import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-neutral-400">Manage your portfolio content and view messages.</p>
        </div>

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
                <div key={msg._id} className="bg-[#151515] border border-[#2a2a2a] p-6 rounded-xl hover:border-indigo-500/50 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-[#2a2a2a]">
                    <div>
                      <div className="font-semibold text-lg">{msg.subject}</div>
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
      </main>
    </div>
  );
}
