import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  FileText,
  ListFilter,
  Recycle,
  Scale,
  SignalLow,
  Truck,
  Utensils,
} from 'lucide-react';
import { OPERASI } from '../config/angka';

const STEPS = [
  {
    number: '01',
    title: 'Ompreng kembali',
    desc: 'Siswa selesai makan, ompreng pulang ke dapur.',
    icon: Utensils,
    highlight: false,
  },
  {
    number: '02',
    title: 'Timbang',
    desc: 'Petugas mencatat per sekolah dan komponen.',
    icon: Scale,
    highlight: false,
  },
  {
    number: '03',
    title: 'Pilah',
    desc: 'Organik, anorganik, dan tak layak olah.',
    icon: ListFilter,
    highlight: false,
  },
  {
    number: '04',
    title: 'Jemput',
    desc: 'Mitra menimbang ulang dan menjemput.',
    icon: Truck,
    highlight: false,
  },
  {
    number: '05',
    title: 'Olah',
    desc: 'Menjadi maggot, kasgot, atau kompos.',
    icon: Recycle,
    highlight: false,
  },
  {
    number: '06',
    title: 'Laporan jadi',
    desc: 'Rekap tersusun, menu diperbaiki.',
    icon: FileText,
    highlight: true,
  },
];

const ROLE_ROWS = [
  {
    step: 'Ukur',
    actor: 'Petugas SPPG',
    when: 'Harian',
    result: 'Berat per sekolah dan komponen',
  },
  {
    step: 'Cegah',
    actor: 'Ahli gizi SPPG',
    when: 'Mingguan',
    result: 'Keputusan menu dan porsi',
  },
  {
    step: 'Olah',
    actor: 'Mitra lokal',
    when: 'Harian',
    result: 'Maggot, kasgot, atau kompos',
  },
  {
    step: 'Lapor',
    actor: 'Sistem NolSisa',
    when: 'Bulanan',
    result: 'Rekap berat dan tujuan akhir',
  },
];

const TROUBLESHOOTS = [
  {
    title: 'Tidak ada sinyal',
    answer: 'Aplikasi tetap mencatat luring. Formulir kertas menjadi cadangan.',
    icon: SignalLow,
  },
  {
    title: 'Berat tidak cocok',
    answer: `Selisih di atas ${OPERASI.batasSelisihTimbangPersen}% diperiksa pengawas sebelum imbalan dibayar.`,
    icon: Scale,
  },
  {
    title: 'Maggot tidak terserap',
    answer: 'Sisa dialihkan ke kompos atau pengolah berizin lain.',
    icon: Recycle,
  },
];

export const CaraKerjaPage: React.FC = () => {
  return (
    <div id="cara-kerja" className="flex-1 flex flex-col">
      {/* 1. KEPALA HALAMAN */}
      <section className="bg-surface border-b border-outline min-h-[280px] flex items-center py-14">
        <div className="max-w-[1200px] w-full mx-auto px-6 flex flex-col gap-4">
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary max-w-3xl text-balance">
            Dari ompreng kembali sampai laporan
          </h1>
          <p className="font-body text-body-lg text-on-surface max-w-2xl text-pretty">
            Petugas hanya menimbang. Pencocokan berat dan penyusunan laporan dikerjakan sistem.
          </p>
        </div>
      </section>

      {/* 2. ALUR KERJA 6 LANGKAH HORIZONTAL */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 items-stretch relative">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isLast = idx === STEPS.length - 1;
              return (
                <div
                  key={step.number}
                  className={`relative rounded-lg p-5 flex flex-col items-start gap-3 h-full ${
                    step.highlight
                      ? 'bg-accent border border-primary shadow-sm'
                      : 'bg-surface border border-outline'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${
                        step.highlight
                          ? 'bg-surface-white text-on-accent'
                          : 'bg-surface-card border border-outline text-primary'
                      }`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <span
                      className={`font-label text-label-md tabular-nums ${
                        step.highlight ? 'text-on-accent' : 'text-primary'
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>
                  <h2
                    className={`font-headline text-headline-sm ${
                      step.highlight ? 'text-on-accent' : 'text-on-surface'
                    }`}
                  >
                    {step.title}
                  </h2>
                  <p
                    className={`font-body text-body-md ${
                      step.highlight ? 'text-on-accent' : 'text-on-surface-muted'
                    }`}
                  >
                    {step.desc}
                  </p>
                  {!isLast && (
                    <span
                      className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-surface-white border border-primary text-primary items-center justify-center shadow-sm"
                      aria-hidden="true"
                    >
                      <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="relative flex flex-col items-center pt-2">
            <svg
              className="w-full h-16 text-primary"
              viewBox="0 0 1152 64"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M1056,4 C1056,52 96,52 96,8"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="8 8"
              />
              <path
                d="M88,16 L96,4 L104,16"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="-mt-7 bg-surface-card border border-outline rounded-full px-6 py-2 shadow-sm">
              <p className="font-label text-label-lg text-on-surface text-center">
                Hasil timbang hari ini memperbaiki menu berikutnya
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIAPA MENGERJAKAN APA */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-8">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
            Siapa mengerjakan apa
          </h2>

          <div className="bg-surface-white border border-outline rounded-lg overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-card border-b border-outline">
                  <th scope="col" className="px-6 py-4 font-label text-label-lg text-on-surface">
                    Langkah
                  </th>
                  <th scope="col" className="px-6 py-4 font-label text-label-lg text-on-surface">
                    Pelaku
                  </th>
                  <th scope="col" className="px-6 py-4 font-label text-label-lg text-on-surface">
                    Kapan
                  </th>
                  <th scope="col" className="px-6 py-4 font-label text-label-lg text-on-surface">
                    Hasil
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-subtle">
                {ROLE_ROWS.map((row) => (
                  <tr key={row.step}>
                    <td className="px-6 py-4 font-label text-label-lg text-primary">{row.step}</td>
                    <td className="px-6 py-4 font-body text-body-md text-on-surface">{row.actor}</td>
                    <td className="px-6 py-4 font-body text-body-md text-on-surface-muted">
                      {row.when}
                    </td>
                    <td className="px-6 py-4 font-body text-body-md text-on-surface">
                      {row.result}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. SATU KLASTER OPERASI */}
      <section className="py-24 bg-primary-hover text-on-primary-hover">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-on-primary-hover">
            Satu klaster operasi
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-primary-bright py-10">
            <div className="flex flex-col gap-2">
              <p className="font-headline text-headline-md-mobile md:text-headline-md text-accent tabular-nums">
                {OPERASI.dapurPerKlaster} dapur SPPG
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-headline text-headline-md-mobile md:text-headline-md text-accent tabular-nums">
                {OPERASI.pengawasPerKlaster} pengawas mutu
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-headline text-headline-md-mobile md:text-headline-md text-accent tabular-nums">
                {OPERASI.mitraUtama}+{OPERASI.mitraSiaga} mitra utama dan siaga
              </p>
            </div>
          </div>

          <p className="font-body text-body-lg text-on-primary-hover max-w-3xl">
            Pengawas mengunjungi {OPERASI.kunjunganHarian} dapur per hari; sisanya dipantau lewat
            daftar pengecualian.
          </p>
        </div>
      </section>

      {/* 5. KALAU ADA KENDALA */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
            Kalau ada kendala
          </h2>

          <div className="divide-y divide-outline border-y border-outline">
            {TROUBLESHOOTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-4 flex items-center gap-3">
                    <Icon className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    <p className="font-headline text-headline-sm text-on-surface">{item.title}</p>
                  </div>
                  <div className="hidden md:flex md:col-span-1 justify-center text-primary" aria-hidden="true">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-body text-body-lg text-on-surface">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. AJAKAN */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="bg-surface-card border border-outline rounded-lg p-10 md:p-14 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
                Lihat sendiri alurnya
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/demo"
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change shadow-sm"
              >
                Coba Demo
              </Link>
              <Link
                to="/harga"
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-md bg-surface-white border border-primary text-primary font-label text-label-lg hover:bg-surface-card transition-colors duration-state-change"
              >
                Lihat Harga
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
