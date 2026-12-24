import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown } from 'lucide-react';
import { HARGA, formatRupiah } from '../config/angka';

const INCLUDED_ITEMS = [
  'Aplikasi timbang',
  'Timbangan dan tablet',
  'Dasbor ahli gizi',
  'Jemput harian oleh mitra',
  'Bukti serah terima',
  'Laporan bulanan',
];

const FAQ_ITEMS = [
  {
    q: 'Apakah bulan libur ditagih?',
    a: 'Tidak, hanya bulan layanan.',
  },
  {
    q: 'Bagaimana jika sinyal buruk?',
    a: 'Catatan disimpan di perangkat dan terkirim saat sinyal kembali.',
  },
  {
    q: 'Siapa yang memutuskan perubahan menu?',
    a: 'Ahli gizi SPPG. Sistem hanya memberi usulan dan alasannya.',
  },
  {
    q: 'Dapat dibayar dari anggaran SPPG?',
    a: 'Pos pembayarannya masih kami konfirmasi secara tertulis kepada BGN.',
  },
];

export const HargaPage: React.FC = () => {
  const [dapur, setDapur] = useState<number>(HARGA.batasKalkulator.dapurAwal);
  const [sisa, setSisa] = useState<number>(HARGA.batasKalkulator.sisaAwalKg);
  const [hari, setHari] = useState<number>(HARGA.batasKalkulator.hariAwal);
  const [diskon, setDiskon] = useState(false);
  const [openFaq, setOpenFaq] = useState<number[]>([0]);

  const langgananPerDapur = diskon
    ? Math.round(HARGA.langgananPerBulan * (1 - HARGA.diskonPilotPersen))
    : HARGA.langgananPerBulan;
  const langganan = dapur * langgananPerDapur;
  const lebihKg = Math.max(0, sisa - HARGA.kuotaHarianKg);
  const kuota = dapur * lebihKg * hari * HARGA.tarifKelebihanPerKg;
  const total = langganan + kuota;
  const pasang = dapur * HARGA.pemasanganSekaliBayar;

  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <div id="harga" className="flex-1 flex flex-col">
      {/* 1. KEPALA HALAMAN */}
      <section className="bg-surface border-b border-outline min-h-[280px] flex items-center py-14">
        <div className="max-w-[1200px] w-full mx-auto px-6 flex flex-col items-start gap-5">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-on-accent font-label text-label-md shadow-sm">
            Diskon {HARGA.labelDiskonPilot} untuk langganan pilot {HARGA.tahunPilot}
          </span>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary max-w-3xl text-balance">
            Tiga unsur harga, tanpa biaya tersembunyi
          </h1>
        </div>
      </section>

      {/* 2. BAGIAN HARGA (7 + 5 kolom) */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article className="lg:col-span-7 bg-primary text-on-primary rounded-lg p-8 md:p-10 shadow-sm flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-4">
              <span className="font-label text-label-lg text-on-primary">Langganan</span>
              <div className="flex flex-wrap items-baseline gap-3">
                <p className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary tabular-nums">
                  {HARGA.labelLangganan}
                </p>
                <span className="font-body text-body-lg text-on-primary">per bulan layanan</span>
              </div>
              <p className="font-body text-body-lg text-on-primary max-w-lg">
                Ditagih di muka. Setara {HARGA.persenAnggaranOperasional} anggaran operasional SPPG.
              </p>
            </div>
            <div>
              <Link
                to="/daftar"
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-md bg-accent text-on-accent font-label text-label-lg hover:bg-surface-white transition-colors duration-state-change shadow-sm"
              >
                Daftar Uji Coba
              </Link>
            </div>
          </article>

          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            <article className="bg-surface-white border border-outline rounded-lg p-7 shadow-sm flex flex-col gap-2 flex-1 justify-center">
              <span className="font-label text-label-md text-primary">Pemasangan</span>
              <p className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface tabular-nums">
                {HARGA.labelPemasangan}
              </p>
              <p className="font-body text-body-md text-on-surface">
                Sekali bayar. Setara harga perangkat, tanpa margin.
              </p>
            </article>

            <article className="bg-surface-white border border-outline rounded-lg p-7 shadow-sm flex flex-col gap-2 flex-1 justify-center">
              <span className="font-label text-label-md text-primary">Kelebihan kuota</span>
              <p className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface tabular-nums">
                {HARGA.labelTarifKelebihan}
              </p>
              <p className="font-body text-body-md text-on-surface">
                Untuk sisa di atas {HARGA.kuotaHarianKg} kg per hari. Diteruskan utuh ke mitra.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. HITUNG BIAYA DAPUR ANDA */}
      <section className="py-24 bg-surface border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
            Hitung biaya dapur Anda
          </h2>

          <div className="bg-surface-white border border-outline rounded-lg shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Masukan */}
            <div className="lg:col-span-7 p-6 md:p-10 flex flex-col gap-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <label htmlFor="calc-dapur" className="font-label text-label-lg text-on-surface">
                  Jumlah dapur
                </label>
                <div className="inline-flex items-center border border-outline rounded-md bg-surface">
                  <button
                    type="button"
                    aria-label="Kurangi jumlah dapur"
                    onClick={() =>
                      setDapur((prev) => Math.max(HARGA.batasKalkulator.dapurMin, prev - 1))
                    }
                    className="w-12 h-12 flex items-center justify-center font-headline text-headline-sm text-on-surface hover:bg-surface-card rounded-l-md cursor-pointer"
                  >
                    -
                  </button>
                  <input
                    id="calc-dapur"
                    type="text"
                    readOnly
                    value={dapur}
                    className="w-16 h-12 text-center border-0 bg-transparent font-headline text-headline-sm text-on-surface tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Tambah jumlah dapur"
                    onClick={() =>
                      setDapur((prev) => Math.min(HARGA.batasKalkulator.dapurMax, prev + 1))
                    }
                    className="w-12 h-12 flex items-center justify-center font-headline text-headline-sm text-on-surface hover:bg-surface-card rounded-r-md cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="calc-sisa" className="font-label text-label-lg text-on-surface">
                    Sisa per dapur per hari
                  </label>
                  <span className="font-headline text-headline-sm text-primary tabular-nums">
                    {sisa} kg
                  </span>
                </div>
                <input
                  id="calc-sisa"
                  type="range"
                  min={HARGA.batasKalkulator.sisaMinKg}
                  max={HARGA.batasKalkulator.sisaMaxKg}
                  value={sisa}
                  onChange={(e) => setSisa(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
                <div className="flex justify-between items-center font-label text-label-sm text-on-surface-muted tabular-nums">
                  <span>{HARGA.batasKalkulator.sisaMinKg} kg</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-card border border-outline text-on-surface">
                    kuota {HARGA.kuotaHarianKg} kg
                  </span>
                  <span>{HARGA.batasKalkulator.sisaMaxKg} kg</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <label htmlFor="calc-hari" className="font-label text-label-lg text-on-surface">
                  Hari layanan per bulan
                </label>
                <div className="inline-flex items-center border border-outline rounded-md bg-surface">
                  <button
                    type="button"
                    aria-label="Kurangi hari layanan"
                    onClick={() =>
                      setHari((prev) => Math.max(HARGA.batasKalkulator.hariMin, prev - 1))
                    }
                    className="w-12 h-12 flex items-center justify-center font-headline text-headline-sm text-on-surface hover:bg-surface-card rounded-l-md cursor-pointer"
                  >
                    -
                  </button>
                  <input
                    id="calc-hari"
                    type="text"
                    readOnly
                    value={hari}
                    className="w-16 h-12 text-center border-0 bg-transparent font-headline text-headline-sm text-on-surface tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Tambah hari layanan"
                    onClick={() =>
                      setHari((prev) => Math.min(HARGA.batasKalkulator.hariMax, prev + 1))
                    }
                    className="w-12 h-12 flex items-center justify-center font-headline text-headline-sm text-on-surface hover:bg-surface-card rounded-r-md cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2 border-t border-outline-subtle">
                <span className="font-label text-label-lg text-on-surface">
                  Pakai diskon pilot {HARGA.labelDiskonPilot}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={diskon}
                  aria-label={`Pakai diskon pilot ${HARGA.labelDiskonPilot}`}
                  onClick={() => setDiskon((prev) => !prev)}
                  className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-outline transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    diskon ? 'bg-primary border-primary' : 'bg-surface'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-6 w-6 rounded-full transform transition-transform duration-state-change mt-0.5 ${
                      diskon
                        ? 'translate-x-6 bg-surface-white'
                        : 'translate-x-0.5 bg-on-surface-muted'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Hasil */}
            <div className="lg:col-span-5 bg-surface-card border-t lg:border-t-0 lg:border-l border-outline p-6 md:p-10 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-body text-body-md text-on-surface">Langganan</span>
                  <span className="font-label text-label-lg text-on-surface tabular-nums">
                    {formatRupiah(langganan)}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-body text-body-md text-on-surface">Kelebihan kuota</span>
                    <span className="font-label text-label-lg text-on-surface tabular-nums">
                      {formatRupiah(kuota)}
                    </span>
                  </div>
                  <p className="font-label text-label-sm text-on-surface-muted tabular-nums">
                    {lebihKg} kg di atas kuota x {hari} hari x{' '}
                    {formatRupiah(HARGA.tarifKelebihanPerKg)}
                    {dapur > 1 ? ` x ${dapur} dapur` : ''}
                  </p>
                </div>

                <hr className="border-outline my-2" />

                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface-muted">
                    Total per bulan
                  </span>
                  <p className="font-headline text-headline-md-mobile md:text-headline-md text-on-surface tabular-nums">
                    {formatRupiah(total)}
                  </p>
                </div>

                <div className="pt-3 border-t border-outline-subtle flex items-baseline justify-between gap-4">
                  <span className="font-body text-body-md text-on-surface">
                    Pemasangan, sekali bayar
                  </span>
                  <span className="font-label text-label-lg text-on-surface tabular-nums">
                    {formatRupiah(pasang)}
                  </span>
                </div>
              </div>

              <p className="font-label text-label-sm text-on-surface-muted">
                Perkiraan, belum termasuk PPN.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. YANG ANDA DAPAT */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
            Yang Anda dapat
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
            {INCLUDED_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3.5 py-2 border-b border-outline-subtle"
              >
                <span className="w-8 h-8 rounded-full bg-surface-card border border-outline text-primary flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span className="font-body text-body-lg text-on-surface">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. PERTANYAAN UMUM */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
            Pertanyaan umum
          </h2>

          <div className="flex flex-col gap-4 max-w-3xl">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq.includes(idx);
              return (
                <div
                  key={item.q}
                  className="bg-surface-white border border-outline rounded-lg overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-headline text-headline-sm text-on-surface">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-primary shrink-0 transition-transform duration-state-change ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0">
                      <p className="font-body text-body-md text-on-surface-muted">{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
