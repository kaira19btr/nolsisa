import React from 'react';
import { Link } from 'react-router-dom';
import { OPERASI, RENCANA_LIMA_TAHUN } from '../config/angka';

const TEAM_MEMBERS = [
  { initials: 'NV', name: 'Natalie Valencia br. Tarigan' },
  { initials: 'NH', name: 'Nawal Hanif Ramadhan' },
  { initials: 'SK', name: 'Safa Khoirunisa' },
];

const GATES = [
  {
    num: '1',
    title: 'Sebelum pilot, Maret 2027',
    pass: 'Harga dan tagihan di muka diterima, pos bayar dijawab tertulis.',
    fail: 'Paket diubah, pilot tidak dimulai.',
  },
  {
    num: '2',
    title: 'Akhir pilot, Desember 2027',
    pass: `Satu pengawas sanggup ${OPERASI.dapurPerKlaster} SPPG dan mitra untung.`,
    fail: 'Dana tahap berikutnya tidak diminta.',
  },
  {
    num: '3',
    title: 'Setiap klaster baru',
    pass: `Ada sedikitnya ${OPERASI.minimumKontrakKlasterBaru} kontrak dan mitra lolos audit.`,
    fail: 'Pembukaan ditunda.',
  },
];

export const TentangPage: React.FC = () => {
  const maxSppg = Math.max(...RENCANA_LIMA_TAHUN.map((p) => p.sppg));

  return (
    <div id="tentang" className="flex-1 flex flex-col">
      {/* 1. KEPALA HALAMAN */}
      <section className="bg-surface border-b border-outline min-h-[280px] flex items-center py-14">
        <div className="max-w-[1200px] w-full mx-auto px-6 flex flex-col gap-5">
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary max-w-4xl text-balance">
            Kami mulai dari satu pertanyaan: dapur wajib mencatat, dengan alat apa?
          </h1>
          <p className="font-body text-body-lg text-on-surface max-w-3xl text-pretty">
            NolSisa dirancang Tim Yapping PoliTickers untuk IGNITE PEKMA XII PKN STAN 2026. Saat ini
            masih tahap rancangan.
          </p>
        </div>
      </section>

      {/* 2. TIM */}
      <section className="py-24 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
            Tim
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.initials}
                className="bg-surface-card border border-outline rounded-lg p-6 shadow-sm flex items-center gap-4"
              >
                <span
                  className="w-14 h-14 rounded-full bg-primary text-on-primary font-headline text-headline-sm flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {member.initials}
                </span>
                <p className="font-headline text-headline-sm text-on-surface">{member.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RENCANA LIMA TAHUN */}
      <section className="py-24 bg-surface border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary">
              Rencana lima tahun
            </h2>
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-surface-white border border-outline text-on-surface font-label text-label-md">
              Rencana, posisi akhir tahun
            </span>
          </div>

          <div className="bg-surface-white border border-outline rounded-lg p-6 md:p-10 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-stretch">
              {RENCANA_LIMA_TAHUN.map((plan) => {
                const heightPx = Math.max(18, Math.round((plan.sppg / maxSppg) * 224));
                const widthPct = Math.max(8, Math.round((plan.sppg / maxSppg) * 100));
                return (
                  <div key={plan.tahun} className="flex flex-col gap-3">
                    <div className="h-56 hidden md:flex items-end">
                      <div
                        className={`w-full rounded-t-md border border-primary ${plan.barColor}`}
                        style={{ height: `${heightPx}px` }}
                      />
                    </div>
                    <div className="md:hidden h-4 w-full bg-surface-card rounded-full overflow-hidden border border-outline">
                      <div
                        className={`h-full ${plan.barColor}`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                    <div className="pt-3 md:border-t border-outline flex flex-col gap-1">
                      <p className="font-headline text-headline-sm text-primary tabular-nums">
                        {plan.tahun}
                      </p>
                      <p className="font-label text-label-lg text-on-surface tabular-nums">
                        {plan.sppg} SPPG
                      </p>
                      <p className="font-label text-label-md text-on-surface-muted tabular-nums">
                        {plan.klaster} klaster
                      </p>
                      <p className="font-body text-body-md text-on-surface">{plan.wilayah}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. EKSPANSI HANYA JALAN BILA BUKTI LOLOS */}
      <section className="py-24 bg-surface-white">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-primary text-balance">
            Ekspansi hanya jalan bila bukti lolos
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {GATES.map((gate) => (
              <article
                key={gate.num}
                className="bg-surface border border-outline rounded-lg p-6 shadow-sm flex flex-col gap-5 h-full"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-primary text-on-primary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                    {gate.num}
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">{gate.title}</h3>
                </div>
                <div className="flex flex-col gap-4 flex-1 justify-between">
                  <div className="bg-surface-white border border-outline rounded-md p-4">
                    <p className="font-label text-label-md text-primary">Lanjut bila</p>
                    <p className="font-body text-body-md text-on-surface mt-1">{gate.pass}</p>
                  </div>
                  <div className="bg-surface-card border border-outline rounded-md p-4">
                    <p className="font-label text-label-md text-status-warn">Bila gagal</p>
                    <p className="font-body text-body-md text-on-surface mt-1">{gate.fail}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AJAKAN */}
      <section className="py-24 bg-primary-hover text-on-primary-hover">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-on-primary-hover max-w-2xl text-balance">
            Kami mengajak BGN, pemerintah daerah, dan pendana membuka akses uji coba.
          </h2>
          <Link
            to="/daftar"
            className="inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 rounded-md bg-accent text-on-accent font-label text-label-lg hover:bg-surface-white transition-colors duration-state-change shadow-sm shrink-0"
          >
            Daftar Uji Coba
          </Link>
        </div>
      </section>
    </div>
  );
};
