import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Camera,
  Check,
  Info,
  RefreshCw,
  Scale,
  Trash2,
  Wifi,
  WifiOff,
} from 'lucide-react';
import {
  DATA_CONTOH,
  OPERASI,
  RUMUS_SISA,
  formatDesimal,
} from '../config/angka';
import { CalculationModal } from '../components/CalculationModal';
import { ScaleLogoIcon } from '../components/Navbar';

type DemoRole = 'petugas' | 'ahli-gizi' | 'mitra' | 'yayasan';

interface WeighingEntry {
  id: string;
  sekolah: string;
  komponen: string;
  beratKg: number;
  waktu: string;
  foto: boolean;
  terkirim: boolean;
}

const SEKOLAH_OPTIONS = ['SDN Contoh 1', 'SDN Contoh 2', 'SDN Contoh 3', 'SMPN Contoh 1'];
const KOMPONEN_OPTIONS = ['Sayur bening', 'Ikan pindang', 'Buah potong', 'Nasi'];

const INITIAL_ENTRIES: WeighingEntry[] = [
  {
    id: 'T-01',
    sekolah: 'SDN Contoh 1',
    komponen: 'Sayur bening',
    beratKg: RUMUS_SISA.contohBeratSisaKg,
    waktu: '12:14',
    foto: true,
    terkirim: false,
  },
  {
    id: 'T-02',
    sekolah: 'SDN Contoh 1',
    komponen: 'Ikan pindang',
    beratKg: 3.2,
    waktu: '12:16',
    foto: false,
    terkirim: false,
  },
  {
    id: 'T-03',
    sekolah: 'SDN Contoh 2',
    komponen: 'Buah potong',
    beratKg: 1.8,
    waktu: '12:20',
    foto: false,
    terkirim: false,
  },
];

export const DemoPage: React.FC = () => {
  const [role, setRole] = useState<DemoRole>('ahli-gizi');
  const [proposalDecision, setProposalDecision] = useState<'none' | 'approved' | 'rejected'>('none');
  const [calcOpen, setCalcOpen] = useState(false);

  // State simulasi petugas dapur
  const [offlineMode, setOfflineMode] = useState(true);
  const [sekolah, setSekolah] = useState(SEKOLAH_OPTIONS[0]);
  const [komponen, setKomponen] = useState(KOMPONEN_OPTIONS[0]);
  const [beratKg, setBeratKg] = useState<number>(RUMUS_SISA.contohBeratSisaKg);
  const [fotoLampiran, setFotoLampiran] = useState(false);
  const [entries, setEntries] = useState<WeighingEntry[]>(INITIAL_ENTRIES);
  const [petugasNotif, setPetugasNotif] = useState('');

  // State simulasi mitra (cocokkan berat serah terima)
  const [beratDiserahkan, setBeratDiserahkan] = useState<number>(
    DATA_CONTOH.serahTerimaContoh.diserahkanKg
  );
  const [beratDiterima, setBeratDiterima] = useState<number>(
    DATA_CONTOH.serahTerimaContoh.diterimaKg
  );
  const [mitraStatusTersimpan, setMitraStatusTersimpan] = useState(false);

  const pendingSyncCount = entries.filter((e) => !e.terkirim).length;
  const totalTercatatKg = entries.reduce((sum, e) => sum + e.beratKg, 0);

  const handleSaveEntry = () => {
    const now = new Date();
    const waktu = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const newEntry: WeighingEntry = {
      id: `T-${String(entries.length + 1).padStart(2, '0')}`,
      sekolah,
      komponen,
      beratKg,
      waktu,
      foto: fotoLampiran,
      terkirim: !offlineMode,
    };
    setEntries((prev) => [newEntry, ...prev]);
    setFotoLampiran(false);
    setPetugasNotif(
      offlineMode
        ? `Tersimpan luring (${formatDesimal(beratKg)} kg). Timbangan direset ke 0,0 kg.`
        : `Tersimpan dan terkirim (${formatDesimal(beratKg)} kg).`
    );
    window.setTimeout(() => setPetugasNotif(''), 2500);
  };

  const handleSyncEntries = () => {
    setEntries((prev) => prev.map((e) => ({ ...e, terkirim: true })));
    setPetugasNotif('Semua antrean luring telah tersinkron.');
    window.setTimeout(() => setPetugasNotif(''), 2500);
  };

  const handleDeleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const selisihKg = Math.abs(beratDiserahkan - beratDiterima);
  const selisihPersen = beratDiserahkan > 0 ? (selisihKg / beratDiserahkan) * 100 : 0;
  const selisihMelebihiBatas = selisihPersen > OPERASI.batasSelisihTimbangPersen;

  const isApproved = proposalDecision === 'approved';
  const sayurVal = isApproved
    ? DATA_CONTOH.komponen.sayurBeningSetelahSetujuPersen
    : DATA_CONTOH.komponen.sayurBeningAwalPersen;

  return (
    <div id="demo" className="flex-1 flex flex-col">
      {/* 1. KEPALA HALAMAN */}
      <section className="bg-surface border-b border-outline min-h-[260px] flex items-center py-14">
        <div className="max-w-[1200px] w-full mx-auto px-6 flex flex-col items-start gap-5">
          <span
            role="status"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-on-accent font-label text-label-md shadow-sm"
          >
            <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Contoh tampilan, bukan data lapangan</span>
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary max-w-3xl text-balance">
            Coba langsung alur kerja NolSisa
          </h1>
          <p className="font-body text-body-lg text-on-surface max-w-2xl text-pretty">
            Pilih peran di bawah untuk mencoba penimbangan, tinjauan menu ahli gizi, pencocokan
            berat mitra, dan dasbor yayasan.
          </p>
        </div>
      </section>

      {/* 2. RUANG DEMO INTERAKTIF */}
      <section className="py-20 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-8">
          {/* Tab Peran */}
          <div
            role="tablist"
            aria-label="Pilih peran demo NolSisa"
            className="inline-flex self-start flex-wrap items-center gap-2 p-1.5 rounded-full bg-surface-card border border-outline"
          >
            {(
              [
                { id: 'petugas', label: 'Petugas dapur' },
                { id: 'ahli-gizi', label: 'Ahli gizi' },
                { id: 'mitra', label: 'Mitra' },
                { id: 'yayasan', label: 'Yayasan' },
              ] as const
            ).map((tab) => {
              const selected = role === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setRole(tab.id)}
                  className={`px-6 py-2.5 rounded-full font-label text-label-lg transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface hover:bg-surface-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Bingkai Aplikasi Demo */}
          <div className="bg-surface border border-outline rounded-lg shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Sidebar */}
            <aside className="lg:col-span-3 bg-surface-card border-b lg:border-b-0 lg:border-r border-outline p-6 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">
                    <ScaleLogoIcon className="w-4 h-4" />
                  </span>
                  <span className="font-headline text-label-lg text-on-surface">NolSisa</span>
                </div>
                <nav aria-label="Menu ruang demo" className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('petugas')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-md font-label text-label-md transition-colors cursor-pointer ${
                      role === 'petugas'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface hover:bg-surface-white'
                    }`}
                  >
                    Timbang Dapur
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('ahli-gizi')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-md font-label text-label-md transition-colors cursor-pointer ${
                      role === 'ahli-gizi'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface hover:bg-surface-white'
                    }`}
                  >
                    Dasbor Ahli Gizi
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('mitra')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-md font-label text-label-md transition-colors cursor-pointer ${
                      role === 'mitra'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface hover:bg-surface-white'
                    }`}
                  >
                    Serah Terima Mitra
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('yayasan')}
                    className={`w-full text-left px-3.5 py-2.5 rounded-md font-label text-label-md transition-colors cursor-pointer ${
                      role === 'yayasan'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface hover:bg-surface-white'
                    }`}
                  >
                    Laporan Yayasan
                  </button>
                </nav>
              </div>
              <div className="pt-4 border-t border-outline flex flex-col gap-1">
                <p className="font-label text-label-sm text-on-surface-muted">Mode contoh</p>
                <p className="font-label text-label-md text-on-surface">
                  {role === 'petugas'
                    ? 'Petugas SPPG'
                    : role === 'ahli-gizi'
                      ? 'Ahli Gizi SPPG'
                      : role === 'mitra'
                        ? 'Mitra Pengolah'
                        : 'Pengawas Yayasan'}
                </p>
              </div>
            </aside>

            {/* Konten Utama Demo */}
            <div className="lg:col-span-9 p-6 md:p-8 bg-surface-white flex flex-col gap-6">
              {/* PERAN: PETUGAS DAPUR */}
              {role === 'petugas' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-headline text-headline-sm text-on-surface">
                        Simulasi Timbang
                      </h2>
                      <p className="font-label text-label-md text-on-surface-muted">
                        Target {OPERASI.targetDetikPerKomponen} detik atau kurang per komponen
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setOfflineMode((prev) => !prev)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border font-label text-label-sm cursor-pointer ${
                          offlineMode
                            ? 'bg-surface-card border-primary text-primary'
                            : 'bg-status-ok-bg border-status-ok text-status-ok'
                        }`}
                      >
                        {offlineMode ? (
                          <WifiOff className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Wifi className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>{offlineMode ? 'Mode luring' : 'Mode daring'}</span>
                      </button>
                      {pendingSyncCount > 0 && (
                        <button
                          type="button"
                          onClick={handleSyncEntries}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-accent text-on-accent font-label text-label-sm hover:opacity-90 cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Sinkronkan ({pendingSyncCount})</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    <div className="md:col-span-5 bg-surface border border-outline rounded-lg p-5 flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="demo-sekolah"
                          className="font-label text-label-md text-on-surface"
                        >
                          Sekolah
                        </label>
                        <select
                          id="demo-sekolah"
                          value={sekolah}
                          onChange={(e) => setSekolah(e.target.value)}
                          className="w-full min-h-[44px] px-3 py-2 rounded-md bg-surface-white border border-outline text-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          {SEKOLAH_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="demo-komponen"
                          className="font-label text-label-md text-on-surface"
                        >
                          Komponen menu
                        </label>
                        <select
                          id="demo-komponen"
                          value={komponen}
                          onChange={(e) => setKomponen(e.target.value)}
                          className="w-full min-h-[44px] px-3 py-2 rounded-md bg-surface-white border border-outline text-on-surface font-body text-body-md focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          {KOMPONEN_OPTIONS.map((k) => (
                            <option key={k} value={k}>
                              {k}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="demo-berat"
                            className="font-label text-label-md text-on-surface"
                          >
                            Bacaan timbangan
                          </label>
                          <span className="font-headline text-headline-sm text-primary tabular-nums">
                            {formatDesimal(beratKg)} kg
                          </span>
                        </div>
                        <input
                          id="demo-berat"
                          type="range"
                          min={0.5}
                          max={10}
                          step={0.1}
                          value={beratKg}
                          onChange={(e) => setBeratKg(Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                      </div>

                      <div className="flex flex-col gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={handleSaveEntry}
                          className="w-full min-h-[48px] px-4 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors cursor-pointer"
                        >
                          Simpan &amp; tare
                        </button>
                        <button
                          type="button"
                          onClick={() => setFotoLampiran((prev) => !prev)}
                          className={`w-full min-h-[44px] px-4 py-2 rounded-md border font-label text-label-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                            fotoLampiran
                              ? 'bg-status-ok-bg border-status-ok text-status-ok'
                              : 'bg-accent border-accent text-on-accent'
                          }`}
                        >
                          <Camera className="w-4 h-4" aria-hidden="true" />
                          <span>{fotoLampiran ? 'Foto bukti terlampir' : 'Lampirkan foto bukti'}</span>
                        </button>
                      </div>

                      {petugasNotif && (
                        <p
                          role="status"
                          className="font-label text-label-sm text-status-ok bg-status-ok-bg border border-status-ok rounded-md px-3 py-2"
                        >
                          {petugasNotif}
                        </p>
                      )}
                    </div>

                    <div className="md:col-span-7 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-label text-label-lg text-on-surface">
                          Catatan timbang hari ini ({entries.length})
                        </h3>
                        <span className="font-label text-label-md text-primary tabular-nums">
                          Total: {formatDesimal(totalTercatatKg)} kg
                        </span>
                      </div>
                      <div className="bg-surface-white border border-outline rounded-md overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-surface-card border-b border-outline">
                              <th scope="col" className="px-4 py-3 font-label text-label-sm text-on-surface">
                                Sekolah
                              </th>
                              <th scope="col" className="px-4 py-3 font-label text-label-sm text-on-surface">
                                Komponen
                              </th>
                              <th scope="col" className="px-4 py-3 font-label text-label-sm text-on-surface">
                                Berat
                              </th>
                              <th scope="col" className="px-4 py-3 font-label text-label-sm text-on-surface">
                                Status
                              </th>
                              <th scope="col" className="px-4 py-3 font-label text-label-sm text-on-surface">
                                Hapus
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-outline-subtle">
                            {entries.length === 0 ? (
                              <tr>
                                <td
                                  colSpan={5}
                                  className="px-4 py-6 text-center font-body text-body-md text-on-surface-muted"
                                >
                                  Belum ada catatan timbang. Tekan Simpan &amp; tare untuk menambahkan.
                                </td>
                              </tr>
                            ) : (
                              entries.map((entry) => (
                                <tr key={entry.id}>
                                  <td className="px-4 py-3 font-label text-label-sm text-on-surface">
                                    {entry.sekolah}
                                    <span className="block text-on-surface-muted font-normal">
                                      {entry.waktu}
                                      {entry.foto ? ' · Ada foto' : ''}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3 font-body text-body-md text-on-surface">
                                    {entry.komponen}
                                  </td>
                                  <td className="px-4 py-3 font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">
                                    {formatDesimal(entry.beratKg)} kg
                                  </td>
                                  <td className="px-4 py-3 font-label text-label-sm whitespace-nowrap">
                                    <span
                                      className={
                                        entry.terkirim ? 'text-status-ok' : 'text-primary'
                                      }
                                    >
                                      {entry.terkirim ? 'Terkirim' : 'Antre luring'}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3">
                                    <button
                                      type="button"
                                      aria-label={`Hapus catatan ${entry.komponen} ${entry.sekolah}`}
                                      onClick={() => handleDeleteEntry(entry.id)}
                                      className="p-1.5 rounded-md text-status-warn hover:bg-status-warn-bg cursor-pointer"
                                    >
                                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                                    </button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* PERAN: AHLI GIZI */}
              {role === 'ahli-gizi' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-headline text-headline-sm text-on-surface">
                        Dasbor Ahli Gizi
                      </h2>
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
                        {isApproved
                          ? DATA_CONTOH.tingkatSisaSetelahSetujuPersen
                          : DATA_CONTOH.tingkatSisaAwalPersen}
                        %
                      </p>
                    </div>
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">Banding awal</p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {isApproved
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
                              {isApproved
                                ? 'Tumis buncis-wortel (usulan aktif)'
                                : 'Sayur bening (ditandai)'}
                            </span>
                            <span
                              className={`tabular-nums ${
                                isApproved ? 'text-status-ok' : 'text-status-warn'
                              }`}
                            >
                              {sayurVal}%
                            </span>
                          </div>
                          <div className="w-full h-3 rounded-full bg-surface-white border border-outline overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                isApproved ? 'bg-status-ok' : 'bg-status-warn'
                              }`}
                              style={{ width: `${sayurVal}%` }}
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
                        <p className="font-label text-label-sm text-on-surface-muted">
                          {proposalDecision === 'approved'
                            ? `Disetujui untuk siklus berikutnya (proyeksi turun ke ${DATA_CONTOH.komponen.sayurBeningSetelahSetujuPersen}%).`
                            : proposalDecision === 'rejected'
                              ? 'Usulan ditolak. Menu sayur bening tetap dipertahankan.'
                              : `Ditandai di ${DATA_CONTOH.sekolahDitandai} dari ${DATA_CONTOH.jumlahSekolah} sekolah, dua siklus menu.`}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setProposalDecision('approved')}
                          className={`px-4 py-2 rounded-md font-label text-label-md cursor-pointer ${
                            proposalDecision === 'approved'
                              ? 'bg-status-ok text-on-status-ok'
                              : 'bg-primary text-on-primary hover:bg-primary-hover'
                          }`}
                        >
                          {proposalDecision === 'approved' ? 'Disetujui' : 'Setujui'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setProposalDecision('rejected')}
                          className={`px-4 py-2 rounded-md border font-label text-label-md cursor-pointer ${
                            proposalDecision === 'rejected'
                              ? 'bg-status-warn-bg border-status-warn text-status-warn'
                              : 'bg-surface-white border-outline text-on-surface hover:bg-surface'
                          }`}
                        >
                          {proposalDecision === 'rejected' ? 'Ditolak' : 'Tolak'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setCalcOpen(true)}
                          className="px-4 py-2 rounded-md bg-surface-white border border-outline text-on-surface font-label text-label-md hover:bg-surface cursor-pointer"
                        >
                          Lihat perhitungan
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* PERAN: MITRA */}
              {role === 'mitra' && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="font-headline text-headline-sm text-on-surface">
                        Cocokkan Berat Serah Terima
                      </h2>
                      <p className="font-label text-label-md text-on-surface-muted">
                        Selisih di atas {OPERASI.batasSelisihTimbangPersen}% diperiksa pengawas
                        sebelum imbalan dibayar.
                      </p>
                    </div>
                    <span
                      role="status"
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-label text-label-md ${
                        selisihMelebihiBatas
                          ? 'bg-status-warn-bg border-status-warn text-status-warn'
                          : 'bg-surface-white border-status-ok text-status-ok'
                      }`}
                    >
                      {selisihMelebihiBatas ? (
                        <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Check className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        Selisih {formatDesimal(selisihPersen)}%,{' '}
                        {selisihMelebihiBatas ? 'perlu diperiksa' : 'sesuai'}
                      </span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-surface-card border border-outline rounded-md p-5 flex flex-col gap-3">
                      <label
                        htmlFor="mitra-serah"
                        className="font-label text-label-md text-on-surface"
                      >
                        Berat diserahkan dapur (kg)
                      </label>
                      <div className="flex items-center gap-3">
                        <Scale className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                        <input
                          id="mitra-serah"
                          type="number"
                          min={0}
                          max={200}
                          step={0.1}
                          value={beratDiserahkan}
                          onChange={(e) => {
                            setBeratDiserahkan(Math.max(0, Number(e.target.value)));
                            setMitraStatusTersimpan(false);
                          }}
                          className="w-full min-h-[48px] px-4 py-2 rounded-md bg-surface-white border border-outline font-headline text-headline-sm text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>

                    <div className="bg-surface-card border border-outline rounded-md p-5 flex flex-col gap-3">
                      <label
                        htmlFor="mitra-terima"
                        className="font-label text-label-md text-on-surface"
                      >
                        Berat diterima mitra (kg)
                      </label>
                      <div className="flex items-center gap-3">
                        <Scale className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                        <input
                          id="mitra-terima"
                          type="number"
                          min={0}
                          max={200}
                          step={0.1}
                          value={beratDiterima}
                          onChange={(e) => {
                            setBeratDiterima(Math.max(0, Number(e.target.value)));
                            setMitraStatusTersimpan(false);
                          }}
                          className="w-full min-h-[48px] px-4 py-2 rounded-md bg-surface-white border border-outline font-headline text-headline-sm text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 bg-surface border border-outline rounded-md p-5">
                    <p className="font-body text-body-md text-on-surface">
                      Selisih mutlak:{' '}
                      <strong className="tabular-nums">{formatDesimal(selisihKg)} kg</strong> (
                      <strong className="tabular-nums">{formatDesimal(selisihPersen)}%</strong> dari
                      berat serah).
                    </p>
                    <button
                      type="button"
                      onClick={() => setMitraStatusTersimpan(true)}
                      className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover cursor-pointer"
                    >
                      {mitraStatusTersimpan ? 'Berita acara tercatat' : 'Simpan serah terima'}
                    </button>
                  </div>
                </>
              )}

              {/* PERAN: YAYASAN */}
              {role === 'yayasan' && (
                <div className="flex flex-col gap-6">
                  <div>
                    <h2 className="font-headline text-headline-sm text-on-surface">
                      Semua Dapur &amp; Rekap Bulanan
                    </h2>
                    <p className="font-label text-label-md text-on-surface-muted">
                      {DATA_CONTOH.laporanBulanan.hariLayanan} hari layanan · contoh data
                    </p>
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
                      <p className="font-label text-label-sm text-on-surface-muted">Selisih</p>
                      <p className="font-headline text-headline-sm text-status-ok tabular-nums mt-1">
                        {formatDesimal(DATA_CONTOH.laporanBulanan.selisihPersen)}%
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface-white border border-outline rounded-md overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-surface-card border-b border-outline">
                          <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
                            Dapur
                          </th>
                          <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
                            Total sisa
                          </th>
                          <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
                            Selisih
                          </th>
                          <th scope="col" className="px-5 py-3.5 font-label text-label-md text-on-surface">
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
                            <td className="px-5 py-3.5 font-label text-label-md text-on-surface">
                              {d.nama}
                            </td>
                            <td className="px-5 py-3.5 font-body text-body-md text-on-surface tabular-nums">
                              {d.totalKg} kg
                            </td>
                            <td
                              className={`px-5 py-3.5 font-body text-body-md tabular-nums ${
                                d.status === 'cek' ? 'text-status-warn' : 'text-on-surface'
                              }`}
                            >
                              {formatDesimal(d.selisihPersen)}%
                            </td>
                            <td className="px-5 py-3.5">
                              {d.status === 'sesuai' ? (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-white border border-status-ok text-status-ok font-label text-label-sm">
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Sesuai</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-white border border-status-warn text-status-warn font-label text-label-sm">
                                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Perlu dicek</span>
                                </span>
                              )}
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

      {/* 3. AJAKAN KE /DAFTAR */}
      <section className="py-20 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="bg-surface-card border border-outline rounded-lg p-10 md:p-14 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary text-balance">
                Ingin mencoba di dapur Anda?
              </h2>
              <p className="font-body text-body-md text-on-surface">
                Daftarkan dapur untuk audit sisa gratis dan laporan satu halaman.
              </p>
            </div>
            <Link
              to="/daftar"
              className="inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change shadow-sm shrink-0"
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
