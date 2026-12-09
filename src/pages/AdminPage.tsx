import type { Session } from '@supabase/supabase-js';
import { ArrowLeft, ImagePlus, LogOut, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { activityCategories } from '../data/activities';
import { documentationCategories } from '../data/documentation';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  createActivity,
  createDocumentation,
  deleteActivity,
  deleteDocumentation,
  fetchAdminActivities,
  fetchAdminDocumentation,
  uploadMediaFile,
} from '../services/portfolioService';
import type { ActivityItem, DocumentationItem } from '../types';

type Tab = 'activities' | 'documentation';

const editableActivityCategories = activityCategories.filter(
  (c): c is ActivityItem['category'] => c !== 'Semua',
);
const editableDocCategories = documentationCategories.filter(
  (c): c is DocumentationItem['category'] => c !== 'Semua',
);

export function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(Boolean(supabase));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<Tab>('activities');
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [docs, setDocs] = useState<DocumentationItem[]>([]);
  const [submitting, setSubmitting] = useState(false);

  // Form Kegiatan
  const [actTitle, setActTitle] = useState('');
  const [actCategory, setActCategory] = useState<ActivityItem['category']>(
    editableActivityCategories[0],
  );
  const [actDate, setActDate] = useState('');
  const [actLocation, setActLocation] = useState('Kantor BPN Sampang');
  const [actParticipants, setActParticipants] = useState(2);
  const [actShortDesc, setActShortDesc] = useState('');
  const [actFullDesc, setActFullDesc] = useState('');
  const [actHighlights, setActHighlights] = useState('');
  const [actFile, setActFile] = useState<File | null>(null);

  // Form Dokumentasi
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState<DocumentationItem['category']>(
    editableDocCategories[0],
  );
  const [docDate, setDocDate] = useState('');
  const [docCaption, setDocCaption] = useState('');
  const [docFile, setDocFile] = useState<File | null>(null);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setCheckingAuth(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session) return;
    let active = true;

    Promise.all([fetchAdminActivities(), fetchAdminDocumentation()])
      .then(([actList, docList]) => {
        if (!active) return;
        setActivities(actList);
        setDocs(docList);
      })
      .catch((err) => {
        if (!active) return;
        const message = err instanceof Error ? err.message : 'Gagal memuat data dari Supabase';
        toast.error(message);
      });

    return () => {
      active = false;
    };
  }, [session]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      toast.success('Berhasil masuk sebagai admin');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login gagal';
      toast.error(message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    toast.success('Berhasil keluar');
  };

  const handleCreateActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actFile) {
      toast.error('Pilih foto kegiatan terlebih dahulu');
      return;
    }

    setSubmitting(true);
    try {
      const imageUrl = await uploadMediaFile(actFile, 'activities');
      const highlights = actHighlights
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);

      const created = await createActivity({
        title: actTitle.trim(),
        category: actCategory,
        date: actDate.trim(),
        location: actLocation.trim(),
        shortDescription: actShortDesc.trim(),
        fullDescription: actFullDesc.trim() || actShortDesc.trim(),
        highlights,
        image: imageUrl,
        participantsCount: Number(actParticipants) || 1,
      });

      setActivities((prev) => [created, ...prev]);
      setActTitle('');
      setActDate('');
      setActShortDesc('');
      setActFullDesc('');
      setActHighlights('');
      setActFile(null);
      toast.success('Kegiatan berhasil ditambahkan');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menambah kegiatan';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docFile) {
      toast.error('Pilih foto dokumentasi terlebih dahulu');
      return;
    }

    setSubmitting(true);
    try {
      const imageUrl = await uploadMediaFile(docFile, 'documentation');
      const created = await createDocumentation({
        title: docTitle.trim(),
        category: docCategory,
        date: docDate.trim(),
        caption: docCaption.trim(),
        image: imageUrl,
        aspect: 'landscape',
      });

      setDocs((prev) => [created, ...prev]);
      setDocTitle('');
      setDocDate('');
      setDocCaption('');
      setDocFile(null);
      toast.success('Dokumentasi berhasil ditambahkan');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menambah dokumentasi';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteActivity = async (id: string) => {
    try {
      await deleteActivity(id);
      setActivities((prev) => prev.filter((item) => item.id !== id));
      toast.success('Kegiatan dihapus');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus kegiatan';
      toast.error(message);
    }
  };

  const handleDeleteDoc = async (id: string) => {
    try {
      await deleteDocumentation(id);
      setDocs((prev) => prev.filter((item) => item.id !== id));
      toast.success('Dokumentasi dihapus');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus dokumentasi';
      toast.error(message);
    }
  };

  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Supabase Belum Dikonfigurasi
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Tambahkan <code className="rounded bg-slate-100 px-1.5 py-0.5">VITE_SUPABASE_URL</code>{' '}
            dan <code className="rounded bg-slate-100 px-1.5 py-0.5">VITE_SUPABASE_ANON_KEY</code>{' '}
            pada file <code className="rounded bg-slate-100 px-1.5 py-0.5">.env</code> lokal atau
            Environment Variables Netlify, lalu jalankan{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5">supabase/schema.sql</code> di SQL
            Editor Supabase.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-600">
        Memeriksa sesi admin...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Website
          </Link>
          <h1 className="font-display mt-4 text-2xl font-bold text-slate-900">
            Admin MagangHub Batch 3
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Masuk dengan akun Supabase Auth untuk mengelola kegiatan & dokumentasi.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                placeholder="admin@contoh.com"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              {authLoading ? 'Memproses...' : 'Masuk'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
              Panel Admin MagangHub Batch 3
            </h1>
            <p className="text-xs text-slate-500">{session.user.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Lihat Web
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 sm:text-sm"
            >
              <LogOut className="h-4 w-4" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('activities')}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              tab === 'activities'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900'
            }`}
          >
            Kegiatan ({activities.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('documentation')}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              tab === 'documentation'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900'
            }`}
          >
            Dokumentasi ({docs.length})
          </button>
        </div>

        {tab === 'activities' ? (
          <div className="mt-6 grid gap-8 lg:grid-cols-5">
            <form
              onSubmit={handleCreateActivity}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2"
            >
              <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                <Plus className="h-5 w-5 text-blue-600" />
                Tambah Kegiatan
              </h2>
              <input
                type="text"
                required
                placeholder="Judul kegiatan"
                value={actTitle}
                onChange={(e) => setActTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={actCategory}
                  onChange={(e) => setActCategory(e.target.value as ActivityItem['category'])}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {editableActivityCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Tanggal (mis. Des 2026)"
                  value={actDate}
                  onChange={(e) => setActDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Lokasi"
                  value={actLocation}
                  onChange={(e) => setActLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <input
                  type="number"
                  min={1}
                  required
                  placeholder="Jumlah peserta"
                  value={actParticipants}
                  onChange={(e) => setActParticipants(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <textarea
                required
                rows={2}
                placeholder="Deskripsi singkat"
                value={actShortDesc}
                onChange={(e) => setActShortDesc(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Deskripsi lengkap (opsional)"
                value={actFullDesc}
                onChange={(e) => setActFullDesc(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Poin highlight (1 baris per poin)"
                value={actHighlights}
                onChange={(e) => setActHighlights(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600 hover:border-blue-400">
                <ImagePlus className="h-4 w-4 text-blue-600" />
                {actFile ? actFile.name : 'Pilih Foto Kegiatan'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setActFile(e.target.files?.[0] ?? null)}
                />
              </label>
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {submitting ? 'Menyimpan...' : 'Simpan Kegiatan'}
              </button>
            </form>

            <div className="space-y-3 lg:col-span-3">
              {activities.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                  Belum ada kegiatan di database Supabase. Tambahkan kegiatan pertama lewat form di
                  samping.
                </div>
              ) : (
                activities.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-16 w-24 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500">
                        {item.category} · {item.date}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteActivity(item.id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      title="Hapus"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-8 lg:grid-cols-5">
            <form
              onSubmit={handleCreateDoc}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2"
            >
              <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                <Plus className="h-5 w-5 text-blue-600" />
                Tambah Dokumentasi
              </h2>
              <input
                type="text"
                required
                placeholder="Judul dokumentasi"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value as DocumentationItem['category'])}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {editableDocCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Tanggal (mis. Des 2026)"
                  value={docDate}
                  onChange={(e) => setDocDate(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="Caption / keterangan foto"
                value={docCaption}
                onChange={(e) => setDocCaption(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600 hover:border-blue-400">
                <ImagePlus className="h-4 w-4 text-blue-600" />
                {docFile ? docFile.name : 'Pilih Foto Dokumentasi'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setDocFile(e.target.files?.[0] ?? null)}
                />
              </label>
              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {submitting ? 'Menyimpan...' : 'Simpan Dokumentasi'}
              </button>
            </form>

            <div className="space-y-3 lg:col-span-3">
              {docs.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                  Belum ada dokumentasi di database Supabase. Tambahkan foto pertama lewat form di
                  samping.
                </div>
              ) : (
                docs.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-16 w-24 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500">
                        {item.category} · {item.date}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteDoc(item.id)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      title="Hapus"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
