import type { Session } from '@supabase/supabase-js';
import {
  ArrowLeft,
  Calendar,
  FileImage,
  FolderKanban,
  ImagePlus,
  LogOut,
  MapPin,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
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
  updateActivity,
  updateDocumentation,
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

const INDONESIAN_MONTHS: Record<string, string> = {
  januari: '01',
  februari: '02',
  maret: '03',
  april: '04',
  mei: '05',
  juni: '06',
  juli: '07',
  agustus: '08',
  september: '09',
  oktober: '10',
  november: '11',
  desember: '12',
};

function getTodayIso(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

function formatIndonesianDate(isoDate: string): string {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

function parseIndonesianDateToIso(dateStr: string): string {
  if (!dateStr) return getTodayIso();
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const parts = dateStr.trim().toLowerCase().split(/\s+/);
  if (parts.length === 3) {
    const day = parts[0].padStart(2, '0');
    const month = INDONESIAN_MONTHS[parts[1]];
    const year = parts[2];
    if (month && /^\d{4}$/.test(year) && /^\d{2}$/.test(day)) {
      return `${year}-${month}-${day}`;
    }
  }
  return getTodayIso();
}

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

  // Filter daftar kanan
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('Semua');
  const [filterDate, setFilterDate] = useState('');

  // Form Kegiatan (+ Edit state)
  const [editingActId, setEditingActId] = useState<string | null>(null);
  const [existingActImage, setExistingActImage] = useState<string | null>(null);
  const [actTitle, setActTitle] = useState('');
  const [actCategory, setActCategory] = useState<ActivityItem['category']>(
    editableActivityCategories[0],
  );
  const [actDate, setActDate] = useState(getTodayIso);
  const [actLocation, setActLocation] = useState('Kantor BPN Sampang');
  const [actParticipants, setActParticipants] = useState(2);
  const [actShortDesc, setActShortDesc] = useState('');
  const [actFullDesc, setActFullDesc] = useState('');
  const [actHighlights, setActHighlights] = useState<string[]>(['']);
  const [actFile, setActFile] = useState<File | null>(null);

  // Form Dokumentasi (+ Edit state)
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [existingDocImage, setExistingDocImage] = useState<string | null>(null);
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState<DocumentationItem['category']>(
    editableDocCategories[0],
  );
  const [docDate, setDocDate] = useState(getTodayIso);
  const [docCaption, setDocCaption] = useState('');
  const [docFile, setDocFile] = useState<File | null>(null);

  const actObjectUrl = useMemo(() => (actFile ? URL.createObjectURL(actFile) : null), [actFile]);
  const docObjectUrl = useMemo(() => (docFile ? URL.createObjectURL(docFile) : null), [docFile]);

  const actPreviewUrl = actObjectUrl ?? existingActImage;
  const docPreviewUrl = docObjectUrl ?? existingDocImage;

  useEffect(() => {
    return () => {
      if (actObjectUrl) URL.revokeObjectURL(actObjectUrl);
    };
  }, [actObjectUrl]);

  useEffect(() => {
    return () => {
      if (docObjectUrl) URL.revokeObjectURL(docObjectUrl);
    };
  }, [docObjectUrl]);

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

  const resetActivityForm = () => {
    setEditingActId(null);
    setExistingActImage(null);
    setActTitle('');
    setActCategory(editableActivityCategories[0]);
    setActDate(getTodayIso());
    setActLocation('Kantor BPN Sampang');
    setActParticipants(2);
    setActShortDesc('');
    setActFullDesc('');
    setActHighlights(['']);
    setActFile(null);
  };

  const resetDocForm = () => {
    setEditingDocId(null);
    setExistingDocImage(null);
    setDocTitle('');
    setDocCategory(editableDocCategories[0]);
    setDocDate(getTodayIso());
    setDocCaption('');
    setDocFile(null);
  };

  const handleTabChange = (nextTab: Tab) => {
    setTab(nextTab);
    setFilterCategory('Semua');
    setSearchQuery('');
    setFilterDate('');
  };

  const handleStartEditActivity = (item: ActivityItem) => {
    setEditingActId(item.id);
    setExistingActImage(item.image);
    setActTitle(item.title);
    setActCategory(item.category);
    setActDate(parseIndonesianDateToIso(item.date));
    setActLocation(item.location);
    setActParticipants(item.participantsCount);
    setActShortDesc(item.shortDescription);
    setActFullDesc(item.fullDescription);
    setActHighlights(item.highlights.length > 0 ? item.highlights : ['']);
    setActFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartEditDoc = (item: DocumentationItem) => {
    setEditingDocId(item.id);
    setExistingDocImage(item.image);
    setDocTitle(item.title);
    setDocCategory(item.category);
    setDocDate(parseIndonesianDateToIso(item.date));
    setDocCaption(item.caption);
    setDocFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHighlightChange = (index: number, value: string) => {
    setActHighlights((prev) => prev.map((item, idx) => (idx === index ? value : item)));
  };

  const handleAddHighlight = () => {
    setActHighlights((prev) => [...prev, '']);
  };

  const handleRemoveHighlight = (index: number) => {
    setActHighlights((prev) => (prev.length > 1 ? prev.filter((_, idx) => idx !== index) : ['']));
  };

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

  const handleSubmitActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actFile && !existingActImage) {
      toast.error('Pilih foto kegiatan terlebih dahulu');
      return;
    }

    setSubmitting(true);
    try {
      const imageUrl = actFile
        ? await uploadMediaFile(actFile, 'activities')
        : (existingActImage as string);

      const highlights = actHighlights.map((line) => line.trim()).filter(Boolean);

      const payload: Omit<ActivityItem, 'id'> = {
        title: actTitle.trim(),
        category: actCategory,
        date: formatIndonesianDate(actDate),
        location: actLocation.trim(),
        shortDescription: actShortDesc.trim(),
        fullDescription: actFullDesc.trim() || actShortDesc.trim(),
        highlights,
        image: imageUrl,
        participantsCount: Number(actParticipants) || 1,
      };

      if (editingActId) {
        const updated = await updateActivity(editingActId, payload);
        setActivities((prev) => prev.map((item) => (item.id === editingActId ? updated : item)));
        toast.success('Perubahan kegiatan disimpan');
      } else {
        const created = await createActivity(payload);
        setActivities((prev) => [created, ...prev]);
        toast.success('Kegiatan berhasil ditambahkan');
      }

      resetActivityForm();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menyimpan kegiatan';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docFile && !existingDocImage) {
      toast.error('Pilih foto dokumentasi terlebih dahulu');
      return;
    }

    setSubmitting(true);
    try {
      const imageUrl = docFile
        ? await uploadMediaFile(docFile, 'documentation')
        : (existingDocImage as string);

      const payload: Omit<DocumentationItem, 'id'> = {
        title: docTitle.trim(),
        category: docCategory,
        date: formatIndonesianDate(docDate),
        caption: docCaption.trim(),
        image: imageUrl,
        aspect: 'landscape',
      };

      if (editingDocId) {
        const updated = await updateDocumentation(editingDocId, payload);
        setDocs((prev) => prev.map((item) => (item.id === editingDocId ? updated : item)));
        toast.success('Perubahan dokumentasi disimpan');
      } else {
        const created = await createDocumentation(payload);
        setDocs((prev) => [created, ...prev]);
        toast.success('Dokumentasi berhasil ditambahkan');
      }

      resetDocForm();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menyimpan dokumentasi';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteActivity = async (id: string) => {
    try {
      await deleteActivity(id);
      setActivities((prev) => prev.filter((item) => item.id !== id));
      if (editingActId === id) resetActivityForm();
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
      if (editingDocId === id) resetDocForm();
      toast.success('Dokumentasi dihapus');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gagal menghapus dokumentasi';
      toast.error(message);
    }
  };

  const formattedFilterDate = filterDate ? formatIndonesianDate(filterDate).toLowerCase() : '';

  const filteredActivities = activities.filter((item) => {
    const matchCategory = filterCategory === 'Semua' || item.category === filterCategory;
    const matchDate = !formattedFilterDate || item.date.toLowerCase().includes(formattedFilterDate);
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.shortDescription.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);
    return matchCategory && matchDate && matchSearch;
  });

  const filteredDocs = docs.filter((item) => {
    const matchCategory = filterCategory === 'Semua' || item.category === filterCategory;
    const matchDate = !formattedFilterDate || item.date.toLowerCase().includes(formattedFilterDate);
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q || item.title.toLowerCase().includes(q) || item.caption.toLowerCase().includes(q);
    return matchCategory && matchDate && matchSearch;
  });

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
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/40 to-cyan-50/40 px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 shadow-lg shadow-slate-900/5"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Website
          </Link>
          <div className="mt-5">
            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              MagangHub Batch 3
            </span>
            <h1 className="font-display mt-2 text-2xl font-bold text-slate-900">
              Login Panel Admin
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Masuk untuk mengelola kegiatan dan dokumentasi Kantah Kab. Sampang.
            </p>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700">Email Admin</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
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
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:opacity-95 disabled:opacity-50"
            >
              {authLoading ? 'Memproses...' : 'Masuk ke Dashboard'}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-sm">
              <FolderKanban className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-base font-bold text-slate-900 sm:text-lg">
                Panel Admin MagangHub Batch 3
              </h1>
              <p className="text-xs text-slate-500">Login sebagai {session.user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Lihat Web</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 sm:text-sm"
            >
              <LogOut className="h-4 w-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => handleTabChange('activities')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                tab === 'activities'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FolderKanban className="h-4 w-4" />
              <span>Kegiatan</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  tab === 'activities' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {activities.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleTabChange('documentation')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                tab === 'documentation'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileImage className="h-4 w-4" />
              <span>Dokumentasi</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  tab === 'documentation'
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {docs.length}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Form */}
          <div className="lg:col-span-5">
            {tab === 'activities' ? (
              <form
                onSubmit={handleSubmitActivity}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                      {editingActId ? (
                        <Pencil className="h-5 w-5 text-amber-600" />
                      ) : (
                        <Plus className="h-5 w-5 text-blue-600" />
                      )}
                      {editingActId ? 'Edit Kegiatan' : 'Tambah Kegiatan Baru'}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {editingActId
                        ? 'Ubah data kegiatan lalu klik Simpan Perubahan.'
                        : 'Data akan langsung tampil di bagian Kegiatan pada website.'}
                    </p>
                  </div>
                  {editingActId && (
                    <button
                      type="button"
                      onClick={resetActivityForm}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Batal
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Judul Kegiatan
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Membangun Aplikasi KW456"
                    value={actTitle}
                    onChange={(e) => setActTitle(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Kategori</label>
                    <select
                      value={actCategory}
                      onChange={(e) => setActCategory(e.target.value as ActivityItem['category'])}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                    >
                      {editableActivityCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Tanggal (Klik untuk pilih)
                    </label>
                    <input
                      type="date"
                      required
                      value={actDate}
                      onChange={(e) => setActDate(e.target.value)}
                      className="mt-1.5 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Lokasi</label>
                    <input
                      type="text"
                      required
                      placeholder="Kantor BPN Sampang"
                      value={actLocation}
                      onChange={(e) => setActLocation(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Jumlah Peserta
                    </label>
                    <input
                      type="number"
                      min={1}
                      required
                      value={actParticipants}
                      onChange={(e) => setActParticipants(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Deskripsi Singkat
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Ringkasan singkat kegiatan..."
                    value={actShortDesc}
                    onChange={(e) => setActShortDesc(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Deskripsi Lengkap <span className="font-normal text-slate-400">(opsional)</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Detail lengkap pelaksanaan kegiatan..."
                    value={actFullDesc}
                    onChange={(e) => setActFullDesc(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Poin Highlight
                  </label>
                  <div className="mt-1.5 space-y-2">
                    {actHighlights.map((point, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <input
                          type="text"
                          placeholder={`Poin highlight ${index + 1}`}
                          value={point}
                          onChange={(e) => handleHighlightChange(index, e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                        />
                        {index === actHighlights.length - 1 ? (
                          <button
                            type="button"
                            onClick={handleAddHighlight}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600 transition hover:bg-blue-100"
                            title="Tambah poin highlight"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleRemoveHighlight(index)}
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                            title="Hapus poin"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Foto Kegiatan{' '}
                    {editingActId && (
                      <span className="font-normal text-slate-400">(opsional saat edit)</span>
                    )}
                  </label>
                  <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 text-center transition hover:border-blue-400 hover:bg-blue-50/30">
                    {actPreviewUrl ? (
                      <img
                        src={actPreviewUrl}
                        alt="Preview foto kegiatan"
                        className="h-36 w-full rounded-lg object-cover"
                      />
                    ) : (
                      <ImagePlus className="h-7 w-7 text-blue-600" />
                    )}
                    <span className="text-xs font-semibold text-slate-600">
                      {actFile
                        ? actFile.name
                        : editingActId
                          ? 'Klik untuk ganti foto kegiatan'
                          : 'Klik untuk pilih foto kegiatan'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setActFile(e.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:opacity-95 disabled:opacity-50"
                >
                  {submitting
                    ? 'Menyimpan...'
                    : editingActId
                      ? 'Simpan Perubahan'
                      : 'Simpan Kegiatan'}
                </button>
              </form>
            ) : (
              <form
                onSubmit={handleSubmitDoc}
                className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900">
                      {editingDocId ? (
                        <Pencil className="h-5 w-5 text-amber-600" />
                      ) : (
                        <Plus className="h-5 w-5 text-blue-600" />
                      )}
                      {editingDocId ? 'Edit Dokumentasi' : 'Tambah Dokumentasi Baru'}
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {editingDocId
                        ? 'Ubah data dokumentasi lalu klik Simpan Perubahan.'
                        : 'Foto akan tampil di Galeri Dokumentasi pada website.'}
                    </p>
                  </div>
                  {editingDocId && (
                    <button
                      type="button"
                      onClick={resetDocForm}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Batal
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Judul Dokumentasi
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Foto Bersama Kantah Kab. Sampang"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Kategori</label>
                    <select
                      value={docCategory}
                      onChange={(e) =>
                        setDocCategory(e.target.value as DocumentationItem['category'])
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                    >
                      {editableDocCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Tanggal (Klik untuk pilih)
                    </label>
                    <input
                      type="date"
                      required
                      value={docDate}
                      onChange={(e) => setDocDate(e.target.value)}
                      className="mt-1.5 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Caption / Keterangan Foto
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Ceritakan momen pada foto ini..."
                    value={docCaption}
                    onChange={(e) => setDocCaption(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Foto Dokumentasi{' '}
                    {editingDocId && (
                      <span className="font-normal text-slate-400">(opsional saat edit)</span>
                    )}
                  </label>
                  <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 text-center transition hover:border-blue-400 hover:bg-blue-50/30">
                    {docPreviewUrl ? (
                      <img
                        src={docPreviewUrl}
                        alt="Preview foto dokumentasi"
                        className="h-40 w-full rounded-lg object-cover"
                      />
                    ) : (
                      <ImagePlus className="h-7 w-7 text-blue-600" />
                    )}
                    <span className="text-xs font-semibold text-slate-600">
                      {docFile
                        ? docFile.name
                        : editingDocId
                          ? 'Klik untuk ganti foto dokumentasi'
                          : 'Klik untuk pilih foto dokumentasi'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => setDocFile(e.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:opacity-95 disabled:opacity-50"
                >
                  {submitting
                    ? 'Menyimpan...'
                    : editingDocId
                      ? 'Simpan Perubahan'
                      : 'Simpan Dokumentasi'}
                </button>
              </form>
            )}
          </div>

          {/* Kolom Kanan: Filter + Daftar Data */}
          <div className="space-y-4 lg:col-span-7">
            {/* Bar Filter */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="grid gap-3 sm:grid-cols-12">
                <div className="relative sm:col-span-5">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2 pr-3 pl-9 text-sm outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>
                <div className="sm:col-span-4">
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white"
                  >
                    {(tab === 'activities' ? activityCategories : documentationCategories).map(
                      (c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                <div className="flex items-center gap-1.5 sm:col-span-3">
                  <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    title="Filter berdasarkan tanggal"
                    className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/60 px-2.5 py-2 text-xs outline-none focus:border-blue-500 focus:bg-white"
                  />
                  {filterDate && (
                    <button
                      type="button"
                      onClick={() => setFilterDate('')}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      title="Reset filter tanggal"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* List Item */}
            {tab === 'activities' ? (
              filteredActivities.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                  <FolderKanban className="mx-auto h-8 w-8 text-slate-300" />
                  <p className="mt-2 text-sm font-semibold text-slate-700">
                    {activities.length === 0
                      ? 'Belum ada kegiatan di database Supabase'
                      : 'Tidak ada kegiatan yang cocok dengan filter'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {activities.length === 0
                      ? 'Tambahkan kegiatan pertama melalui form di sebelah kiri.'
                      : 'Ubah kata kunci, kategori, atau tanggal filter.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredActivities.map((item) => (
                    <div
                      key={item.id}
                      className={`flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-xs transition hover:shadow-sm sm:flex-row sm:items-center ${
                        editingActId === item.id
                          ? 'border-amber-400 ring-2 ring-amber-400/20'
                          : 'border-slate-200'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-32 w-full shrink-0 rounded-xl object-cover sm:h-24 sm:w-36"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                            {item.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                            <Calendar className="h-3.5 w-3.5" />
                            {item.date}
                          </span>
                        </div>
                        <h3 className="mt-1.5 truncate font-semibold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                          {item.shortDescription}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {item.location}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {item.participantsCount} peserta
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => handleStartEditActivity(item)}
                          className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600"
                          title="Edit kegiatan"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteActivity(item.id)}
                          className="rounded-xl border border-slate-200 p-2.5 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          title="Hapus kegiatan"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : filteredDocs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
                <FileImage className="mx-auto h-8 w-8 text-slate-300" />
                <p className="mt-2 text-sm font-semibold text-slate-700">
                  {docs.length === 0
                    ? 'Belum ada dokumentasi di database Supabase'
                    : 'Tidak ada dokumentasi yang cocok dengan filter'}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {docs.length === 0
                    ? 'Tambahkan foto dokumentasi pertama melalui form di sebelah kiri.'
                    : 'Ubah kata kunci, kategori, atau tanggal filter.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredDocs.map((item) => (
                  <div
                    key={item.id}
                    className={`flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-xs transition hover:shadow-sm sm:flex-row sm:items-center ${
                      editingDocId === item.id
                        ? 'border-amber-400 ring-2 ring-amber-400/20'
                        : 'border-slate-200'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-32 w-full shrink-0 rounded-xl object-cover sm:h-24 sm:w-36"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-cyan-50 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-700">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                          <Calendar className="h-3.5 w-3.5" />
                          {item.date}
                        </span>
                      </div>
                      <h3 className="mt-1.5 truncate font-semibold text-slate-900">{item.title}</h3>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">{item.caption}</p>
                    </div>
                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => handleStartEditDoc(item)}
                        className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600"
                        title="Edit dokumentasi"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteDoc(item.id)}
                        className="rounded-xl border border-slate-200 p-2.5 text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        title="Hapus dokumentasi"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
