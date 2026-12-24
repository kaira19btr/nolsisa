import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Check, ChevronLeft, Clock } from 'lucide-react';
import {
  DATA_CONTOH,
  OPERASI,
  RUMUS_SISA,
  formatDesimal,
  hitungTingkatSisaPersen,
} from '../config/angka';

type RoleTab = 'petugas' | 'ahli-gizi' | 'mitra' | 'yayasan';

const PHONE_SAMPLES = [
  {
    school: 'SDN Contoh 1',
    component: 'Sayur bening',
    weight: `${formatDesimal(RUMUS_SISA.contohBeratSisaKg)} kg`,
  },
  { school: 'SDN Contoh 2', component: 'Ikan pindang', weight: '2,8 kg' },
  { school: 'SDN Contoh 3', component: 'Buah potong', weight: '1,6 kg' },
];

export const ProdukPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<RoleTab>('petugas');
  const [phoneIdx, setPhoneIdx] = useState(0);
  const [queueCount, setQueueCount] = useState<number>(DATA_CONTOH.antreanLuringAwal);
  const [photoSaved, setPhotoSaved] = useState(false);
  const [menuDecision, setMenuDecision] = useState<'none' | 'approved' | 'rejected'>('none');

  const currentSample = PHONE_SAMPLES[phoneIdx];

  const handlePhoneSave = () => {
    setQueueCount((prev) => prev + 1);
    setPhoneIdx((prev) => (prev + 1) % PHONE_SAMPLES.length);
    setPhotoSaved(false);
  };

  const handlePhotoCapture = () => {
    setPhotoSaved(true);
    window.setTimeout(() => setPhotoSaved(false), 1800);
  };

  const beratTersajiKg = (RUMUS_SISA.contohPorsi * RUMUS_SISA.contohBeratStandarGram) / 1000;
  const hasilPersen = Math.round(
    hitungTingkatSisaPersen(
      RUMUS_SISA.contohBeratSisaKg,
      RUMUS_SISA.contohPorsi,
      RUMUS_SISA.contohBeratStandarGram
    )
  );
  const dasarPos = (RUMUS_SISA.garisDasarPersen / RUMUS_SISA.skalaMaksPersen) * 100;
  const batasPos = (RUMUS_SISA.batasPenandaanPersen / RUMUS_SISA.skalaMaksPersen) * 100;
  const hasilWidth = Math.min(100, (hasilPersen / RUMUS_SISA.skalaMaksPersen) * 100);

  return (
    <div id="produk" className="flex-1 flex flex-col">
      {/* 1. KEPALA HALAMAN */}
      <section className="bg-surface border-b border-outline min-h-[280px] flex items-center py-14">
        <div className="max-w-[1200px] w-full mx-auto px-6 flex flex-col gap-4">
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary max-w-3xl text-balance">
            Satu data, empat orang terbantu
          </h1>
          <p className="font-body text-body-lg text-on-surface max-w-2xl text-pretty">
            Petugas mencatat sekali. Ahli gizi, mitra, dan yayasan memakai catatan yang sama.
          </p>
        </div>
      </section>

      {/* 2. TAB PERAN — MENAMPILKAN ISI SESUAI PERAN */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center gap-12">
          <div
            role="tablist"
            aria-label="Peran pengguna NolSisa"
            className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-surface-card border border-outline"
          >
            {(
              [
                { id: 'petugas', label: 'Petugas dapur' },
                { id: 'ahli-gizi', label: 'Ahli gizi' },
                { id: 'mitra', label: 'Mitra' },
                { id: 'yayasan', label: 'Yayasan' },
              ] as const
            ).map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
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

          {/* PANEL ISI TAB: PETUGAS DAPUR */}
          {activeTab === 'petugas' && (
            <div
              role="tabpanel"
              aria-label="Petugas dapur"
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-4 flex flex-col gap-10">
                <div className="flex items-center gap-4">
                  <div className="bg-surface-card border border-outline rounded-lg p-5 flex-1 shadow-sm">
                    <p className="font-headline text-label-lg text-on-surface">Pilih sekolah</p>
                    <p className="font-body text-body-md text-on-surface-muted mt-1">
                      Data tersimpan per sekolah, bukan per dapur.
                    </p>
                  </div>
                  <div className="hidden lg:flex items-center shrink-0" aria-hidden="true">
                    <span className="w-10 h-0.5 bg-primary" />
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-surface-card border border-outline rounded-lg p-5 flex-1 shadow-sm">
                    <p className="font-headline text-label-lg text-on-surface">Mode luring</p>
                    <p className="font-body text-body-md text-on-surface-muted mt-1">
                      Tetap mencatat tanpa sinyal, lalu sinkron.
                    </p>
                  </div>
                  <div className="hidden lg:flex items-center shrink-0" aria-hidden="true">
                    <span className="w-10 h-0.5 bg-primary" />
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-surface-card border border-outline rounded-lg p-5 flex-1 shadow-sm">
                    <p className="font-headline text-label-lg text-on-surface">Tare otomatis</p>
                    <p className="font-body text-body-md text-on-surface-muted mt-1">
                      Wadah berikutnya mulai dari nol.
                    </p>
                  </div>
                  <div className="hidden lg:flex items-center shrink-0" aria-hidden="true">
                    <span className="w-10 h-0.5 bg-primary" />
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-center gap-6">
                <div className="w-full max-w-[310px] bg-surface border-4 border-on-surface rounded-xl shadow-xl overflow-hidden">
                  <div className="bg-primary text-on-primary px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      <span className="font-headline text-label-lg">Timbang</span>
                    </div>
                    <span className="font-label text-label-sm bg-primary-hover px-2.5 py-0.5 rounded-full tabular-nums">
                      Luring: {queueCount} antre
                    </span>
                  </div>

                  <div className="p-4 flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="bg-surface-white border border-outline rounded-md p-2.5">
                        <p className="font-label text-label-sm text-on-surface-muted">Sekolah</p>
                        <p className="font-label text-label-md text-on-surface truncate">
                          {currentSample.school}
                        </p>
                      </div>
                      <div className="bg-surface-white border border-outline rounded-md p-2.5">
                        <p className="font-label text-label-sm text-on-surface-muted">Komponen</p>
                        <p className="font-label text-label-md text-on-surface truncate">
                          {currentSample.component}
                        </p>
                      </div>
                    </div>

                    <div className="mx-auto w-40 h-40 rounded-full border-8 border-accent bg-surface-white shadow-sm flex flex-col items-center justify-center">
                      <span className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface tabular-nums">
                        {currentSample.weight}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-muted mt-1">
                        Bluetooth terhubung
                      </span>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={handlePhoneSave}
                        className="w-full min-h-[48px] px-4 py-3 rounded-md bg-primary text-on-primary text-center font-label text-label-lg hover:bg-primary-hover transition-colors flex items-center justify-center cursor-pointer"
                      >
                        Simpan &amp; tare
                      </button>
                      <button
                        type="button"
                        onClick={handlePhotoCapture}
                        className="w-full min-h-[48px] px-4 py-3 rounded-md bg-accent text-on-accent text-center font-label text-label-lg hover:opacity-90 transition-opacity flex items-center justify-center cursor-pointer"
                      >
                        {photoSaved ? 'Foto tersimpan' : 'Foto bukti'}
                      </button>
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-accent text-on-accent font-label text-label-md shadow-sm">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Target {OPERASI.targetDetikPerKomponen} detik atau kurang per komponen</span>
                </span>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-10">
                <div className="flex items-center gap-4">
                  <div className="hidden lg:flex items-center shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                    <span className="w-10 h-0.5 bg-primary" />
                  </div>
                  <div className="bg-surface-card border border-outline rounded-lg p-5 flex-1 shadow-sm">
                    <p className="font-headline text-label-lg text-on-surface">Per komponen</p>
                    <p className="font-body text-body-md text-on-surface-muted mt-1">
                      Nasi, lauk, sayur, dan buah dipisah.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="hidden lg:flex items-center shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                    <span className="w-10 h-0.5 bg-primary" />
                  </div>
                  <div className="bg-surface-card border border-outline rounded-lg p-5 flex-1 shadow-sm">
                    <p className="font-headline text-label-lg text-on-surface">
                      Timbangan terhubung
                    </p>
                    <p className="font-body text-body-md text-on-surface-muted mt-1">
                      Berat terbaca lewat Bluetooth.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="hidden lg:flex items-center shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                    <span className="w-10 h-0.5 bg-primary" />
                  </div>
                  <div className="bg-surface-card border border-outline rounded-lg p-5 flex-1 shadow-sm">
                    <p className="font-headline text-label-lg text-on-surface">Foto bukti</p>
                    <p className="font-body text-body-md text-on-surface-muted mt-1">
                      Diminta saat angka di luar batas wajar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PANEL ISI TAB: AHLI GIZI */}
          {activeTab === 'ahli-gizi' && (
            <div
              role="tabpanel"
              aria-label="Ahli gizi"
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-surface border border-outline rounded-lg p-6 md:p-10"
            >
              <div className="lg:col-span-5 flex flex-col gap-3">
                <span className="font-label text-label-md text-primary">Ahli gizi</span>
                <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface text-balance">
                  Sistem mengusulkan, manusia memutuskan.
                </h2>
                <p className="font-body text-body-md text-on-surface-muted">
                  Komponen ditandai bila melampaui batas {RUMUS_SISA.batasPenandaanPersen}% selama{' '}
                  {RUMUS_SISA.jumlahSiklusPenandaan} siklus menu berturut-turut.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="bg-surface-white border border-outline rounded-lg p-6 md:p-8 shadow-sm flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="font-label text-label-md text-on-surface-muted">
                      Usulan minggu ini
                    </span>
                    <span className="px-3 py-1 rounded-full bg-surface-card border border-outline font-label text-label-sm text-on-surface tabular-nums">
                      Sayur bening {DATA_CONTOH.komponen.sayurBeningAwalPersen}%
                    </span>
                  </div>
                  <p className="font-headline text-headline-sm text-on-surface">
                    Ganti sayur bening dengan tumis buncis-wortel (gizi setara)
                  </p>
                  {menuDecision !== 'none' && (
                    <p
                      className={`font-label text-label-md ${
                        menuDecision === 'approved' ? 'text-status-ok' : 'text-status-warn'
                      }`}
                    >
                      {menuDecision === 'approved'
                        ? 'Keputusan dicatat: usulan disetujui untuk siklus berikutnya.'
                        : 'Keputusan dicatat: usulan ditolak, menu tetap dipertahankan.'}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setMenuDecision('approved')}
                      className={`inline-flex items-center justify-center min-h-[48px] px-6 py-2.5 rounded-md font-label text-label-lg transition-colors cursor-pointer ${
                        menuDecision === 'approved'
                          ? 'bg-status-ok text-on-status-ok'
                          : 'bg-primary text-on-primary hover:bg-primary-hover'
                      }`}
                    >
                      {menuDecision === 'approved' ? 'Disetujui' : 'Setujui'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMenuDecision('rejected')}
                      className={`inline-flex items-center justify-center min-h-[48px] px-6 py-2.5 rounded-md border font-label text-label-lg transition-colors cursor-pointer ${
                        menuDecision === 'rejected'
                          ? 'bg-status-warn-bg border-status-warn text-status-warn'
                          : 'bg-surface-white border-outline text-on-surface hover:bg-surface-card'
                      }`}
                    >
                      {menuDecision === 'rejected' ? 'Ditolak' : 'Tolak'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PANEL ISI TAB: MITRA */}
          {activeTab === 'mitra' && (
            <div
              role="tabpanel"
              aria-label="Mitra"
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-surface border border-outline rounded-lg p-6 md:p-10"
            >
              <div className="lg:col-span-7 order-2 lg:order-1">
                <div className="bg-surface-white border border-outline rounded-lg p-6 md:p-8 shadow-sm flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="font-headline text-headline-sm text-on-surface">
                      {DATA_CONTOH.serahTerimaContoh.dapur}
                    </p>
                    <span
                      role="status"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-status-ok text-status-ok font-label text-label-md"
                    >
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>
                        Selisih {formatDesimal(DATA_CONTOH.serahTerimaContoh.selisihPersen)}%,
                        sesuai
                      </span>
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">Diserahkan</p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {formatDesimal(DATA_CONTOH.serahTerimaContoh.diserahkanKg)} kg
                      </p>
                    </div>
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">Diterima</p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {formatDesimal(DATA_CONTOH.serahTerimaContoh.diterimaKg)} kg
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-3">
                <span className="font-label text-label-md text-primary">Mitra</span>
                <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface text-balance">
                  Berat jemput dicocokkan dengan berat terima.
                </h2>
                <p className="font-body text-body-md text-on-surface-muted">
                  Selisih di atas {OPERASI.batasSelisihTimbangPersen}% otomatis ditandai untuk
                  pemeriksaan pengawas.
                </p>
              </div>
            </div>
          )}

          {/* PANEL ISI TAB: YAYASAN */}
          {activeTab === 'yayasan' && (
            <div
              role="tabpanel"
              aria-label="Yayasan"
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-surface border border-outline rounded-lg p-6 md:p-10"
            >
              <div className="lg:col-span-5 flex flex-col gap-3">
                <span className="font-label text-label-md text-primary">Yayasan</span>
                <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface text-balance">
                  Semua dapur dalam satu dasbor.
                </h2>
                <p className="font-body text-body-md text-on-surface-muted">
                  Pengawas memantau hingga {OPERASI.dapurPerKlaster} dapur dalam satu klaster lewat
                  daftar pengecualian.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="bg-surface-white border border-outline rounded-lg overflow-hidden shadow-sm">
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
            </div>
          )}
        </div>
      </section>

      {/* 3. RINGKASAN TIGA PERAN LAIN */}
      <section className="py-24 bg-surface border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-20">
          <div id="peran-ahli-gizi" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <span className="font-label text-label-md text-primary">Ahli gizi</span>
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface text-balance">
                Sistem mengusulkan, manusia memutuskan.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <div className="bg-surface-white border border-outline rounded-lg p-6 md:p-8 shadow-sm flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="font-label text-label-md text-on-surface-muted">
                    Usulan minggu ini
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface-card border border-outline font-label text-label-sm text-on-surface tabular-nums">
                    Sayur bening {DATA_CONTOH.komponen.sayurBeningAwalPersen}%
                  </span>
                </div>
                <p className="font-headline text-headline-sm text-on-surface">
                  Ganti sayur bening dengan tumis buncis-wortel (gizi setara)
                </p>
                {menuDecision !== 'none' && (
                  <p
                    className={`font-label text-label-md ${
                      menuDecision === 'approved' ? 'text-status-ok' : 'text-status-warn'
                    }`}
                  >
                    {menuDecision === 'approved'
                      ? 'Keputusan dicatat: usulan disetujui untuk siklus berikutnya.'
                      : 'Keputusan dicatat: usulan ditolak, menu tetap dipertahankan.'}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setMenuDecision('approved')}
                    className={`inline-flex items-center justify-center min-h-[48px] px-6 py-2.5 rounded-md font-label text-label-lg transition-colors cursor-pointer ${
                      menuDecision === 'approved'
                        ? 'bg-status-ok text-on-status-ok'
                        : 'bg-primary text-on-primary hover:bg-primary-hover'
                    }`}
                  >
                    {menuDecision === 'approved' ? 'Disetujui' : 'Setujui'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuDecision('rejected')}
                    className={`inline-flex items-center justify-center min-h-[48px] px-6 py-2.5 rounded-md border font-label text-label-lg transition-colors cursor-pointer ${
                      menuDecision === 'rejected'
                        ? 'bg-status-warn-bg border-status-warn text-status-warn'
                        : 'bg-surface-white border-outline text-on-surface hover:bg-surface-card'
                    }`}
                  >
                    {menuDecision === 'rejected' ? 'Ditolak' : 'Tolak'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div id="peran-mitra" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="bg-surface-white border border-outline rounded-lg p-6 md:p-8 shadow-sm flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="font-headline text-headline-sm text-on-surface">
                    {DATA_CONTOH.serahTerimaContoh.dapur}
                  </p>
                  <span
                    role="status"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-status-ok text-status-ok font-label text-label-md"
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>
                      Selisih {formatDesimal(DATA_CONTOH.serahTerimaContoh.selisihPersen)}%, sesuai
                    </span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface-card border border-outline rounded-md p-4">
                    <p className="font-label text-label-sm text-on-surface-muted">Diserahkan</p>
                    <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                      {formatDesimal(DATA_CONTOH.serahTerimaContoh.diserahkanKg)} kg
                    </p>
                  </div>
                  <div className="bg-surface-card border border-outline rounded-md p-4">
                    <p className="font-label text-label-sm text-on-surface-muted">Diterima</p>
                    <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                      {formatDesimal(DATA_CONTOH.serahTerimaContoh.diterimaKg)} kg
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-3">
              <span className="font-label text-label-md text-primary">Mitra</span>
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface text-balance">
                Berat jemput dicocokkan dengan berat terima.
              </h2>
            </div>
          </div>

          <div id="peran-yayasan" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col gap-3">
              <span className="font-label text-label-md text-primary">Yayasan</span>
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface text-balance">
                Semua dapur dalam satu dasbor.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <div className="bg-surface-white border border-outline rounded-lg overflow-hidden shadow-sm">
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
          </div>
        </div>
      </section>

      {/* 4. CARA MENGHITUNG, TERBUKA UNTUK DIPERIKSA */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary text-balance">
            Cara menghitung, terbuka untuk diperiksa
          </h2>

          <div className="bg-surface border border-outline rounded-lg p-6 md:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-primary text-on-primary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                  1
                </span>
                <div className="flex flex-col gap-1 min-w-0">
                  <p className="font-headline text-label-lg text-on-surface">Rumus</p>
                  <p className="font-mono text-mono-md text-on-surface bg-surface-white border border-outline rounded-sm px-3 py-2 break-words">
                    Tingkat sisa = berat sisa : (jumlah porsi x berat standar)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-primary text-on-primary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                  2
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-headline text-label-lg text-on-surface">Contoh</p>
                  <p className="font-body text-body-md text-on-surface">
                    {RUMUS_SISA.contohPorsi} porsi x {RUMUS_SISA.contohBeratStandarGram} g ={' '}
                    {formatDesimal(beratTersajiKg)} kg tersaji. Sisa{' '}
                    {formatDesimal(RUMUS_SISA.contohBeratSisaKg)} kg berarti {hasilPersen}%.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-primary text-on-primary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                  3
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-headline text-label-lg text-on-surface">Batas</p>
                  <p className="font-body text-body-md text-on-surface">
                    Garis dasar {RUMUS_SISA.garisDasarPersen}% + {RUMUS_SISA.pengaliSimpangan} x
                    simpangan baku {RUMUS_SISA.simpanganBakuPersen}% ={' '}
                    {RUMUS_SISA.batasPenandaanPersen}%. Ditandai bila terlampaui dalam{' '}
                    {RUMUS_SISA.jumlahSiklusPenandaan} siklus menu.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface-white border border-outline rounded-lg p-6 flex flex-col gap-6">
              <div className="flex items-center justify-between gap-2">
                <p className="font-headline text-label-lg text-on-surface">
                  Skala tingkat sisa (0–{RUMUS_SISA.skalaMaksPersen}%)
                </p>
                <span className="font-label text-label-md text-status-warn tabular-nums shrink-0">
                  Hasil {hasilPersen}%
                </span>
              </div>

              <div className="relative pt-8 pb-8">
                <div
                  className="absolute top-0 flex flex-col items-center -translate-x-1/2"
                  style={{ left: `${dasarPos}%` }}
                >
                  <span className="font-label text-label-sm text-on-surface-muted whitespace-nowrap">
                    {RUMUS_SISA.garisDasarPersen}% dasar
                  </span>
                  <span className="w-0.5 h-10 bg-on-surface-muted mt-1" />
                </div>

                <div
                  className="absolute top-0 flex flex-col items-center -translate-x-1/2"
                  style={{ left: `${batasPos}%` }}
                >
                  <span className="font-label text-label-sm text-primary whitespace-nowrap">
                    {RUMUS_SISA.batasPenandaanPersen}% batas
                  </span>
                  <span className="w-0.5 h-10 bg-primary mt-1" />
                </div>

                <div className="w-full h-5 rounded-full bg-surface-card border border-outline overflow-hidden relative">
                  <div
                    className="h-full bg-status-warn rounded-full"
                    style={{ width: `${hasilWidth}%` }}
                  />
                </div>

                <div className="flex justify-between mt-3 font-label text-label-sm text-on-surface-muted tabular-nums">
                  <span>0%</span>
                  <span>{RUMUS_SISA.skalaMaksPersen / 2}%</span>
                  <span className="text-status-warn font-semibold">{hasilPersen}% hasil</span>
                  <span>{RUMUS_SISA.skalaMaksPersen}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CATATAN KECIL & TOMBOL UTAMA */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center text-center gap-6">
          <p className="font-body text-body-md text-on-surface-muted max-w-xl">
            Rancangan layar dengan angka contoh. Prototipe ditargetkan selesai Maret 2027.
          </p>
          <Link
            to="/demo"
            className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change shadow-sm"
          >
            Coba Demo
          </Link>
        </div>
      </section>
    </div>
  );
};
