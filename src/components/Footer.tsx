import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../types';
import { ScaleLogoIcon } from './Navbar';

export const SunburstMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    className={`pointer-events-none ${className}`}
    viewBox="0 0 200 200"
    fill="currentColor"
    aria-hidden="true"
  >
    <circle cx="100" cy="100" r="34" />
    <g>
      <ellipse cx="100" cy="24" rx="8" ry="22" />
      <ellipse cx="100" cy="176" rx="8" ry="22" />
      <ellipse cx="24" cy="100" rx="22" ry="8" />
      <ellipse cx="176" cy="100" rx="22" ry="8" />
      <ellipse cx="46" cy="46" rx="8" ry="22" transform="rotate(-45 46 46)" />
      <ellipse cx="154" cy="154" rx="8" ry="22" transform="rotate(-45 154 154)" />
      <ellipse cx="154" cy="46" rx="8" ry="22" transform="rotate(45 154 46)" />
      <ellipse cx="46" cy="154" rx="8" ry="22" transform="rotate(45 46 154)" />
    </g>
  </svg>
);

export const Footer: React.FC = () => {
  const { pathname } = useLocation();
  const isTentang = pathname === '/tentang';
  const showWave = !isTentang;
  const waveColorClass = pathname === '/dampak' ? 'text-surface-white' : 'text-surface';

  return (
    <footer
      className={`relative overflow-hidden bg-primary-hover text-on-primary-hover pt-20 pb-12 ${
        isTentang ? 'border-t border-primary-bright' : ''
      }`}
    >
      {/* Motif Gelombang Lembut di Puncak Footer */}
      {showWave && (
        <svg
          className={`absolute top-0 left-0 w-full h-10 ${waveColorClass}`}
          preserveAspectRatio="none"
          viewBox="0 0 1440 40"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0,0 L1440,0 L1440,16 C1120,44 720,-4 360,24 C180,38 60,28 0,16 Z" />
        </svg>
      )}

      {/* Motif Matahari Kelopak Radial di Sudut Kanan Atas Footer */}
      <SunburstMotif className="absolute -top-12 -right-12 w-64 h-64 text-accent opacity-20" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-3 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
            >
              <span className="w-10 h-10 rounded-full bg-primary-bright text-on-primary flex items-center justify-center">
                <ScaleLogoIcon className="w-5 h-5" />
              </span>
              <span className="font-headline text-headline-sm text-on-primary-hover">NolSisa</span>
            </Link>
            <p className="font-body text-body-md text-surface-card">
              Timbang sekali, laporan jadi.
            </p>
          </div>

          <nav
            aria-label="Tautan footer"
            className="md:col-span-7 flex flex-wrap gap-x-8 gap-y-3 md:justify-end"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `font-label text-label-lg transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm ${
                    isActive
                      ? 'text-accent underline underline-offset-4'
                      : 'text-on-primary-hover hover:text-accent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/demo"
              className={({ isActive }) =>
                `font-label text-label-lg transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm ${
                  isActive
                    ? 'text-accent underline underline-offset-4'
                    : 'text-on-primary-hover hover:text-accent'
                }`
              }
            >
              Coba Demo
            </NavLink>
            <NavLink
              to="/daftar"
              className={({ isActive }) =>
                `font-label text-label-lg transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm ${
                  isActive
                    ? 'text-accent underline underline-offset-4'
                    : 'text-on-primary-hover hover:text-accent'
                }`
              }
            >
              Daftar Uji Coba
            </NavLink>
          </nav>
        </div>

        <div className="pt-6 border-t border-primary-bright flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-label text-label-sm text-surface-card">
            Tim Yapping PoliTickers, IGNITE PEKMA XII PKN STAN 2026
          </p>
          <p className="font-label text-label-sm text-surface-card">
            Tahap rancangan, belum diuji di dapur.
          </p>
        </div>
      </div>
    </footer>
  );
};
