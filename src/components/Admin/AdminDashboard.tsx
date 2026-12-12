import React, { useCallback, useEffect, useState } from 'react';
import {
  Lock,
  LogOut,
  Search,
  RefreshCw,
  Trash2,
  Mail,
  Clock,
  CheckCircle2,
  Eye,
  Reply,
  Sparkles,
  ArrowLeft,
  AlertCircle,
  ArrowUpDown,
  Loader2,
} from 'lucide-react';

type MessageStatus = 'New' | 'Read' | 'Replied';

interface AdminMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
  submissionDate?: string;
  createdAt: string;
}

interface MessageCounts {
  total: number;
  New: number;
  Read: number;
  Replied: number;
}

const TOKEN_STORAGE_KEY = 'thina_admin_token';

const STATUS_BADGES: Record<MessageStatus, string> = {
  New: 'border-[#C9A24D] bg-[#C9A24D]/15 text-[#C9A24D]',
  Read: 'border-white/25 bg-[#0F2238] text-white/85',
  Replied: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300',
};

export const AdminDashboard: React.FC = () => {
  const apiBase = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

  const [token, setToken] = useState<string>(() =>
    typeof window !== 'undefined' ? sessionStorage.getItem(TOKEN_STORAGE_KEY) || '' : ''
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [counts, setCounts] = useState<MessageCounts>({
    total: 0,
    New: 0,
    Read: 0,
    Replied: 0,
  });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'All' | MessageStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [actionError, setActionError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setMessages([]);
    setSelectedId(null);
  }, []);

  const fetchMessages = useCallback(async () => {
    if (!token) return;
    setLoadingMessages(true);
    setActionError('');
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'All') params.set('status', statusFilter);
      if (searchQuery.trim()) params.set('search', searchQuery.trim());
      params.set('sort', sortOrder);

      const response = await fetch(`${apiBase}/api/admin/messages?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401 || response.status === 403) {
        handleLogout();
        setLoginError('Session expired. Please log in again.');
        return;
      }

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Failed to load messages.');
      }

      setMessages(result.data || []);
      if (result.counts) setCounts(result.counts);
      if (result.data?.length > 0) {
        setSelectedId((prev) =>
          result.data.some((m: AdminMessage) => m._id === prev) ? prev : result.data[0]._id
        );
      } else {
        setSelectedId(null);
      }
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Unable to fetch messages.'
      );
    } finally {
      setLoadingMessages(false);
    }
  }, [apiBase, handleLogout, searchQuery, sortOrder, statusFilter, token]);

  useEffect(() => {
    if (token) {
      fetchMessages();
    }
  }, [token, fetchMessages]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setLoginError('Please enter both administrator email and password.');
      return;
    }

    setLoginLoading(true);
    setLoginError('');
    try {
      const response = await fetch(`${apiBase}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success || !result?.token) {
        throw new Error(result?.message || 'Authentication failed.');
      }

      sessionStorage.setItem(TOKEN_STORAGE_KEY, result.token);
      setToken(result.token);
      setPassword('');
    } catch (error) {
      setLoginError(
        error instanceof Error ? error.message : 'Unable to sign in.'
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, status: MessageStatus) => {
    setActionError('');
    try {
      const response = await fetch(`${apiBase}/api/admin/messages/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      if (response.status === 401 || response.status === 403) {
        handleLogout();
        return;
      }

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Failed to update status.');
      }

      await fetchMessages();
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Could not update message status.'
      );
    }
  };

  const handleDelete = async (id: string) => {
    setActionError('');
    try {
      const response = await fetch(`${apiBase}/api/admin/messages/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 401 || response.status === 403) {
        handleLogout();
        return;
      }

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Failed to delete message.');
      }

      setConfirmDeleteId(null);
      await fetchMessages();
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : 'Could not delete message.'
      );
    }
  };

  const selectedMessage = messages.find((m) => m._id === selectedId) || null;

  if (!token) {
    return (
      <div className="min-h-screen bg-[#0F2238] text-white flex flex-col items-center justify-center px-5 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#C9A24D]/35 bg-[#17324A] p-8 shadow-[0_24px_60px_rgba(4,3,7,0.5)]">
          <a
            href="/"
            className="inline-flex items-center gap-2 font-mono-code text-xs text-[#C9A24D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </a>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#C9A24D]/45 bg-[#0F2238] text-[#C9A24D]">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-white">
                THINA<span className="text-[#C9A24D]">.DEV</span> ADMIN
              </h1>
              <p className="font-mono-code text-[11px] uppercase tracking-wider text-white/70">
                Protected Message Console
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-white"
              >
                Administrator Email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@thina.dev"
                autoComplete="username"
                className="w-full rounded-xl border border-[#C9A24D]/30 bg-[#0F2238] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-[#C9A24D]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block font-mono-code text-xs uppercase tracking-wider text-white"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                autoComplete="current-password"
                className="w-full rounded-xl border border-[#C9A24D]/30 bg-[#0F2238] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-[#C9A24D]"
              />
            </div>

            {loginError && (
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-500/15 p-3.5 text-xs text-rose-100">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C9A24D] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#040307] transition-colors hover:bg-white hover:text-[#0F2238] disabled:opacity-60"
            >
              {loginLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F2238] text-white">
      {/* Top Bar */}
      <header className="border-b border-[#C9A24D]/25 bg-[#0A1A2A]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/35 bg-[#17324A] px-3.5 py-1.5 font-mono-code text-xs text-white hover:border-[#C9A24D]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#C9A24D]" />
              <span>Portfolio</span>
            </a>
            <div>
              <h1 className="font-display text-xl font-extrabold tracking-wide text-white">
                THINA<span className="text-[#C9A24D]">.DEV</span> INBOX
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchMessages}
              disabled={loadingMessages}
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/40 bg-[#17324A] px-4 py-2 text-xs font-medium text-white hover:border-[#C9A24D] disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[#C9A24D] ${loadingMessages ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A24D] px-4 py-2 text-xs font-bold text-[#040307] hover:bg-white hover:text-[#0F2238]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: 'Total Messages', value: counts.total },
            { label: 'New', value: counts.New },
            { label: 'Read', value: counts.Read },
            { label: 'Replied', value: counts.Replied },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#C9A24D]/25 bg-[#17324A] p-4"
            >
              <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#C9A24D]">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-white">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Search, Filter & Sort Controls */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[#C9A24D]/25 bg-[#17324A] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A24D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by visitor name or email..."
              className="w-full rounded-xl border border-[#C9A24D]/30 bg-[#0F2238] py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/45 outline-none focus:border-[#C9A24D]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'New', 'Read', 'Replied'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  statusFilter === status
                    ? 'bg-[#C9A24D] text-[#040307]'
                    : 'border border-[#C9A24D]/30 bg-[#0F2238] text-white hover:border-[#C9A24D]'
                }`}
              >
                {status}
              </button>
            ))}

            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/35 bg-[#0F2238] px-3.5 py-1.5 text-xs font-medium text-[#C9A24D] hover:border-[#C9A24D]"
            >
              <ArrowUpDown className="h-3.5 w-3.5" />
              <span>{sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}</span>
            </button>
          </div>
        </div>

        {actionError && (
          <div className="flex items-start gap-2.5 rounded-2xl border border-rose-400/40 bg-rose-500/15 p-4 text-sm text-rose-100">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
            <span>{actionError}</span>
          </div>
        )}

        {/* Messages Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Message List */}
          <div className="lg:col-span-5 space-y-3">
            {messages.length === 0 ? (
              <div className="rounded-2xl border border-[#C9A24D]/25 bg-[#17324A] p-8 text-center text-sm text-white/75">
                {loadingMessages ? 'Loading messages...' : 'No messages match your current filters.'}
              </div>
            ) : (
              messages.map((msg) => {
                const isSelected = msg._id === selectedId;
                return (
                  <button
                    key={msg._id}
                    type="button"
                    onClick={() => {
                      setSelectedId(msg._id);
                      setConfirmDeleteId(null);
                    }}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-[#C9A24D] bg-[#17324A] shadow-[0_12px_28px_rgba(4,3,7,0.4)]'
                        : 'border-[#C9A24D]/20 bg-[#17324A]/70 hover:border-[#C9A24D]/55'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-heading text-sm font-bold text-white">
                        {msg.name}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] ${
                          STATUS_BADGES[msg.status]
                        }`}
                      >
                        {msg.status}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate font-mono-code text-xs text-[#C9A24D]">
                      {msg.email}
                    </p>
                    <p className="mt-2 truncate text-xs font-medium text-white/90">
                      {msg.subject}
                    </p>
                    <p className="mt-1 line-clamp-1 text-xs text-white/65">
                      {msg.message}
                    </p>
                  </button>
                );
              })
            )}
          </div>

          {/* Right Message Detail */}
          <div className="lg:col-span-7">
            {selectedMessage ? (
              <div className="rounded-3xl border border-[#C9A24D]/35 bg-[#17324A] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C9A24D]/20 pb-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="font-display text-2xl font-extrabold text-white">
                        {selectedMessage.name}
                      </h2>
                      <span
                        className={`rounded-full border px-3 py-0.5 font-mono-code text-[11px] ${
                          STATUS_BADGES[selectedMessage.status]
                        }`}
                      >
                        {selectedMessage.status}
                      </span>
                    </div>
                    <a
                      href={`mailto:${selectedMessage.email}`}
                      className="mt-1 inline-flex items-center gap-1.5 font-mono-code text-xs text-[#C9A24D] hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>{selectedMessage.email}</span>
                    </a>
                  </div>

                  <div className="inline-flex items-center gap-1.5 font-mono-code text-xs text-white/75">
                    <Clock className="h-3.5 w-3.5 text-[#C9A24D]" />
                    <span>{new Date(selectedMessage.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                <div>
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#C9A24D]">
                    Subject
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-white">
                    {selectedMessage.subject}
                  </h3>
                </div>

                <div className="rounded-2xl border border-[#C9A24D]/20 bg-[#0F2238] p-5">
                  <p className="font-mono-code text-[11px] uppercase tracking-wider text-[#C9A24D]">
                    Message
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-white/90 sm:text-base">
                    {selectedMessage.message}
                  </p>
                </div>

                {/* Message Management Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C9A24D]/20 pt-5">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(selectedMessage._id, 'New')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/40 bg-[#0F2238] px-3.5 py-2 text-xs font-medium text-[#C9A24D] hover:border-[#C9A24D]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Mark New</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(selectedMessage._id, 'Read')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F2238] px-3.5 py-2 text-xs font-medium text-white hover:border-white/50"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Mark Read</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(selectedMessage._id, 'Replied')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-3.5 py-2 text-xs font-medium text-emerald-300 hover:bg-emerald-500/25"
                    >
                      <Reply className="h-3.5 w-3.5" />
                      <span>Mark Replied</span>
                    </button>
                  </div>

                  {confirmDeleteId === selectedMessage._id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDelete(selectedMessage._id)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-600"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Confirm Delete</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-full border border-white/20 px-3 py-2 text-xs text-white/80 hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(selectedMessage._id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/40 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[280px] items-center justify-center rounded-3xl border border-[#C9A24D]/25 bg-[#17324A] p-8 text-sm text-white/70">
                Select a message from the inbox to inspect details and manage its status.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
