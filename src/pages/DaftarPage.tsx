import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Trash2 } from 'lucide-react';
import { TrialSubmission } from '../types';
import { HARGA, OPERASI, formatRupiah } from '../config/angka';

const STORAGE_KEY = 'nolsisa_trial_submissions_v1';

const PERAN_OPTIONS: TrialSubmission['peran'][] = [
  'SPPG',
  'Ahli Gizi',
  'Yayasan',
  'Mitra Lokal',
  'Pemda / BGN',
];

const AUDIT_BENEFITS = [
  'Pendampingan timbang bersama tim dapur',
  'Laporan satu halaman siap pakai tanpa kewajiban langganan',
  `Diskon ${HARGA.labelDiskonPilot} untuk langganan pilot ${HARGA.tahunPilot}`,
  `Tanpa biaya tersembunyi (kuota ${HARGA.kuotaHarianKg} kg/hari)`,
];

function loadSubmissions(): TrialSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSubmissions(items: TrialSubmission[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Abaikan jika penyimpanan peramban penuh
  }
}

/**
 * Memvalidasi dan menormalkan nomor telepon Indonesia.
 * Wajib diawali 08 atau +628 dan berisi 10–13 angka setelah diubah ke format 08.
 */
export function normalisasiTeleponIndonesia(
  raw: string
): { valid: boolean; normalized: string; error: string } {
  const cleaned = raw.trim().replace(/[\s\-()]/g, '');
  if (!cleaned) {
    return {
      valid: false,
      normalized: '',
      error: 'Nomor telepon wajib diisi (diawali 08 atau +628).',
    };
  }
  if (!/^(?:08|\+628)\d+$/.test(cleaned)) {
    return {
      valid: false,
      normalized: '',
      error: 'Nomor telepon harus diawali 08 atau +628 dan hanya berisi angka.',
    };
  }
  const normalized = cleaned.startsWith('+628') ? `08${cleaned.slice(4)}` : cleaned;
  if (normalized.length < 10 || normalized.length > 13) {
    return {
      valid: false,
      normalized: '',
      error: 'Nomor telepon harus terdiri dari 10 sampai 13 angka (dalam format 08).',
    };
  }
  return { valid: true, normalized, error: '' };
}

export const DaftarPage: React.FC = () => {
  const [namaDapur, setNamaDapur] = useState('');
  const [namaKontak, setNamaKontak] = useState('');
  const [peran, setPeran] = useState<TrialSubmission['peran']>('SPPG');
  const [kota, setKota] = useState('');
  const [jumlahSekolah, setJumlahSekolah] = useState(12);
  const [telepon, setTelepon] = useState('');
  const [email, setEmail] = useState('');
  const [catatan, setCatatan] = useState('');
  const [setujuData, setSetujuData] = useState(false);
  const [error, setError] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<TrialSubmission | null>(null);
  const [submissions, setSubmissions] = useState<TrialSubmission[]>([]);

  useEffect(() => {
    setSubmissions(loadSubmissions());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaDapur.trim() || !namaKontak.trim() || !kota.trim() || !email.trim()) {
      setError('Mohon lengkapi nama dapur/instansi, nama penanggung jawab, kota, dan email.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Format email belum valid.');
      return;
    }

    const cekTelepon = normalisasiTeleponIndonesia(telepon);
    if (!cekTelepon.valid) {
      setError(cekTelepon.error);
      return;
    }

    if (!setujuData) {
      setError('Mohon centang persetujuan penggunaan data sebelum mengirim pendaftaran.');
      return;
    }

    const record: TrialSubmission = {
      id: `NS-${Date.now().toString(36).toUpperCase()}`,
      namaDapur: namaDapur.trim(),
      namaKontak: namaKontak.trim(),
      peran,
      kota: kota.trim(),
      jumlahSekolah: Math.max(1, jumlahSekolah),
      telepon: cekTelepon.normalized,
      email: email.trim(),
      catatan: catatan.trim(),
      setujuData: true,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    const next = [record, ...submissions];
    setSubmissions(next);
    saveSubmissions(next);
    setLastSubmitted(record);
    setError('');
    setNamaDapur('');
    setNamaKontak('');
    setKota('');
    setTelepon('');
    setEmail('');
    setCatatan('');
    setSetujuData(false);
    setJumlahSekolah(12);
  };

  const handleDelete = (id: string) => {
    const next = submissions.filter((item) => item.id !== id);
    setSubmissions(next);
    saveSubmissions(next);
    if (lastSubmitted?.id === id) {
      setLastSubmitted(null);
    }
  };

  const hargaSetelahDiskon = Math.round(
    HARGA.langgananPerBulan * (1 - HARGA.diskonPilotPersen)
  );

  return (
    <div id="daftar" className="flex-1 flex flex-col">
      {/* 1. KEPALA HALAMAN */}
      <section className="bg-surface border-b border-outline min-h-[260px] flex items-center py-14">
        <div className="max-w-[1200px] w-full mx-auto px-6 flex flex-col items-start gap-5">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-accent text-on-accent font-label text-label-md shadow-sm">
            Diskon {HARGA.labelDiskonPilot} untuk langganan pilot {HARGA.tahunPilot}
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary max-w-3xl text-balance">
            Daftar uji coba dan audit sisa gratis
          </h1>
          <p className="font-body text-body-lg text-on-surface max-w-2xl text-pretty">
            Kami membantu menimbang bersama tim dapur dan menyusun laporan satu halaman tanpa
            kewajiban berlangganan.
          </p>
        </div>
      </section>

      {/* 2. FORMULIR & RINGKASAN */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Kolom Kiri: Formulir */}
          <div className="lg:col-span-7 bg-surface-white border border-outline rounded-lg p-6 md:p-10 shadow-sm">
            {lastSubmitted && (
              <div
                role="status"
                className="mb-8 bg-status-ok-bg border border-status-ok rounded-lg p-5 flex items-start gap-3.5"
              >
                <span className="w-9 h-9 rounded-full bg-status-ok text-on-status-ok flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <p className="font-label text-label-lg text-on-surface">
                    Versi demo: data tersimpan di perangkat ini dan belum terkirim ke tim.
                  </p>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Kode referensi lokal: <span className="font-mono">{lastSubmitted.id}</span> ·{' '}
                    {lastSubmitted.namaDapur} ({lastSubmitted.namaKontak}).
                  </p>
                </div>
              </div>
            )}

            <h2 className="font-headline text-headline-sm text-on-surface mb-6">
              Data dapur atau instansi
            </h2>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {error && (
                <div
                  role="alert"
                  className="bg-status-warn-bg border border-status-warn text-status-warn rounded-md px-4 py-3 font-label text-label-md"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="daftar-dapur" className="font-label text-label-md text-on-surface">
                    Nama dapur / instansi *
                  </label>
                  <input
                    id="daftar-dapur"
                    type="text"
                    required
                    value={namaDapur}
                    onChange={(e) => setNamaDapur(e.target.value)}
                    placeholder="Contoh: SPPG Ciputat Timur"
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-md bg-surface border border-outline text-on-surface font-body text-body-md placeholder:text-on-surface-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="daftar-kontak" className="font-label text-label-md text-on-surface">
                    Nama penanggung jawab *
                  </label>
                  <input
                    id="daftar-kontak"
                    type="text"
                    required
                    value={namaKontak}
                    onChange={(e) => setNamaKontak(e.target.value)}
                    placeholder="Nama lengkap"
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-md bg-surface border border-outline text-on-surface font-body text-body-md placeholder:text-on-surface-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="daftar-peran" className="font-label text-label-md text-on-surface">
                    Peran
                  </label>
                  <select
                    id="daftar-peran"
                    value={peran}
                    onChange={(e) => setPeran(e.target.value as TrialSubmission['peran'])}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-md bg-surface border border-outline text-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {PERAN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="daftar-kota" className="font-label text-label-md text-on-surface">
                    Kota / Kabupaten *
                  </label>
                  <input
                    id="daftar-kota"
                    type="text"
                    required
                    value={kota}
                    onChange={(e) => setKota(e.target.value)}
                    placeholder="Contoh: Tangerang Selatan"
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-md bg-surface border border-outline text-on-surface font-body text-body-md placeholder:text-on-surface-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="daftar-email" className="font-label text-label-md text-on-surface">
                    Email *
                  </label>
                  <input
                    id="daftar-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@instansi.id"
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-md bg-surface border border-outline text-on-surface font-body text-body-md placeholder:text-on-surface-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="daftar-telepon" className="font-label text-label-md text-on-surface">
                    Nomor telepon *
                  </label>
                  <input
                    id="daftar-telepon"
                    type="tel"
                    required
                    value={telepon}
                    onChange={(e) => setTelepon(e.target.value)}
                    placeholder="08xx atau +628xx"
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-md bg-surface border border-outline text-on-surface font-body text-body-md placeholder:text-on-surface-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="daftar-sekolah" className="font-label text-label-md text-on-surface">
                    Jumlah sekolah
                  </label>
                  <input
                    id="daftar-sekolah"
                    type="number"
                    min={1}
                    max={200}
                    value={jumlahSekolah}
                    onChange={(e) => setJumlahSekolah(Number(e.target.value) || 1)}
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-md bg-surface border border-outline text-on-surface font-body text-body-md tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="daftar-catatan" className="font-label text-label-md text-on-surface">
                  Catatan singkat (opsional)
                </label>
                <textarea
                  id="daftar-catatan"
                  rows={3}
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Jadwal audit yang diinginkan atau pertanyaan mengenai uji coba"
                  className="w-full px-4 py-2.5 rounded-md bg-surface border border-outline text-on-surface font-body text-body-md placeholder:text-on-surface-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="daftar-setuju"
                  className="flex items-start gap-3 cursor-pointer select-none"
                >
                  <input
                    id="daftar-setuju"
                    type="checkbox"
                    required
                    checked={setujuData}
                    onChange={(e) => setSetujuData(e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-outline accent-primary cursor-pointer"
                  />
                  <span className="font-body text-body-md text-on-surface">
                    Saya menyetujui penggunaan data ini untuk keperluan simulasi dan tindak lanjut
                    uji coba NolSisa. *
                  </span>
                </label>
                <p className="font-label text-label-sm text-on-surface-muted pl-7">
                  Versi demo: data hanya tersimpan di perangkat ini (tanpa pengiriman ke server
                  luar).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change shadow-sm cursor-pointer"
                >
                  Kirim Pendaftaran
                </button>
                <Link
                  to="/demo"
                  className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-md bg-surface-white border border-primary text-primary font-label text-label-lg hover:bg-surface-card transition-colors duration-state-change"
                >
                  Lihat Demo Dulu
                </Link>
              </div>
            </form>
          </div>

          {/* Kolom Kanan: Ringkasan Manfaat & Harga */}
          <aside className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-card border border-outline rounded-lg p-7 shadow-sm flex flex-col gap-5">
              <h2 className="font-headline text-headline-sm text-primary">
                Yang termasuk dalam uji coba
              </h2>
              <ul className="flex flex-col gap-3.5">
                {AUDIT_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-surface-white border border-outline text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className="font-body text-body-md text-on-surface">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary text-on-primary rounded-lg p-7 shadow-sm flex flex-col gap-3">
              <span className="font-label text-label-md text-accent">
                Perkiraan langganan pilot {HARGA.tahunPilot}
              </span>
              <p className="font-headline text-headline-md-mobile text-on-primary tabular-nums">
                {formatRupiah(hargaSetelahDiskon)}
              </p>
              <p className="font-body text-body-md text-surface-card tabular-nums">
                per bulan layanan (dari {formatRupiah(HARGA.langgananPerBulan)}, hemat{' '}
                {HARGA.labelDiskonPilot}). Klaster beroperasi minimal{' '}
                {OPERASI.minimumKontrakKlasterBaru} kontrak dapur.
              </p>
              <div className="pt-2">
                <Link
                  to="/harga"
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-md bg-accent text-on-accent font-label text-label-md hover:bg-surface-white transition-colors"
                >
                  Hitung Biaya Lengkap
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. RIWAYAT PENDAFTARAN LOKAL */}
      <section className="py-20 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-sm text-primary">
              Daftar pendaftaran tersimpan ({submissions.length})
            </h2>
            <p className="font-label text-label-sm text-on-surface-muted">
              Hanya tersimpan di peramban perangkat ini
            </p>
          </div>

          {submissions.length === 0 ? (
            <div className="bg-surface-white border border-outline rounded-lg p-8 text-center">
              <p className="font-body text-body-md text-on-surface-muted">
                Belum ada pendaftaran yang disimpan. Isi formulir di atas untuk mencatat pengajuan
                uji coba pertama Anda.
              </p>
            </div>
          ) : (
            <div className="bg-surface-white border border-outline rounded-lg overflow-x-auto shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-card border-b border-outline">
                    <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
                      Kode
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
                      Dapur / Instansi
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
                      Kontak
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
                      Kota
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
                      Sekolah
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-subtle">
                  {submissions.map((item) => (
                    <tr key={item.id}>
                      <td className="px-5 py-3.5 font-mono text-label-sm text-primary whitespace-nowrap">
                        {item.id}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-label text-label-md text-on-surface">{item.namaDapur}</p>
                        <p className="font-label text-label-sm text-on-surface-muted">
                          {item.peran} · {item.createdAt}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-body text-body-md text-on-surface">{item.namaKontak}</p>
                        <p className="font-label text-label-sm text-on-surface-muted">{item.email}</p>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                        {item.kota}
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-on-surface tabular-nums">
                        {item.jumlahSekolah}
                      </td>
                      <td className="px-5 py-3.5">
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label={`Hapus pendaftaran ${item.namaDapur}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-outline text-status-warn hover:bg-status-warn-bg font-label text-label-sm cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                          <span>Hapus</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
