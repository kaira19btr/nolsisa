import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Camera,
  Check,
  Info,
  RefreshCw,
  RotateCcw,
  Scale,
  Trash2,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import {
  DATA_CONTOH,
  OPERASI,
  RUMUS_SISA,
  formatDesimal,
} from '../config/angka';
import {
  DemoRole,
  DemoState,
  WeighingEntry,
  computeTingkatSisa,
  getExtraSyncedWeightKg,
  loadDemoState,
  resetDemoState,
  saveDemoState,
  syncPendingEntries,
} from '../data/demoStore';
import { CalculationModal } from '../components/CalculationModal';
import { ScaleLogoIcon } from '../components/Navbar';

const SEKOLAH_OPTIONS = Object.keys(DATA_CONTOH.porsiPerSekolah);
const KOMPONEN_OPTIONS = Object.keys(DATA_CONTOH.beratStandarGram);

export const DemoPage: React.FC = () => {
  const [role, setRole] = useState<DemoRole>('ahli-gizi');
  const [demoState, setDemoState] = useState<DemoState>(() => loadDemoState());
  const [calcOpen, setCalcOpen] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // State input petugas dapur (mulai dari 0 kg)
  const [sekolah, setSekolah] = useState(SEKOLAH_OPTIONS[0]);
  const [komponen, setKomponen] = useState('Sayur bening');
  const [beratKg, setBeratKg] = useState<number>(0);
  const [fotoLampiran, setFotoLampiran] = useState(false);
  const [petugasNotif, setPetugasNotif] = useState('');

  // State input alasan penolakan ahli gizi
  const [rejectFormOpen, setRejectFormOpen] = useState(false);
  const [rejectReasonDraft, setRejectReasonDraft] = useState(
    demoState.proposalDecision.status === 'rejected' ? demoState.proposalDecision.reason : ''
  );
  const [rejectError, setRejectError] = useState('');

  // State form serah terima mitra
  const [serahInput, setSerahInput] = useState<string>(
    String(demoState.handover.diserahkanKg)
  );
  const [terimaInput, setTerimaInput] = useState<string>(
    String(demoState.handover.diterimaKg)
  );
  const [catatanPengawas, setCatatanPengawas] = useState<string>(
    demoState.handover.catatanPengawas
  );
  const [mitraError, setMitraError] = useState('');
  const [mitraSavedMsg, setMitraSavedMsg] = useState('');
  const serahInputRef = useRef<HTMLInputElement>(null);

  // Simpan setiap perubahan state demo ke localStorage
  useEffect(() => {
    saveDemoState(demoState);
  }, [demoState]);

  // Tutup modal konfirmasi reset saat Escape ditekan
  useEffect(() => {
    if (!resetConfirmOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResetConfirmOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resetConfirmOpen]);

  const { offlineMode, entries, proposalDecision, handover } = demoState;
  const pendingSyncCount = entries.filter((e) => !e.terkirim).length;
  const syncedEntries = entries.filter((e) => e.terkirim);
  const totalTercatatKg = entries.reduce((sum, e) => sum + e.beratKg, 0);
  const extraSyncedKg = getExtraSyncedWeightKg(entries);
  const dapurATotalKg = DATA_CONTOH.laporanBulanan.totalTimbanganKg + extraSyncedKg;

  // Hitung selisih serah terima secara langsung
  const parsedSerah = serahInput.trim() === '' ? NaN : Number(serahInput);
  const parsedTerima = terimaInput.trim() === '' ? NaN : Number(terimaInput);
  const serahValid = !Number.isNaN(parsedSerah) && parsedSerah > 0;
  const terimaValid = !Number.isNaN(parsedTerima) && parsedTerima >= 0;
  const selisihKg = serahValid && terimaValid ? Math.abs(parsedSerah - parsedTerima) : 0;
  const selisihPersen = serahValid && terimaValid ? (selisihKg / parsedSerah) * 100 : 0;
  const selisihMelebihiBatas =
    serahValid && terimaValid && selisihPersen > OPERASI.batasSelisihTimbangPersen;

  const showPetugasNotif = (message: string) => {
    setPetugasNotif(message);
    window.setTimeout(() => {
      setPetugasNotif((current) => (current === message ? '' : current));
    }, 3000);
  };

  // Simpan & tare: simpan catatan baru dan reset bacaan timbangan + slider ke 0
  const handleSaveEntry = () => {
    if (beratKg <= 0) return;

    const now = new Date();
    const waktu = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;
    const savedWeight = Number(beratKg.toFixed(1));
    const uniqueId = `T-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const newEntry: WeighingEntry = {
      id: uniqueId,
      sekolah,
      komponen,
      beratKg: savedWeight,
      waktu,
      foto: fotoLampiran,
      terkirim: !offlineMode,
      isDefault: false,
    };

    setDemoState((prev) => ({
      ...prev,
      entries: [newEntry, ...prev.entries],
    }));

    setBeratKg(0);
    setFotoLampiran(false);

    showPetugasNotif(
      offlineMode
        ? `Tersimpan luring (${formatDesimal(savedWeight)} kg). Timbangan direset ke 0 kg.`
        : `Tersimpan dan terkirim (${formatDesimal(savedWeight)} kg). Timbangan direset ke 0 kg.`
    );
  };

  // Alihkan mode luring <-> daring; saat kembali daring, sinkronkan tepat satu kali
  const handleToggleOfflineMode = () => {
    if (offlineMode) {
      const { nextEntries, syncedCount } = syncPendingEntries(entries);
      setDemoState((prev) => ({
        ...prev,
        offlineMode: false,
        entries: nextEntries,
      }));
      if (syncedCount > 0) {
        showPetugasNotif(
          `Mode daring aktif. ${syncedCount} catatan luring terkirim tepat satu kali.`
        );
      } else {
        showPetugasNotif('Mode daring aktif.');
      }
    } else {
      setDemoState((prev) => ({
        ...prev,
        offlineMode: true,
      }));
      showPetugasNotif('Mode luring aktif. Catatan baru akan mengantre di perangkat.');
    }
  };

  // Tombol sinkronkan manual (nonaktif selama mode luring)
  const handleSyncEntries = () => {
    if (offlineMode) return;
    const { nextEntries, syncedCount } = syncPendingEntries(entries);
    if (syncedCount === 0) return;
    setDemoState((prev) => ({
      ...prev,
      entries: nextEntries,
    }));
    showPetugasNotif(`${syncedCount} catatan berhasil disinkronkan.`);
  };

  const handleDeleteEntry = (id: string) => {
    setDemoState((prev) => ({
      ...prev,
      entries: prev.entries.filter((e) => e.id !== id),
    }));
  };

  // Keputusan usulan ahli gizi
  const handleApproveProposal = () => {
    setRejectFormOpen(false);
    setRejectError('');
    setDemoState((prev) => ({
      ...prev,
      proposalDecision: {
        status: 'approved',
        reason: '',
        updatedAt: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    }));
  };

  const handleOpenRejectForm = () => {
    setRejectFormOpen(true);
    setRejectReasonDraft(
      proposalDecision.status === 'rejected' ? proposalDecision.reason : rejectReasonDraft
    );
    setRejectError('');
  };

  const handleSubmitReject = () => {
    const trimmed = rejectReasonDraft.trim();
    if (!trimmed) {
      setRejectError('Alasan penolakan wajib diisi.');
      return;
    }
    setRejectError('');
    setRejectFormOpen(false);
    setDemoState((prev) => ({
      ...prev,
      proposalDecision: {
        status: 'rejected',
        reason: trimmed,
        updatedAt: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    }));
  };

  // Validasi dan simpan serah terima mitra
  const handleSaveHandover = () => {
    setMitraSavedMsg('');
    if (!serahValid) {
      setMitraError('Berat diserahkan harus lebih dari 0 kg.');
      return;
    }
    if (!terimaValid) {
      setMitraError('Berat diterima tidak boleh negatif.');
      return;
    }
    if (selisihMelebihiBatas && !catatanPengawas.trim()) {
      setMitraError(
        `Selisih di atas ${OPERASI.batasSelisihTimbangPersen}% tidak dapat disimpan sebelum ditimbang ulang atau diberi catatan pengawas.`
      );
      return;
    }

    setMitraError('');
    const savedAt = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setDemoState((prev) => ({
      ...prev,
      handover: {
        diserahkanKg: parsedSerah,
        diterimaKg: parsedTerima,
        selisihPersen: Number(selisihPersen.toFixed(1)),
        catatanPengawas: catatanPengawas.trim(),
        savedAt,
      },
    }));

    setMitraSavedMsg(
      selisihMelebihiBatas
        ? `Berita acara disimpan dengan catatan pengawas (${savedAt}).`
        : `Berita acara serah terima tersimpan (${savedAt}).`
    );
  };

  const handleReweigh = () => {
    setMitraError('');
    setMitraSavedMsg('');
    serahInputRef.current?.focus();
    serahInputRef.current?.select();
  };

  // Atur ulang seluruh data demo ke kondisi awal
  const handleConfirmReset = () => {
    const fresh = resetDemoState();
    setDemoState(fresh);
    setBeratKg(0);
    setFotoLampiran(false);
    setSekolah(SEKOLAH_OPTIONS[0]);
    setKomponen('Sayur bening');
    setRejectFormOpen(false);
    setRejectReasonDraft('');
    setRejectError('');
    setSerahInput(String(fresh.handover.diserahkanKg));
    setTerimaInput(String(fresh.handover.diterimaKg));
    setCatatanPengawas('');
    setMitraError('');
    setMitraSavedMsg('');
    setResetConfirmOpen(false);
    showPetugasNotif('Data demo telah dikembalikan ke kondisi awal.');
  };

  const isApproved = proposalDecision.status === 'approved';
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
          {/* Baris Tab Peran + Tombol Atur Ulang Data Demo */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Pilih peran demo NolSisa"
              className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-surface-card border border-outline"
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

            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-surface-white border border-outline text-on-surface-muted hover:text-status-warn hover:border-status-warn font-label text-label-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Atur ulang data demo</span>
            </button>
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
                        onClick={handleToggleOfflineMode}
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
                          disabled={offlineMode}
                          aria-disabled={offlineMode}
                          title={
                            offlineMode
                              ? 'Nyalakan mode daring untuk menyinkronkan catatan'
                              : 'Sinkronkan antrean sekarang'
                          }
                          onClick={handleSyncEntries}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-accent text-on-accent font-label text-label-sm transition-opacity enabled:hover:opacity-90 enabled:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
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
                          <span
                            data-testid="bacaan-timbangan"
                            className="font-headline text-headline-sm text-primary tabular-nums"
                          >
                            {formatDesimal(beratKg)} kg
                          </span>
                        </div>
                        <input
                          id="demo-berat"
                          type="range"
                          min={0}
                          max={10}
                          step={0.1}
                          value={beratKg}
                          onChange={(e) => setBeratKg(Number(e.target.value))}
                          className="w-full accent-primary cursor-pointer"
                        />
                        <div className="flex justify-between font-label text-label-sm text-on-surface-muted tabular-nums">
                          <span>0 kg</span>
                          <span>10 kg</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2.5 pt-1">
                        <button
                          type="button"
                          disabled={beratKg <= 0}
                          onClick={handleSaveEntry}
                          className="w-full min-h-[48px] px-4 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg transition-colors enabled:hover:bg-primary-hover enabled:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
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
                          <span>
                            {fotoLampiran ? 'Foto bukti terlampir' : 'Lampirkan foto bukti'}
                          </span>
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
                      <div className="flex items-center justify-between gap-4">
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
                                  Belum ada catatan timbang. Geser timbangan lalu tekan Simpan &amp;
                                  tare.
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
                                      {entry.isDefault ? ' · Contoh' : ''}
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

                  {/* Metrik ringkas 18%, -4 poin, 92 kg, 0 kg tetap angka contoh */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">Tingkat sisa</p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {DATA_CONTOH.tingkatSisaAwalPersen}%
                      </p>
                    </div>
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">Banding awal</p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {DATA_CONTOH.selisihAwalPoin} poin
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
                          {proposalDecision.status === 'approved'
                            ? `Disetujui untuk siklus berikutnya${
                                proposalDecision.updatedAt ? ` (${proposalDecision.updatedAt})` : ''
                              }.`
                            : proposalDecision.status === 'rejected'
                              ? `Ditolak${
                                  proposalDecision.updatedAt
                                    ? ` (${proposalDecision.updatedAt})`
                                    : ''
                                }: ${proposalDecision.reason}`
                              : `Ditandai di ${DATA_CONTOH.sekolahDitandai} dari ${DATA_CONTOH.jumlahSekolah} sekolah, dua siklus menu.`}
                        </p>
                      </div>

                      {rejectFormOpen && (
                        <div className="flex flex-col gap-2 bg-surface-white border border-outline rounded-md p-3">
                          <label
                            htmlFor="reject-reason"
                            className="font-label text-label-sm text-on-surface"
                          >
                            Alasan penolakan *
                          </label>
                          <textarea
                            id="reject-reason"
                            rows={2}
                            value={rejectReasonDraft}
                            onChange={(e) => {
                              setRejectReasonDraft(e.target.value);
                              if (rejectError) setRejectError('');
                            }}
                            placeholder="Tuliskan alasan mengapa menu tidak diganti"
                            className="w-full px-3 py-2 rounded-md bg-surface border border-outline text-on-surface font-body text-label-md placeholder:text-on-surface-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                          {rejectError && (
                            <p role="alert" className="font-label text-label-sm text-status-warn">
                              {rejectError}
                            </p>
                          )}
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={handleSubmitReject}
                              className="px-3.5 py-1.5 rounded-md bg-status-warn text-on-status-warn font-label text-label-sm hover:opacity-90 cursor-pointer"
                            >
                              Simpan penolakan
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRejectFormOpen(false);
                                setRejectError('');
                              }}
                              className="px-3.5 py-1.5 rounded-md bg-surface border border-outline text-on-surface font-label text-label-sm hover:bg-surface-card cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={handleApproveProposal}
                          className={`px-4 py-2 rounded-md font-label text-label-md cursor-pointer ${
                            proposalDecision.status === 'approved'
                              ? 'bg-status-ok text-on-status-ok'
                              : 'bg-primary text-on-primary hover:bg-primary-hover'
                          }`}
                        >
                          {proposalDecision.status === 'approved' ? 'Disetujui' : 'Setujui'}
                        </button>
                        <button
                          type="button"
                          onClick={handleOpenRejectForm}
                          className={`px-4 py-2 rounded-md border font-label text-label-md cursor-pointer ${
                            proposalDecision.status === 'rejected'
                              ? 'bg-status-warn-bg border-status-warn text-status-warn'
                              : 'bg-surface-white border-outline text-on-surface hover:bg-surface'
                          }`}
                        >
                          {proposalDecision.status === 'rejected' ? 'Ditolak' : 'Tolak'}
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

                  {/* Tabel Catatan Terbaru (hanya catatan yang sudah terkirim) */}
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-label text-label-lg text-on-surface">
                        Catatan terbaru ({syncedEntries.length})
                      </h3>
                      <p className="font-label text-label-sm text-on-surface-muted">
                        Hanya menampilkan catatan yang sudah terkirim
                      </p>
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
                              Berat sisa
                            </th>
                            <th scope="col" className="px-4 py-3 font-label text-label-sm text-on-surface">
                              Tingkat sisa
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-subtle">
                          {syncedEntries.length === 0 ? (
                            <tr>
                              <td
                                colSpan={4}
                                className="px-4 py-6 text-center font-body text-body-md text-on-surface-muted"
                              >
                                Belum ada catatan terkirim. Nyalakan mode daring di tab Petugas
                                dapur untuk menyinkronkan catatan.
                              </td>
                            </tr>
                          ) : (
                            syncedEntries.map((entry) => {
                              const tingkat = Math.round(computeTingkatSisa(entry));
                              const overLimit = tingkat > RUMUS_SISA.batasPenandaanPersen;
                              return (
                                <tr key={entry.id}>
                                  <td className="px-4 py-3 font-label text-label-sm text-on-surface">
                                    {entry.sekolah}
                                  </td>
                                  <td className="px-4 py-3 font-body text-body-md text-on-surface">
                                    {entry.komponen}
                                  </td>
                                  <td className="px-4 py-3 font-body text-body-md text-on-surface tabular-nums whitespace-nowrap">
                                    {formatDesimal(entry.beratKg)} kg
                                  </td>
                                  <td
                                    className={`px-4 py-3 font-label text-label-md tabular-nums whitespace-nowrap ${
                                      overLimit ? 'text-status-warn' : 'text-on-surface'
                                    }`}
                                  >
                                    {tingkat}%
                                  </td>
                                </tr>
                              );
                            })
                          )}
                        </tbody>
                      </table>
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
                    {serahValid && terimaValid && (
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
                    )}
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
                          ref={serahInputRef}
                          id="mitra-serah"
                          type="number"
                          min={0.1}
                          max={500}
                          step={0.1}
                          value={serahInput}
                          onChange={(e) => {
                            setSerahInput(e.target.value);
                            setMitraError('');
                            setMitraSavedMsg('');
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
                          max={500}
                          step={0.1}
                          value={terimaInput}
                          onChange={(e) => {
                            setTerimaInput(e.target.value);
                            setMitraError('');
                            setMitraSavedMsg('');
                          }}
                          className="w-full min-h-[48px] px-4 py-2 rounded-md bg-surface-white border border-outline font-headline text-headline-sm text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>
                  </div>

                  {selisihMelebihiBatas && (
                    <div className="bg-status-warn-bg border border-status-warn rounded-md p-4 flex flex-col gap-2">
                      <label
                        htmlFor="mitra-catatan-pengawas"
                        className="font-label text-label-md text-status-warn"
                      >
                        Catatan pengawas (wajib jika selisih di atas{' '}
                        {OPERASI.batasSelisihTimbangPersen}%)
                      </label>
                      <textarea
                        id="mitra-catatan-pengawas"
                        rows={2}
                        value={catatanPengawas}
                        onChange={(e) => {
                          setCatatanPengawas(e.target.value);
                          setMitraError('');
                          setMitraSavedMsg('');
                        }}
                        placeholder="Tuliskan hasil pemeriksaan pengawas atau alasan selisih berat"
                        className="w-full px-3 py-2 rounded-md bg-surface-white border border-outline text-on-surface font-body text-body-md placeholder:text-on-surface-muted/60 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  )}

                  {mitraError && (
                    <p
                      role="alert"
                      className="font-label text-label-md text-status-warn bg-status-warn-bg border border-status-warn rounded-md px-4 py-3"
                    >
                      {mitraError}
                    </p>
                  )}

                  {mitraSavedMsg && (
                    <p
                      role="status"
                      className="font-label text-label-md text-status-ok bg-status-ok-bg border border-status-ok rounded-md px-4 py-3"
                    >
                      {mitraSavedMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 bg-surface border border-outline rounded-md p-5">
                    <div className="flex flex-col gap-1">
                      <p className="font-body text-body-md text-on-surface">
                        Selisih mutlak:{' '}
                        <strong className="tabular-nums">{formatDesimal(selisihKg)} kg</strong> (
                        <strong className="tabular-nums">{formatDesimal(selisihPersen)}%</strong>{' '}
                        dari berat serah).
                      </p>
                      {handover.savedAt && (
                        <p className="font-label text-label-sm text-on-surface-muted">
                          Tersimpan terakhir ({handover.savedAt}):{' '}
                          {formatDesimal(handover.diserahkanKg)} kg →{' '}
                          {formatDesimal(handover.diterimaKg)} kg (selisih{' '}
                          {formatDesimal(handover.selisihPersen)}%)
                          {handover.catatanPengawas ? ` · Catatan: ${handover.catatanPengawas}` : ''}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {selisihMelebihiBatas && (
                        <button
                          type="button"
                          onClick={handleReweigh}
                          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-md bg-surface-white border border-primary text-primary font-label text-label-md hover:bg-surface-card cursor-pointer"
                        >
                          Timbang ulang
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={
                          !serahValid ||
                          !terimaValid ||
                          (selisihMelebihiBatas && !catatanPengawas.trim())
                        }
                        onClick={handleSaveHandover}
                        className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-md bg-primary text-on-primary font-label text-label-md transition-colors enabled:hover:bg-primary-hover enabled:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Simpan serah terima
                      </button>
                    </div>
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
                      Dapur Contoh A · {DATA_CONTOH.laporanBulanan.hariLayanan} hari layanan ·
                      contoh data
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-surface-card border border-outline rounded-md p-4">
                      <p className="font-label text-label-sm text-on-surface-muted">
                        Total timbangan
                      </p>
                      <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                        {formatDesimal(dapurATotalKg)} kg
                      </p>
                      {extraSyncedKg > 0 && (
                        <p className="font-label text-label-sm text-primary mt-1 tabular-nums">
                          Belum dijemput: {formatDesimal(extraSyncedKg)} kg
                        </p>
                      )}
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
                        {DATA_CONTOH.daftarDapur.map((d) => {
                          const isDapurA = d.nama === 'Dapur Contoh A';
                          const totalDisplay = isDapurA ? dapurATotalKg : d.totalKg;
                          return (
                            <tr
                              key={d.nama}
                              className={d.status === 'cek' ? 'bg-surface-card' : undefined}
                            >
                              <td className="px-5 py-3.5 font-label text-label-md text-on-surface">
                                {d.nama}
                                {isDapurA && extraSyncedKg > 0 && (
                                  <span className="block font-label text-label-sm text-primary font-normal tabular-nums">
                                    Belum dijemput: {formatDesimal(extraSyncedKg)} kg
                                  </span>
                                )}
                              </td>
                              <td className="px-5 py-3.5 font-body text-body-md text-on-surface tabular-nums whitespace-nowrap">
                                {formatDesimal(totalDisplay)} kg
                              </td>
                              <td
                                className={`px-5 py-3.5 font-body text-body-md tabular-nums whitespace-nowrap ${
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
                          );
                        })}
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

      {/* Modal Konfirmasi Atur Ulang Data Demo */}
      {resetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-demo-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setResetConfirmOpen(false);
          }}
        >
          <div className="bg-surface-white border border-outline rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="bg-surface-card border-b border-outline px-6 py-4 flex items-center justify-between gap-4">
              <h2 id="reset-demo-title" className="font-headline text-headline-sm text-primary">
                Atur ulang data demo?
              </h2>
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                aria-label="Tutup konfirmasi"
                className="w-9 h-9 rounded-md bg-surface-white border border-outline text-on-surface flex items-center justify-center hover:bg-surface cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-5">
              <p className="font-body text-body-md text-on-surface">
                Semua catatan timbang baru, keputusan usulan, dan serah terima tersimpan di
                peramban ini akan dikembalikan ke data contoh awal.
              </p>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setResetConfirmOpen(false)}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-md bg-surface-white border border-outline text-on-surface font-label text-label-md hover:bg-surface-card cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-md bg-status-warn text-on-status-warn font-label text-label-md hover:opacity-90 cursor-pointer"
                >
                  Ya, atur ulang
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <CalculationModal open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
};
