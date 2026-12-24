import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="flex-1 bg-surface py-24 flex items-center">
      <div className="max-w-[1200px] w-full mx-auto px-6 flex flex-col items-center text-center gap-6">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-surface-card border border-outline text-primary font-label text-label-md tabular-nums">
          404
        </span>
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary max-w-2xl text-balance">
          Halaman tidak ditemukan
        </h1>
        <p className="font-body text-body-lg text-on-surface-muted max-w-xl text-pretty">
          Alamat yang Anda buka tidak tersedia atau telah dipindahkan.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-state-change shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
};
