import { motion } from 'motion/react';
import { Clock, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa6';
import { toast } from 'sonner';
import { fadeInUp, viewportConfig } from '../../animations/variants';
import { siteInfo } from '../../data/siteInfo';
import { SectionHeader } from '../ui/SectionHeader';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  const onSubmit = async (data: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    toast.success(`Terima kasih, ${data.name}! Pesan simulasi Anda telah dicatat.`);
    reset();
  };

  return (
    <section id="kontak" className="relative bg-slate-50 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Hubungi Kami"
          title="Informasi Kontak &"
          highlight="Kanal Resmi"
          subtitle="Gunakan informasi berikut sebagai placeholder yang dapat disesuaikan dengan data resmi instansi atau koordinator MagangHub Batch 3."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Info Cards */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="min-w-0 space-y-4 lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Email Resmi (Placeholder)
                  </p>
                  <a
                    href={`mailto:${siteInfo.contact.email}`}
                    className="mt-1 block truncate font-display text-sm font-bold text-slate-900 hover:text-blue-600 sm:text-base"
                  >
                    {siteInfo.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Narahubung (Placeholder)
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-slate-900 sm:text-base">
                    {siteInfo.contact.phone}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={siteInfo.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka lokasi Kantor BPN Sampang di Google Maps"
              className="group block rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Lokasi Kantor BPN Sampang
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                      <span>Buka Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed font-medium text-slate-700 group-hover:text-slate-900">
                    {siteInfo.contact.address}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-blue-500" />
                    {siteInfo.contact.officeHours}
                  </p>
                </div>
              </div>
            </a>

            {/* External Platform & Socials */}
            <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-600 to-cyan-500 p-6 text-white shadow-lg shadow-blue-600/20">
              <h3 className="font-display text-lg font-bold">Terhubung di Platform Lain</h3>
              <p className="mt-1 text-xs text-blue-100">
                Ikuti pembaruan kegiatan dan dokumentasi Batch 3 melalui media sosial.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={siteInfo.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram MagangHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white hover:text-blue-600"
                >
                  <FaInstagram className="h-4 w-4" />
                </a>
                <a
                  href={siteInfo.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn MagangHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white hover:text-blue-600"
                >
                  <FaLinkedinIn className="h-4 w-4" />
                </a>
                <a
                  href={siteInfo.contact.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube MagangHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white hover:text-blue-600"
                >
                  <FaYoutube className="h-4 w-4" />
                </a>

                <a
                  href={siteInfo.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-blue-700 shadow-sm transition hover:bg-blue-50 sm:ml-auto sm:w-auto sm:py-2"
                >
                  <span>Kunjungi Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Form (Frontend Only) */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="min-w-0 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-slate-900">
              Kirim Pesan atau Pertanyaan
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Formulir interaktif frontend untuk keperluan pertanyaan seputar dokumentasi dan informasi Batch 3.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Contoh: Nadia Putri"
                    {...register('name', { required: 'Nama lengkap wajib diisi' })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                    Alamat Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="nama@contoh.com"
                    {...register('email', {
                      required: 'Email wajib diisi',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Format email belum valid',
                      },
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700">
                  Subjek
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Contoh: Informasi Dokumentasi Kegiatan"
                  {...register('subject', { required: 'Subjek wajib diisi' })}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-600">{errors.subject.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tuliskan pesan atau masukan Anda di sini..."
                  {...register('message', {
                    required: 'Pesan tidak boleh kosong',
                    minLength: { value: 10, message: 'Minimal 10 karakter' },
                  })}
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-600">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition hover:shadow-lg disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                <span>{isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
