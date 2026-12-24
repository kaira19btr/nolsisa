export interface TrialSubmission {
  id: string;
  namaDapur: string;
  namaKontak: string;
  peran: 'SPPG' | 'Ahli Gizi' | 'Yayasan' | 'Mitra Lokal' | 'Pemda / BGN';
  kota: string;
  jumlahSekolah: number;
  telepon: string;
  email: string;
  catatan: string;
  setujuData?: boolean;
  createdAt: string;
}

export interface NavItem {
  to: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/cara-kerja', label: 'Cara Kerja' },
  { to: '/produk', label: 'Produk' },
  { to: '/harga', label: 'Harga' },
  { to: '/dampak', label: 'Dampak' },
  { to: '/tentang', label: 'Tentang' },
];
