import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  CheckSquare,
  FileText,
  Info,
  PencilLine,
  Recycle,
  Scale,
  TrendingUp,
  Truck,
  Utensils,
  UtensilsCrossed,
} from 'lucide-react';
import {
  DATA_CONTOH,
  FAKTA_BERANDA,
  RUMUS_SISA,
  formatDesimal,
  formatRibuan,
} from '../config/angka';
import { SunburstMotif } from '../components/Footer';
import { CalculationModal } from '../components/CalculationModal';
import { ScaleLogoIcon } from '../components/Navbar';

type DemoTab = 'dasbor' | 'laporan' | 'dapur';

const HERO_IMAGE_SRC = '/src/assets/images/hero_ompreng_1798109247910.jpg';

const SAMPLE_READINGS = [
  {
    school: 'SDN Contoh 1',
    component: 'Sayur bening',
    weight: `${formatDesimal(RUMUS_SISA.contohBeratSisaKg)} kg`,
    status: 'Stabil',
  },
  { school: 'SDN Contoh 1', component: 'Ikan pindang', weight: '3,2 kg', status: 'Stabil' },
  { school: 'SDN Contoh 2', component: 'Buah potong', weight: '1,8 kg', status: 'Stabil' },
  { school: 'SDN Contoh 3', component: 'Nasi', weight: '1,4 kg', status: 'Stabil' },
];

export const BerandaPage: React.FC = () => {
  const [heroImgError, setHeroImgError] = useState(false);
  const [sampleIdx, setSampleIdx] = useState(0);
  const [tareFlash, setTareFlash] = useState(false);
  const [demoTab, setDemoTab] = useState<DemoTab>('dasbor');
  const [proposalApproved, setProposalApproved] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);

  const currentReading = SAMPLE_READINGS[sampleIdx];

  const handleSaveAndTare = () => {
    setTareFlash(true);
    window.setTimeout(() => {
      setSampleIdx((prev) => (prev + 1) % SAMPLE_READINGS.length);
      setTareFlash(false);
    }, 320);
  };

  return (
    <div id="beranda" className="flex-1 flex flex-col">
      {/* 1. HERO DUA KOLOM */}
      <section className="relative overflow-hidden bg-gradient-to-b lg:bg-gradient-to-r from-primary-hover via-primary to-primary-bright pt-16 pb-28 md:pt-20 md:pb-32">
        <SunburstMotif className="absolute -top-24 -right-24 w-96 h-96 text-accent opacity-30" />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Kolom Kiri */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
              Timbang Sekali, Laporan Jadi
            </h1>
            <p className="font-body text-body-lg text-on-primary max-w-prose text-pretty">
              Layanan ukur, cegah, olah, dan lapor sisa pangan untuk dapur Makan Bergizi Gratis.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/daftar"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-md bg-accent text-on-accent font-label text-label-lg hover:bg-surface-white transition-colors duration-state-change shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-white"
              >
                Daftar Uji Coba
              </Link>
              <Link
                to="/demo"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-md bg-surface-white text-primary font-label text-label-lg hover:bg-surface-card transition-colors duration-state-change shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Coba Demo
              </Link>
            </div>
          </div>

          {/* Kolom Kanan: Ompreng di atas timbangan digital + Ponsel layar Timbang */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[540px]">
              <div className="bg-surface-white border border-outline rounded-lg p-5 shadow-lg">
                <div className="rounded-md overflow-hidden border border-outline-subtle bg-surface h-64 relative">
                  {heroImgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-card to-outline/40 text-on-surface p-6 text-center">
                      <Utensils className="w-10 h-10 text-primary" aria-hidden="true" />
                      <p className="font-label text-label-md">
                        Ompreng berisi nasi, tumis sayur, telur rebus, dan jeruk
                      </p>
                    </div>
                  ) : (
                    <img
                      src={HERO_IMAGE_SRC}
                      alt="Ompreng baja tahan karat berisi nasi, tumis sayur, telur rebus, dan jeruk di atas timbangan dapur"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-64 object-cover"
                    />
                  )}
                </div>

                <div className="mt-4 bg-on-surface text-surface-white rounded-md px-5 py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <Scale className="w-5 h-5 text-accent" aria-hidden="true" />
                    <span className="font-label text-label-md text-surface-card">
                      Timbangan Digital
                    </span>
                  </div>
                  <span className="font-headline text-headline-md-mobile text-accent tabular-nums">
                    {tareFlash ? '0,0 kg' : currentReading.weight}
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex flex-col w-56 bg-surface border-2 border-on-surface rounded-xl shadow-xl overflow-hidden absolute -bottom-8 -right-4">
                <div className="bg-primary text-on-primary px-4 py-2.5 flex items-center justify-between">
                  <span className="font-label text-label-md">Timbang</span>
                  <span className="font-label text-label-sm bg-primary-hover px-2 py-0.5 rounded-full">
                    Bluetooth
                  </span>
                </div>
                <div className="p-3.5 flex flex-col gap-3">
                  <div className="bg-surface-white border border-outline rounded-sm p-2.5">
                    <p className="font-label text-label-sm text-on-surface-muted truncate">
                      {currentReading.school}
                    </p>
                    <p className="font-label text-label-md text-on-surface truncate">
                      {currentReading.component}
                    </p>
                  </div>
                  <div className="mx-auto w-24 h-24 rounded-full border-4 border-accent bg-surface-white flex flex-col items-center justify-center">
                    <span className="font-headline text-headline-sm text-on-surface tabular-nums">
                      {tareFlash ? '0,0 kg' : currentReading.weight}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-muted">
                      {tareFlash ? 'Direset' : currentReading.status}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveAndTare}
                    className="w-full py-2 rounded-md bg-primary text-on-primary text-center font-label text-label-md hover:bg-primary-hover transition-colors cursor-pointer"
                  >
                    {tareFlash ? 'Tersimpan...' : 'Simpan & tare'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <svg
          className="absolute bottom-0 left-0 w-full h-16 md:h-20 text-surface"
          preserveAspectRatio="none"
          viewBox="0 0 1440 80"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0,32 C320,80 640,0 960,40 C1200,70 1360,48 1440,32 L1440,80 L0,80 Z" />
        </svg>
      </section>

      {/* 2. WAJIB DICATAT, TETAPI BELUM TERUKUR */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary text-balance">
              Wajib dicatat, tetapi belum terukur
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            <article className="bg-surface-card border border-outline rounded-lg p-6 shadow-sm flex flex-col justify-between gap-4 h-full">
              <p className="font-headline text-headline-md-mobile text-on-surface tabular-nums">
                {formatRibuan(FAKTA_BERANDA.jumlahSppg)}
              </p>
              <p className="font-body text-body-md text-on-surface-card">SPPG beroperasi</p>
            </article>

            <article className="bg-surface-card border border-outline rounded-lg p-6 shadow-sm flex flex-col justify-between gap-4 h-full">
              <p className="font-headline text-headline-md-mobile text-on-surface tabular-nums">
                {formatDesimal(FAKTA_BERANDA.persenSisaPiring)}%
              </p>
              <p className="font-body text-body-md text-on-surface-card">
                sisa berasal dari piring penerima
              </p>
            </article>

            <article className="bg-surface-card border border-outline rounded-lg p-6 shadow-sm flex flex-col justify-between gap-4 h-full">
              <p className="font-headline text-headline-md-mobile text-on-surface tabular-nums">
                {formatRibuan(FAKTA_BERANDA.perkiraanSisaTon2025)} ton
              </p>
              <p className="font-body text-body-md text-on-surface-card">
                perkiraan sisa pangan MBG {FAKTA_BERANDA.tahunSisaMbg}
              </p>
            </article>

            <article className="bg-surface-card border border-outline rounded-lg p-6 shadow-sm flex flex-col justify-between gap-4 h-full">
              <p className="font-headline text-headline-md-mobile text-on-surface tabular-nums">
                {FAKTA_BERANDA.tanggalLaranganTpa}
              </p>
              <p className="font-body text-body-md text-on-surface-card">
                open dumping dilarang di seluruh TPA
              </p>
            </article>
          </div>

          <p className="font-label text-label-sm text-on-surface-muted">{FAKTA_BERANDA.sumber}</p>
        </div>
      </section>

      {/* 3. SATU LINGKAR, EMPAT LANGKAH */}
      <section id="cara-kerja" className="py-24 bg-surface-white border-y border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center gap-12">
          <div className="text-center max-w-2xl">
            <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary text-balance">
              Satu lingkar, empat langkah
            </h2>
          </div>

          <div className="relative w-full max-w-[820px] grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <svg
              className="hidden md:block pointer-events-none absolute inset-0 w-full h-full text-outline"
              viewBox="0 0 820 460"
              fill="none"
              aria-hidden="true"
            >
              <ellipse
                cx="410"
                cy="230"
                rx="250"
                ry="155"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="8 8"
              />
            </svg>

            <div className="md:col-start-2 flex flex-col items-center text-center relative z-10">
              <div className="bg-surface-card border border-outline rounded-lg p-5 shadow-sm w-full max-w-[260px] flex flex-col items-center gap-2">
                <span className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <Scale className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">1. Ukur</h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  Timbang sisa per sekolah dan komponen menu.
                </p>
              </div>
            </div>

            <div className="md:col-start-1 md:row-start-2 flex flex-col items-center text-center relative z-10">
              <div className="bg-surface-card border border-outline rounded-lg p-5 shadow-sm w-full max-w-[260px] flex flex-col items-center gap-2">
                <span className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">4. Lapor</h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  Laporan bulanan kepatuhan tersusun otomatis.
                </p>
              </div>
            </div>

            <div className="md:col-start-2 md:row-start-2 flex flex-col items-center justify-center text-center relative z-10 px-4 py-6">
              <div className="w-56 h-56 rounded-full bg-accent border-4 border-surface-white shadow-md flex flex-col items-center justify-center p-6 text-center">
                <p className="font-headline text-label-lg text-on-accent text-balance">
                  Hasil timbang hari ini memperbaiki menu berikutnya
                </p>
              </div>
            </div>

            <div className="md:col-start-3 md:row-start-2 flex flex-col items-center text-center relative z-10">
              <div className="bg-surface-card border border-outline rounded-lg p-5 shadow-sm w-full max-w-[260px] flex flex-col items-center gap-2">
                <span className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <PencilLine className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">2. Cegah</h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  Ahli gizi meninjau usulan perbaikan menu.
                </p>
              </div>
            </div>

            <div className="md:col-start-2 md:row-start-3 flex flex-col items-center text-center relative z-10">
              <div className="bg-surface-card border border-outline rounded-lg p-5 shadow-sm w-full max-w-[260px] flex flex-col items-center gap-2">
                <span className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <Recycle className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">3. Olah</h3>
                <p className="font-body text-body-md text-on-surface-muted">
                  Mitra lokal menjemput dan mengolah sisa terpilah.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIAPA MENDAPAT APA */}
      <section id="produk" className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary text-balance">
              Siapa mendapat apa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <article className="bg-surface-white border border-outline rounded-lg p-6 shadow-sm flex items-start gap-4 h-full">
              <div className="w-12 h-12 rounded-md bg-surface-card border border-outline flex items-center justify-center text-primary shrink-0">
                <CheckSquare className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-on-surface">Dapur SPPG</h3>
                <p className="font-body text-body-md text-on-surface">
                  Punya bukti kepatuhan tanpa menyalin ulang.
                </p>
              </div>
            </article>

            <article className="bg-surface-white border border-outline rounded-lg p-6 shadow-sm flex items-start gap-4 h-full">
              <div className="w-12 h-12 rounded-md bg-surface-card border border-outline flex items-center justify-center text-primary shrink-0">
                <TrendingUp className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-on-surface">Ahli Gizi</h3>
                <p className="font-body text-body-md text-on-surface">
                  Mengubah menu dengan angka.
                </p>
              </div>
            </article>

            <article className="bg-surface-white border border-outline rounded-lg p-6 shadow-sm flex items-start gap-4 h-full">
              <div className="w-12 h-12 rounded-md bg-surface-card border border-outline flex items-center justify-center text-primary shrink-0">
                <UtensilsCrossed className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-on-surface">Siswa Penerima</h3>
                <p className="font-body text-body-md text-on-surface">
                  Mendapat menu yang benar-benar habis dimakan.
                </p>
              </div>
            </article>

            <article className="bg-surface-white border border-outline rounded-lg p-6 shadow-sm flex items-start gap-4 h-full">
              <div className="w-12 h-12 rounded-md bg-surface-card border border-outline flex items-center justify-center text-primary shrink-0">
                <Truck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-headline-sm text-on-surface">Mitra Lokal</h3>
                <p className="font-body text-body-md text-on-surface">
                  Menerima pasokan terpilah dan imbalan.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. CUPLIKAN DASBOR LEBAR */}
      <section id="demo-pratinjau" className="py-24 bg-surface-white border-y border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
              Tampilan kerja dapur dan ahli gizi
            </h2>
            <span
              role="status"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-on-accent font-label text-label-md"
            >
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Contoh tampilan, bukan data lapangan</span>
            </span>
          </div>

          <div className="bg-surface border border-outline rounded-lg shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <aside className="lg:col-span-3 bg-surface-card border-b lg:border-b-0 lg:border-r border-outline p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">
                    <ScaleLogoIcon className="w-4 h-4" />
                  </span>
                  <span className="font-headline text-label-lg text-on-surface">NolSisa</span>
                </div>
                <nav aria-label="Menu pratinjau dasbor" className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setDemoTab('dasbor')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-md font-label text-label-md transition-colors cursor-pointer ${
                      demoTab === 'dasbor'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface hover:bg-surface-white'
                    }`}
                  >
                    Dasbor Ahli Gizi
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoTab('laporan')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-md font-label text-label-md transition-colors cursor-pointer ${
                      demoTab === 'laporan'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface hover:bg-surface-white'
                    }`}
                  >
                    Laporan Bulanan
                  </button>
                  <button
                    type="button"
                    onClick={() => setDemoTab('dapur')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-md font-label text-label-md transition-colors cursor-pointer ${
                      demoTab === 'dapur'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface hover:bg-surface-white'
                    }`}
                  >
                    Semua Dapur
                  </button>
                </nav>
              </div>
              <div className="pt-4 border-t border-outline">
                <p className="font-label text-label-sm text-on-surface-muted">Peran aktif</p>
                <p className="font-label text-label-md text-on-surface">
                  {demoTab === 'dasbor'
                    ? 'Ahli Gizi SPPG'
                    : demoTab === 'laporan'
                      ? 'Pengelola SPPG'
                      : 'Pengawas Yayasan'}
                </p>
              </div>
            </aside>

            <div className="lg:col-span-9 p-6 md:p-8 flex flex-col gap-6 bg-surface-white">
              {demoTab === 'dasbor' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        Dasbor Ahli Gizi
                      </h3>
                      <p className="font-label text-label-md text-on-surface-muted">
                        {DATA_CONTOH.jumlahSekolah} sekolah, minggu ke-{DATA_CONTOH.mingguKe}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-status-ok text-status-ok font-label text-label-md">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Laporan siap kirim</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">Tingkat sisa</p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {proposalApproved
                          ? DATA_CONTOH.tingkatSisaSetelahSetujuPersen
                          : DATA_CONTOH.tingkatSisaAwalPersen}
                        %
                      </p>
                    </div>
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">Banding awal</p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {proposalApproved
                          ? DATA_CONTOH.selisihSetelahSetujuPoin
                          : DATA_CONTOH.selisihAwalPoin}{' '}
                        poin
                      </p>
                    </div>
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">Ke mitra</p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {DATA_CONTOH.beratKeMitraKg} kg
                      </p>
                    </div>
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">Ke TPA</p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {DATA_CONTOH.beratKeTpaKg} kg
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-7 bg-surface border border-outline rounded-md p-5 flex flex-col gap-4">
                      <p className="font-label text-label-lg text-on-surface">
                        Komponen paling bersisa (batas {RUMUS_SISA.batasPenandaanPersen}%)
                      </p>
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-1">
                          <div className="flex justify-between text-label-md font-label">
                            <span className="text-on-surface">
                              {proposalApproved
                                ? 'Tumis buncis-wortel (usulan aktif)'
                                : 'Sayur bening (ditandai)'}
                            </span>
                            <span
                              className={`tabular-nums ${
                                proposalApproved ? 'text-status-ok' : 'text-status-warn'
                              }`}
                            >
                              {proposalApproved
                                ? DATA_CONTOH.komponen.sayurBeningSetelahSetujuPersen
                                : DATA_CONTOH.komponen.sayurBeningAwalPersen}
                              %
                            </span>
                          </div>
                          <div className="w-full h-3 rounded-full bg-surface-white border border-outline overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                proposalApproved ? 'bg-status-ok' : 'bg-status-warn'
                              }`}
                              style={{
                                width: `${
                                  proposalApproved
                                    ? DATA_CONTOH.komponen.sayurBeningSetelahSetujuPersen
                                    : DATA_CONTOH.komponen.sayurBeningAwalPersen
                                }%`,
                              }}
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex justify-between text-label-md font-label">
                            <span className="text-on-surface">Ikan pindang</span>
                            <span className="text-on-surface tabular-nums">
                              {DATA_CONTOH.komponen.ikanPindangPersen}%
                            </span>
                          </div>
                          <div className="w-full h-3 rounded-full bg-surface-white border border-outline overflow-hidden">
                            <div
                              className="h-full bg-primary-bright rounded-full"
                              style={{ width: `${DATA_CONTOH.komponen.ikanPindangPersen}%` }}
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex justify-between text-label-md font-label">
                            <span className="text-on-surface">Buah potong</span>
                            <span className="text-on-surface tabular-nums">
                              {DATA_CONTOH.komponen.buahPotongPersen}%
                            </span>
                          </div>
                          <div className="w-full h-3 rounded-full bg-surface-white border border-outline overflow-hidden">
                            <div
                              className="h-full bg-accent rounded-full"
                              style={{ width: `${DATA_CONTOH.komponen.buahPotongPersen}%` }}
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex justify-between text-label-md font-label">
                            <span className="text-on-surface">Nasi</span>
                            <span className="text-on-surface tabular-nums">
                              {DATA_CONTOH.komponen.nasiPersen}%
                            </span>
                          </div>
                          <div className="w-full h-3 rounded-full bg-surface-white border border-outline overflow-hidden">
                            <div
                              className="h-full bg-accent rounded-full"
                              style={{ width: `${DATA_CONTOH.komponen.nasiPersen}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-5 bg-surface-card border border-outline rounded-md p-5 flex flex-col justify-between gap-4">
                      <div className="flex flex-col gap-2">
                        <p className="font-label text-label-md text-on-surface-muted">
                          Usulan minggu ini
                        </p>
                        <p className="font-headline text-label-lg text-on-surface">
                          Ganti sayur bening dengan tumis buncis-wortel (gizi setara)
                        </p>
                        <p className="font-label text-label-sm text-on-surface-muted text-balance">
                          {proposalApproved
                            ? `Disetujui untuk siklus menu berikutnya (simulasi proyeksi turun ke ${DATA_CONTOH.komponen.sayurBeningSetelahSetujuPersen}%).`
                            : `Ditandai di ${DATA_CONTOH.sekolahDitandai} dari ${DATA_CONTOH.jumlahSekolah} sekolah, dua siklus menu.`}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setProposalApproved((prev) => !prev)}
                          className={`inline-flex items-center justify-center px-4 py-2 rounded-md font-label text-label-md transition-colors cursor-pointer ${
                            proposalApproved
                              ? 'bg-status-ok text-on-status-ok hover:opacity-90'
                              : 'bg-primary text-on-primary hover:bg-primary-hover'
                          }`}
                        >
                          {proposalApproved ? 'Disetujui (Batalkan)' : 'Setujui'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCalcOpen(true)}
                          className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-surface-white border border-outline text-on-surface font-label text-label-md hover:bg-surface shrink-0 cursor-pointer"
                        >
                          Lihat perhitungan
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {demoTab === 'laporan' && (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        Laporan Bulanan Kepatuhan
                      </h3>
                      <p className="font-label text-label-md text-on-surface-muted">
                        Dapur Contoh A · {DATA_CONTOH.laporanBulanan.hariLayanan} hari layanan ·
                        contoh rekap
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-status-ok text-status-ok font-label text-label-md">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Terverifikasi mitra</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">
                        Total timbangan
                      </p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {formatDesimal(DATA_CONTOH.laporanBulanan.totalTimbanganKg)} kg
                      </p>
                    </div>
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">
                        Diterima mitra
                      </p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {formatDesimal(DATA_CONTOH.laporanBulanan.diterimaMitraKg)} kg
                      </p>
                    </div>
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">
                        Selisih timbang
                      </p>
                      <p className="font-headline text-headline-sm text-status-ok tabular-nums mt-1">
                        {formatDesimal(DATA_CONTOH.laporanBulanan.selisihPersen)}%
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface border border-outline rounded-md overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-surface-card border-b border-outline">
                          <th scope="col" className="px-4 py-3 font-label text-label-md text-on-surface">
                            Tujuan akhir
                          </th>
                          <th scope="col" className="px-4 py-3 font-label text-label-md text-on-surface">
                            Berat
                          </th>
                          <th scope="col" className="px-4 py-3 font-label text-label-md text-on-surface">
                            Porsi
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-subtle">
                        <tr>
                          <td className="px-4 py-3 font-body text-body-md text-on-surface">
                            Pakan maggot BSF
                          </td>
                          <td className="px-4 py-3 font-body text-body-md text-on-surface tabular-nums">
                            {formatDesimal(DATA_CONTOH.laporanBulanan.maggotKg)} kg
                          </td>
                          <td className="px-4 py-3 font-body text-body-md text-on-surface-muted tabular-nums">
                            {formatDesimal(DATA_CONTOH.laporanBulanan.maggotPersen)}%
                          </td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-body text-body-md text-on-surface">
                            Kompos organik
                          </td>
                          <td className="px-4 py-3 font-body text-body-md text-on-surface tabular-nums">
                            {formatDesimal(DATA_CONTOH.laporanBulanan.komposKg)} kg
                          </td>
                          <td className="px-4 py-3 font-body text-body-md text-on-surface-muted tabular-nums">
                            {formatDesimal(DATA_CONTOH.laporanBulanan.komposPersen)}%
                          </td>
                        </tr>
                        <tr>
                          <td className="px-4 py-3 font-body text-body-md text-on-surface">
                            Ke TPA
                          </td>
                          <td className="px-4 py-3 font-body text-body-md text-on-surface tabular-nums">
                            {formatDesimal(DATA_CONTOH.laporanBulanan.tpaKg)} kg
                          </td>
                          <td className="px-4 py-3 font-body text-body-md text-on-surface-muted tabular-nums">
                            {formatDesimal(DATA_CONTOH.laporanBulanan.tpaPersen)}%
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {demoTab === 'dapur' && (
                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      Semua Dapur dalam Klaster
                    </h3>
                    <p className="font-label text-label-md text-on-surface-muted">
                      Pemantauan pengecualian selisih timbang di atas 5%
                    </p>
                  </div>

                  <div className="bg-surface-white border border-outline rounded-md overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-surface-card border-b border-outline">
                          <th scope="col" className="px-4 py-3 font-label text-label-md text-on-surface">
                            Dapur
                          </th>
                          <th scope="col" className="px-4 py-3 font-label text-label-md text-on-surface">
                            Total sisa
                          </th>
                          <th scope="col" className="px-4 py-3 font-label text-label-md text-on-surface">
                            Selisih
                          </th>
                          <th scope="col" className="px-4 py-3 font-label text-label-md text-on-surface">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-subtle">
                        {DATA_CONTOH.daftarDapur.map((d) => (
                          <tr
                            key={d.nama}
                            className={d.status === 'cek' ? 'bg-surface-card' : undefined}
                          >
                            <td className="px-4 py-3 font-label text-label-md text-on-surface">
                              {d.nama}
                            </td>
                            <td className="px-4 py-3 font-body text-body-md text-on-surface tabular-nums">
                              {d.totalKg} kg
                            </td>
                            <td
                              className={`px-4 py-3 font-body text-body-md tabular-nums ${
                                d.status === 'cek' ? 'text-status-warn' : 'text-on-surface'
                              }`}
                            >
                              {formatDesimal(d.selisihPersen)}%
                            </td>
                            <td
                              className={`px-4 py-3 font-label text-label-sm ${
                                d.status === 'cek' ? 'text-status-warn' : 'text-status-ok'
                              }`}
                            >
                              {d.status === 'cek' ? 'Perlu dicek' : 'Sesuai'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. AJAKAN (CTA) */}
      <section id="daftar" className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="bg-surface-card border border-outline rounded-lg p-10 md:p-14 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-xl">
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary text-balance">
                Mulai dari audit sisa gratis
              </h2>
              <p className="font-body text-body-md text-on-surface">
                Kami membantu menimbang bersama tim dapur dan menyusun laporan satu halaman tanpa
                kewajiban berlangganan.
              </p>
            </div>
            <Link
              to="/daftar"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change shadow-sm shrink-0"
            >
              Daftar Uji Coba
            </Link>
          </div>
        </div>
      </section>

      <CalculationModal open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
};
