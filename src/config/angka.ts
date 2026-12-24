/**
 * Pusat konfigurasi seluruh angka, harga, kuota, diskon, faktor dampak,
 * ambang batas, dan fakta pada aplikasi NolSisa.
 *
 * Ubah nilai di file ini untuk memperbarui perhitungan dan teks angka
 * di seluruh halaman tanpa menyunting komponen satu per satu.
 */

// ---------------------------------------------------------------------------
// 1. HARGA, KUOTA, DAN DISKON
// ---------------------------------------------------------------------------

export const HARGA = {
  /** Biaya langganan bulanan per dapur SPPG (dalam Rupiah, sebelum PPN). */
  langgananPerBulan: 1_500_000,
  /** Label singkat biaya langganan untuk tampilan kartu harga. */
  labelLangganan: 'Rp1,5 juta',
  /** Persentase langganan terhadap anggaran operasional SPPG. */
  persenAnggaranOperasional: '1,2%',

  /** Biaya pemasangan dan perangkat sekali bayar per dapur (dalam Rupiah). */
  pemasanganSekaliBayar: 2_500_000,
  /** Label singkat biaya pemasangan untuk tampilan kartu harga. */
  labelPemasangan: 'Rp2,5 juta',

  /** Kuota sisa pangan harian per dapur sebelum dikenakan biaya tambahan (kg/hari). */
  kuotaHarianKg: 20,
  /** Tarif kelebihan kuota per kg sisa pangan yang diteruskan utuh ke mitra (Rupiah/kg). */
  tarifKelebihanPerKg: 500,
  /** Label singkat tarif kelebihan kuota. */
  labelTarifKelebihan: 'Rp500/kg',

  /** Persentase diskon khusus untuk langganan pilot 2027 (0,25 = 25%). */
  diskonPilotPersen: 0.25,
  /** Label teks diskon pilot 2027. */
  labelDiskonPilot: '25%',
  /** Tahun pelaksanaan program pilot dengan harga diskon. */
  tahunPilot: 2027,

  /** Batas input kalkulator biaya di halaman Harga. */
  batasKalkulator: {
    dapurMin: 1,
    dapurMax: 600,
    dapurAwal: 1,
    sisaMinKg: 10,
    sisaMaxKg: 90,
    sisaAwalKg: 30,
    hariMin: 1,
    hariMax: 26,
    hariAwal: 20,
  },
} as const;

// ---------------------------------------------------------------------------
// 2. FAKTOR DAMPAK LINGKUNGAN & EKONOMI
// ---------------------------------------------------------------------------

export const DAMPAK = {
  /** Jumlah hari layanan dapur dalam satu tahun operasional. */
  hariLayananPerTahun: 200,
  /** Proporsi total sisa yang dianggap berasal dari sisa piring (0,5 = 50%). */
  porsiSisaPiring: 0.5,
  /** Target penurunan dari sisa piring melalui perbaikan menu (0,2 = 20%). */
  persenPencegahanDariPiring: 0.2,
  /**
   * Proporsi sisa yang berhasil dicegah dari total sisa pangan
   * (50% sisa piring x 20% pencegahan = 10% dari total sisa).
   */
  rasioDicegahDariTotal: 0.1,
  /** Proporsi sisa yang dialihkan untuk diolah mitra lokal (90% dari total sisa). */
  rasioDiolahDariTotal: 0.9,
  /** Potensi bersih emisi yang dihindari per ton sisa pangan (ton CO2e / ton sisa). */
  faktorEmisiTonCO2ePerTon: 0.647,
  /** Estimasi nilai ekonomi pangan yang dicegah per kg (Rupiah/kg). */
  nilaiPanganPerKg: 25_000,

  /** Sasaran dampak tahunan pada tahun 2031 (berdasarkan 600 SPPG x 20 kg/hari). */
  sasaran2031: {
    tahun: 2031,
    sisaDiolahTon: 1_800,
    sisaDicegahTon: 200,
    nilaiPanganMiliar: 5,
    emisiDihindariTonCO2e: 1_294,
    jumlahMitraLokal: 24,
  },

  /** Batas dan nilai awal slider kalkulator dampak di halaman Dampak. */
  batasKalkulator: {
    dapurMin: 1,
    dapurMax: 600,
    dapurAwal: 25,
    sisaMinKg: 10,
    sisaMaxKg: 90,
    sisaAwalKg: 20,
  },
} as const;

// ---------------------------------------------------------------------------
// 3. ANGKA FAKTA NASIONAL (BERANDA)
// ---------------------------------------------------------------------------

export const FAKTA_BERANDA = {
  /** Jumlah SPPG yang tercatat beroperasi. */
  jumlahSppg: 27_485,
  /** Persentase sisa pangan yang berasal dari piring penerima manfaat. */
  persenSisaPiring: 75.3,
  /** Perkiraan volume sisa pangan MBG tahun 2025 (ton). */
  perkiraanSisaTon2025: 187_367,
  /** Tahun acuan perkiraan sisa pangan MBG. */
  tahunSisaMbg: 2025,
  /** Tanggal berlakunya larangan open dumping di seluruh TPA. */
  tanggalLaranganTpa: '1 Agustus 2026',
  /** Sumber data fakta untuk sitasi di bawah kartu. */
  sumber: 'Sumber: Kementerian Keuangan dalam Katadata; kajian Bappenas dalam Databoks; Kompas.com',
} as const;

// ---------------------------------------------------------------------------
// 4. OPERASIONAL KLASTER & AMBANG BATAS PERHITUNGAN
// ---------------------------------------------------------------------------

export const OPERASI = {
  /** Jumlah dapur SPPG dalam satu klaster operasi. */
  dapurPerKlaster: 25,
  /** Jumlah pengawas mutu untuk satu klaster. */
  pengawasPerKlaster: 1,
  /** Konfigurasi mitra utama dan mitra siaga per klaster. */
  mitraUtama: 1,
  mitraSiaga: 1,
  /** Jumlah dapur yang dikunjungi pengawas setiap hari kerja. */
  kunjunganHarian: 10,
  /** Ambang batas selisih berat jemput dan terima sebelum pemeriksaan pengawas (%). */
  batasSelisihTimbangPersen: 5,
  /** Target waktu penimbangan per komponen di aplikasi petugas (detik). */
  targetDetikPerKomponen: 30,
  /** Jumlah minimum kontrak dapur untuk membuka klaster baru. */
  minimumKontrakKlasterBaru: 15,
} as const;

export const RUMUS_SISA = {
  /** Contoh jumlah porsi yang disajikan pada simulasi. */
  contohPorsi: 200,
  /** Contoh berat standar per porsi (gram). */
  contohBeratStandarGram: 60,
  /** Contoh berat sisa terukur (kg). */
  contohBeratSisaKg: 4.9,
  /** Garis dasar rata-rata tingkat sisa (%). */
  garisDasarPersen: 30,
  /** Simpangan baku tingkat sisa (%). */
  simpanganBakuPersen: 4,
  /** Faktor pengali simpangan baku untuk batas penandaan. */
  pengaliSimpangan: 2,
  /** Batas penandaan otomatis (30% + 2 x 4% = 38%). */
  batasPenandaanPersen: 38,
  /** Skala maksimum grafik batang mendatar pada halaman Produk (%). */
  skalaMaksPersen: 50,
  /** Jumlah siklus menu berturut-turut sebelum komponen ditandai. */
  jumlahSiklusPenandaan: 2,
} as const;

// ---------------------------------------------------------------------------
// 5. DATA CONTOH DASBOR & SIMULASI DEMO
// ---------------------------------------------------------------------------

export const DATA_CONTOH = {
  jumlahSekolah: 12,
  mingguKe: 3,
  sekolahDitandai: 9,
  tingkatSisaAwalPersen: 18,
  tingkatSisaSetelahSetujuPersen: 14,
  selisihAwalPoin: -4,
  selisihSetelahSetujuPoin: -8,
  beratKeMitraKg: 92,
  beratKeTpaKg: 0,
  antreanLuringAwal: 3,
  komponen: {
    sayurBeningAwalPersen: 41,
    sayurBeningSetelahSetujuPersen: 19,
    ikanPindangPersen: 27,
    buahPotongPersen: 15,
    nasiPersen: 12,
  },
  serahTerimaContoh: {
    dapur: 'Dapur Contoh A',
    diserahkanKg: 18.4,
    diterimaKg: 18.1,
    selisihPersen: 1.6,
  },
  laporanBulanan: {
    hariLayanan: 20,
    totalTimbanganKg: 360.0,
    diterimaMitraKg: 354.2,
    selisihPersen: 1.6,
    maggotKg: 290.4,
    maggotPersen: 80.7,
    komposKg: 66.0,
    komposPersen: 18.3,
    tpaKg: 0.0,
    tpaPersen: 0.0,
  },
  daftarDapur: [
    { nama: 'Dapur Contoh A', totalKg: 360, selisihPersen: 1.6, status: 'sesuai' as const },
    { nama: 'Dapur Contoh B', totalKg: 420, selisihPersen: 8.6, status: 'cek' as const },
    { nama: 'Dapur Contoh C', totalKg: 340, selisihPersen: 0.9, status: 'sesuai' as const },
  ],
  /** Jumlah porsi standar per sekolah untuk perhitungan tingkat sisa di demo. */
  porsiPerSekolah: {
    'SDN Contoh 1': 200,
    'SDN Contoh 2': 180,
    'SDN Contoh 3': 150,
    'SMPN Contoh 1': 240,
  } as Record<string, number>,
  /** Berat standar per porsi (gram) untuk setiap komponen menu di demo. */
  beratStandarGram: {
    Nasi: 150,
    'Ikan pindang': 50,
    'Sayur bening': 60,
    'Buah potong': 75,
  } as Record<string, number>,
} as const;

// ---------------------------------------------------------------------------
// 6. BUKTI STUDI LAIN & RENCANA LIMA TAHUN
// ---------------------------------------------------------------------------

export const BUKTI_STUDI = [
  {
    angka: '-17%',
    keterangan: 'sisa piring di kantin Swedia yang memakai pelacak. Sundin dkk. (2024)',
  },
  {
    angka: '61%',
    keterangan:
      'dari 735 unit katering yang diteliti berhasil menurunkan sisa. Eriksson dkk. (2019)',
  },
  {
    angka: '-6,1 poin',
    keterangan: 'porsi tak dimakan di 37 sekolah Warsawa. Jaworski dkk. (2026)',
  },
] as const;

export const RENCANA_LIMA_TAHUN = [
  {
    tahun: 2027,
    sppg: 50,
    klaster: 2,
    wilayah: 'Tangsel dan perbatasan Kab. Tangerang',
    barColor: 'bg-accent',
  },
  {
    tahun: 2028,
    sppg: 125,
    klaster: 5,
    wilayah: 'Tangerang Raya',
    barColor: 'bg-accent',
  },
  {
    tahun: 2029,
    sppg: 250,
    klaster: 10,
    wilayah: 'Masuk Jakarta',
    barColor: 'bg-primary-bright',
  },
  {
    tahun: 2030,
    sppg: 400,
    klaster: 16,
    wilayah: 'Perluasan Jakarta',
    barColor: 'bg-primary-bright',
  },
  {
    tahun: 2031,
    sppg: 600,
    klaster: 24,
    wilayah: 'Kabupaten Bogor',
    barColor: 'bg-primary',
  },
] as const;

// ---------------------------------------------------------------------------
// 7. FUNGSI PEMBANTU FORMAT ANGKA INDONESIA
// ---------------------------------------------------------------------------

/** Memformat bilangan bulat dengan pemisah ribuan titik (contoh: 27485 -> "27.485"). */
export function formatRibuan(n: number): string {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** Memformat nilai Rupiah tanpa spasi (contoh: 1500000 -> "Rp1.500.000"). */
export function formatRupiah(n: number): string {
  return `Rp${formatRibuan(n)}`;
}

/** Memformat angka desimal dengan pemisah ribuan titik dan koma desimal (contoh: 1800 -> "1.800", 6987.6 -> "6.987,6"). */
export function formatDesimal(n: number, digit = 1): string {
  const normalized = Math.abs(n) < 1e-9 ? 0 : n;
  const fixed = normalized.toFixed(digit);
  const [intPart, decPart] = fixed.split('.');
  const intFormatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  if (digit === 0 || !decPart || /^0+$/.test(decPart)) {
    return intFormatted;
  }
  const trimmedDec = decPart.replace(/0+$/, '');
  return `${intFormatted},${trimmedDec}`;
}

/**
 * Memformat nilai pangan dari satuan juta rupiah.
 * Nilai 1.000 juta ke atas otomatis ditulis dalam miliar (contoh: 1500 -> "Rp1,5 miliar").
 */
export function formatNilaiPanganDariJuta(nilaiJuta: number): string {
  const roundedJuta = Math.round(nilaiJuta);
  if (roundedJuta >= 1000) {
    return `Rp${formatDesimal(nilaiJuta / 1000, 1)} miliar`;
  }
  return `${formatRupiah(roundedJuta)} juta`;
}

/** Menghitung nilai tingkat sisa (%) dari berat sisa (kg), jumlah porsi, dan berat standar (g). */
export function hitungTingkatSisaPersen(
  beratSisaKg: number,
  jumlahPorsi: number,
  beratStandarGram: number
): number {
  const beratTersajiKg = (jumlahPorsi * beratStandarGram) / 1000;
  if (beratTersajiKg <= 0) return 0;
  return (beratSisaKg / beratTersajiKg) * 100;
}
