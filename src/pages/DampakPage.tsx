import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BUKTI_STUDI,
  DAMPAK,
  formatDesimal,
  formatNilaiPanganDariJuta,
  formatRibuan,
  formatRupiah,
} from '../config/angka';

const SDGS = [
  { code: 'SDG 2', label: 'gizi benar-benar dimakan' },
  { code: 'SDG 8', label: 'kerja bagi mitra lokal' },
  { code: 'SDG 12.3', label: 'sisa pangan berkurang' },
  { code: 'SDG 13', label: 'emisi TPA dihindari' },
];

export const DampakPage: React.FC = () => {
  const [dapur, setDapur] = useState<number>(DAMPAK.batasKalkulator.dapurAwal);
  const [sisa, setSisa] = useState<number>(DAMPAK.batasKalkulator.sisaAwalKg);
  const [showFormula, setShowFormula] = useState(true);

  const totalTon = (dapur * sisa * DAMPAK.hariLayananPerTahun) / 1000;
  const dicegahTon = totalTon * DAMPAK.rasioDicegahDariTotal;
  const diolahTon = totalTon * DAMPAK.rasioDiolahDariTotal;
  const emisiTon = totalTon * DAMPAK.faktorEmisiTonCO2ePerTon;
  const nilaiJuta = (dicegahTon * 1000 * DAMPAK.nilaiPanganPerKg) / 1_000_000;

  return (
    <div id="dampak" className="flex-1 flex flex-col">
      {/* 1. KEPALA HALAMAN */}
      <section className="bg-surface border-b border-outline min-h-[280px] flex items-center py-14">
        <div className="max-w-[1200px] w-full mx-auto px-6 flex flex-col items-start gap-5">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-surface-white border border-primary text-primary font-label text-label-md">
            Sasaran, bukan capaian
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary max-w-3xl text-balance">
            Dampak yang kami tuju pada {DAMPAK.sasaran2031.tahun}
          </h1>
        </div>
      </section>

      {/* 2. EMPAT ANGKA */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <article className="lg:col-span-6 bg-surface-card border border-outline rounded-lg p-8 md:p-10 shadow-sm flex flex-col justify-center gap-4">
            <p className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary tabular-nums">
              {formatRibuan(DAMPAK.sasaran2031.sisaDiolahTon)} ton
            </p>
            <p className="font-headline text-headline-sm text-on-surface text-balance">
              sisa diolah mitra menjadi pakan dan pupuk, bukan ke TPA
            </p>
          </article>

          <div className="lg:col-span-6 divide-y divide-outline border-y border-outline flex flex-col justify-between">
            <div className="py-6 flex flex-col gap-1.5">
              <p className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface tabular-nums">
                {formatRibuan(DAMPAK.sasaran2031.sisaDicegahTon)} ton
              </p>
              <p className="font-body text-body-lg text-on-surface-muted">
                sisa dicegah, senilai Rp{DAMPAK.sasaran2031.nilaiPanganMiliar} miliar pangan per
                tahun
              </p>
            </div>
            <div className="py-6 flex flex-col gap-1.5">
              <p className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface tabular-nums">
                ±{formatRibuan(DAMPAK.sasaran2031.emisiDihindariTonCO2e)} ton CO2e
              </p>
              <p className="font-body text-body-lg text-on-surface-muted">
                dihindari, potensi bersih setelah emisi proses dan kendaraan
              </p>
            </div>
            <div className="py-6 flex flex-col gap-1.5">
              <p className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface tabular-nums">
                {DAMPAK.sasaran2031.jumlahMitraLokal}
              </p>
              <p className="font-body text-body-lg text-on-surface-muted">
                mitra lokal memperoleh usaha
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HITUNG DAMPAK DAPUR ANDA */}
      <section className="py-24 bg-surface border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
            Hitung dampak dapur Anda
          </h2>

          <div className="bg-surface-white border border-outline rounded-lg shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Masukan */}
            <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-center gap-8">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="dampak-dapur" className="font-label text-label-lg text-on-surface">
                    Jumlah dapur aktif
                  </label>
                  <span className="font-headline text-headline-sm text-primary tabular-nums">
                    {dapur} dapur
                  </span>
                </div>
                <input
                  id="dampak-dapur"
                  type="range"
                  min={DAMPAK.batasKalkulator.dapurMin}
                  max={DAMPAK.batasKalkulator.dapurMax}
                  value={dapur}
                  onChange={(e) => setDapur(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between font-label text-label-sm text-on-surface-muted tabular-nums">
                  <span>{DAMPAK.batasKalkulator.dapurMin}</span>
                  <span>{DAMPAK.batasKalkulator.dapurMax}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="dampak-sisa" className="font-label text-label-lg text-on-surface">
                    Sisa per dapur
                  </label>
                  <span className="font-headline text-headline-sm text-primary tabular-nums">
                    {sisa} kg/hari
                  </span>
                </div>
                <input
                  id="dampak-sisa"
                  type="range"
                  min={DAMPAK.batasKalkulator.sisaMinKg}
                  max={DAMPAK.batasKalkulator.sisaMaxKg}
                  value={sisa}
                  onChange={(e) => setSisa(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between font-label text-label-sm text-on-surface-muted tabular-nums">
                  <span>{DAMPAK.batasKalkulator.sisaMinKg} kg/hari</span>
                  <span>{DAMPAK.batasKalkulator.sisaMaxKg} kg/hari</span>
                </div>
              </div>
            </div>

            {/* Hasil per tahun */}
            <div className="lg:col-span-6 bg-surface-card border-t lg:border-t-0 lg:border-l border-outline p-6 md:p-10 flex flex-col gap-6">
              <p className="font-label text-label-md text-on-surface-muted">Hasil per tahun</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-surface-white border border-outline rounded-md p-4">
                  <p className="font-label text-label-sm text-on-surface-muted">Sisa dicegah</p>
                  <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                    {formatDesimal(dicegahTon)} ton
                  </p>
                </div>
                <div className="bg-surface-white border border-outline rounded-md p-4">
                  <p className="font-label text-label-sm text-on-surface-muted">Sisa diolah</p>
                  <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                    {formatDesimal(diolahTon)} ton
                  </p>
                </div>
                <div className="bg-surface-white border border-outline rounded-md p-4">
                  <p className="font-label text-label-sm text-on-surface-muted">Emisi dihindari</p>
                  <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                    ±{formatDesimal(emisiTon)} ton CO2e
                  </p>
                </div>
                <div className="bg-surface-white border border-outline rounded-md p-4">
                  <p className="font-label text-label-sm text-on-surface-muted">Nilai pangan</p>
                  <p className="font-headline text-headline-sm text-on-surface tabular-nums mt-1">
                    {formatNilaiPanganDariJuta(nilaiJuta)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  aria-expanded={showFormula}
                  onClick={() => setShowFormula((prev) => !prev)}
                  className="self-start inline-flex items-center gap-2 font-label text-label-md text-primary-hover underline underline-offset-4 hover:text-on-surface cursor-pointer"
                >
                  {showFormula ? 'Sembunyikan rumus' : 'Lihat rumus'}
                </button>
                {showFormula && (
                  <div className="bg-surface-white border border-outline rounded-md p-4">
                    <p className="font-body text-body-md text-on-surface">
                      {DAMPAK.hariLayananPerTahun} hari layanan per tahun. Pencegahan{' '}
                      {Math.round(DAMPAK.persenPencegahanDariPiring * 100)}% dari sisa piring, dan
                      sisa piring dianggap separuh ({Math.round(DAMPAK.porsiSisaPiring * 100)}%) dari
                      total. Nilai pangan {formatRupiah(DAMPAK.nilaiPanganPerKg)} per kg.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BUKTI AWAL DARI STUDI LAIN */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
            Bukti awal dari studi lain
          </h2>

          <div className="divide-y divide-outline border-y border-outline">
            {BUKTI_STUDI.map((study) => (
              <div
                key={study.angka}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-3">
                  <p className="font-headline text-headline-md-mobile md:text-headline-md text-primary tabular-nums">
                    {study.angka}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <p className="font-body text-body-lg text-on-surface">{study.keterangan}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-surface-card border border-accent rounded-lg p-6">
            <p className="font-body text-body-lg text-on-surface">
              Ini hasil studi lain. NolSisa sendiri belum diuji di dapur.
            </p>
          </div>
        </div>
      </section>

      {/* 5. TUJUAN PEMBANGUNAN BERKELANJUTAN */}
      <section className="py-24 bg-surface border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
            Tujuan pembangunan berkelanjutan
          </h2>

          <ul className="divide-y divide-outline border-y border-outline max-w-3xl">
            {SDGS.map((sdg) => (
              <li
                key={sdg.code}
                className="py-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6"
              >
                <span className="font-headline text-headline-sm text-primary min-w-[110px] tabular-nums">
                  {sdg.code}
                </span>
                <span className="font-body text-body-lg text-on-surface">{sdg.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. CATATAN KECIL & TOMBOL UTAMA */}
      <section className="py-24 bg-surface-white">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center text-center gap-6">
          <p className="font-body text-body-md text-on-surface-muted">
            Angka emisi adalah potensi dan belum terverifikasi.
          </p>
          <Link
            to="/daftar"
            className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change shadow-sm"
          >
            Daftar Uji Coba
          </Link>
        </div>
      </section>
    </div>
  );
};
