/**
 * Modul penyimpanan bersama untuk ruang demo NolSisa (/demo).
 * Menyimpan catatan timbang, keputusan usulan ahli gizi, dan serah terima mitra
 * secara persisten di localStorage.
 */

import {
  DATA_CONTOH,
  RUMUS_SISA,
  hitungTingkatSisaPersen,
} from '../config/angka';

export const DEMO_STORAGE_KEY = 'nolsisa_demo_state_v1';

export type DemoRole = 'petugas' | 'ahli-gizi' | 'mitra' | 'yayasan';

export interface WeighingEntry {
  id: string;
  sekolah: string;
  komponen: string;
  beratKg: number;
  waktu: string;
  foto: boolean;
  terkirim: boolean;
  /** Menandai tiga catatan contoh bawaan yang sudah termasuk dalam 360 kg Dapur Contoh A. */
  isDefault?: boolean;
}

export interface ProposalDecision {
  status: 'none' | 'approved' | 'rejected';
  reason: string;
  updatedAt?: string;
}

export interface HandoverRecord {
  diserahkanKg: number;
  diterimaKg: number;
  selisihPersen: number;
  catatanPengawas: string;
  savedAt?: string;
}

export interface DemoState {
  offlineMode: boolean;
  entries: WeighingEntry[];
  proposalDecision: ProposalDecision;
  handover: HandoverRecord;
}

export const INITIAL_DEMO_ENTRIES: WeighingEntry[] = [
  {
    id: 'T-01',
    sekolah: 'SDN Contoh 1',
    komponen: 'Sayur bening',
    beratKg: RUMUS_SISA.contohBeratSisaKg,
    waktu: '12:14',
    foto: true,
    terkirim: false,
    isDefault: true,
  },
  {
    id: 'T-02',
    sekolah: 'SDN Contoh 1',
    komponen: 'Ikan pindang',
    beratKg: 3.2,
    waktu: '12:16',
    foto: false,
    terkirim: false,
    isDefault: true,
  },
  {
    id: 'T-03',
    sekolah: 'SDN Contoh 2',
    komponen: 'Buah potong',
    beratKg: 1.8,
    waktu: '12:20',
    foto: false,
    terkirim: false,
    isDefault: true,
  },
];

export function getDefaultDemoState(): DemoState {
  return {
    offlineMode: true,
    entries: INITIAL_DEMO_ENTRIES.map((item) => ({ ...item })),
    proposalDecision: {
      status: 'none',
      reason: '',
    },
    handover: {
      diserahkanKg: DATA_CONTOH.serahTerimaContoh.diserahkanKg,
      diterimaKg: DATA_CONTOH.serahTerimaContoh.diterimaKg,
      selisihPersen: DATA_CONTOH.serahTerimaContoh.selisihPersen,
      catatanPengawas: '',
    },
  };
}

/** Membaca state demo dari localStorage dengan validasi aman. */
export function loadDemoState(): DemoState {
  const fallback = getDefaultDemoState();
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<DemoState>;
    if (!parsed || typeof parsed !== 'object') return fallback;

    const entries = Array.isArray(parsed.entries)
      ? parsed.entries.filter(
          (e): e is WeighingEntry =>
            !!e &&
            typeof e.id === 'string' &&
            typeof e.sekolah === 'string' &&
            typeof e.komponen === 'string' &&
            typeof e.beratKg === 'number' &&
            !Number.isNaN(e.beratKg)
        )
      : fallback.entries;

    const proposalDecision: ProposalDecision =
      parsed.proposalDecision &&
      (parsed.proposalDecision.status === 'none' ||
        parsed.proposalDecision.status === 'approved' ||
        parsed.proposalDecision.status === 'rejected')
        ? {
            status: parsed.proposalDecision.status,
            reason:
              typeof parsed.proposalDecision.reason === 'string'
                ? parsed.proposalDecision.reason
                : '',
            updatedAt: parsed.proposalDecision.updatedAt,
          }
        : fallback.proposalDecision;

    const handover: HandoverRecord =
      parsed.handover &&
      typeof parsed.handover.diserahkanKg === 'number' &&
      typeof parsed.handover.diterimaKg === 'number'
        ? {
            diserahkanKg: parsed.handover.diserahkanKg,
            diterimaKg: parsed.handover.diterimaKg,
            selisihPersen:
              typeof parsed.handover.selisihPersen === 'number'
                ? parsed.handover.selisihPersen
                : 0,
            catatanPengawas:
              typeof parsed.handover.catatanPengawas === 'string'
                ? parsed.handover.catatanPengawas
                : '',
            savedAt: parsed.handover.savedAt,
          }
        : fallback.handover;

    return {
      offlineMode:
        typeof parsed.offlineMode === 'boolean' ? parsed.offlineMode : fallback.offlineMode,
      entries,
      proposalDecision,
      handover,
    };
  } catch {
    return fallback;
  }
}

/** Menyimpan state demo ke localStorage. */
export function saveDemoState(state: DemoState): void {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan jika penyimpanan peramban penuh
  }
}

/** Menghapus state demo tersimpan dan mengembalikan data bawaan. */
export function resetDemoState(): DemoState {
  const defaults = getDefaultDemoState();
  try {
    localStorage.removeItem(DEMO_STORAGE_KEY);
  } catch {
    // Abaikan galat penyimpanan
  }
  saveDemoState(defaults);
  return defaults;
}

/**
 * Menghitung tingkat sisa (%) dari satu catatan timbang berdasarkan
 * jumlah porsi sekolah dan berat standar komponen di src/config/angka.ts.
 */
export function computeTingkatSisa(entry: Pick<WeighingEntry, 'sekolah' | 'komponen' | 'beratKg'>): number {
  const porsi = DATA_CONTOH.porsiPerSekolah[entry.sekolah] ?? 0;
  const beratStandarGram = DATA_CONTOH.beratStandarGram[entry.komponen] ?? 0;
  return hitungTingkatSisaPersen(entry.beratKg, porsi, beratStandarGram);
}

/**
 * Menghitung total berat catatan baru buatan pengguna (bukan 3 catatan contoh bawaan)
 * yang sudah terkirim.
 */
export function getExtraSyncedWeightKg(entries: WeighingEntry[]): number {
  return entries
    .filter((entry) => !entry.isDefault && entry.terkirim)
    .reduce((sum, entry) => sum + entry.beratKg, 0);
}

/** Menandai seluruh catatan luring menjadi terkirim tepat satu kali tanpa duplikasi. */
export function syncPendingEntries(entries: WeighingEntry[]): {
  nextEntries: WeighingEntry[];
  syncedCount: number;
} {
  let syncedCount = 0;
  const seenIds = new Set<string>();
  const nextEntries: WeighingEntry[] = [];

  for (const entry of entries) {
    if (seenIds.has(entry.id)) continue;
    seenIds.add(entry.id);
    if (!entry.terkirim) {
      syncedCount += 1;
      nextEntries.push({ ...entry, terkirim: true });
    } else {
      nextEntries.push(entry);
    }
  }

  return { nextEntries, syncedCount };
}
