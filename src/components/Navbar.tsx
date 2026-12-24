import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../types';

export const ScaleLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="M7 21h10" />
    <path d="M12 3v18" />
    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
  </svg>
);

export const Navbar: React.FC = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  // Tutup panel setiap kali rute berubah
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Tutup panel saat tombol Escape ditekan dan kunci scroll latar belakang
  useEffect(() => {
    if (!drawerOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface-white border-b border-outline">
        <div className="max-w-[1200px] mx-auto px-6 h-20 flex items-center justify-between gap-6">
          {/* Logo NolSisa -> membuka Beranda (/) */}
          <Link
            to="/"
            className="inline-flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          >
            <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
              <ScaleLogoIcon className="w-5 h-5" />
            </span>
            <span className="font-headline text-headline-sm text-on-surface tracking-tight whitespace-nowrap shrink-0">
              NolSisa
            </span>
          </Link>

          {/* Tautan Navigasi Desktop */}
          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `font-label text-label-lg whitespace-nowrap shrink-0 py-1 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm border-b-2 ${
                    isActive
                      ? 'text-primary border-primary'
                      : 'text-on-surface hover:text-primary border-transparent'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Tombol Aksi Desktop */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <NavLink
              to="/demo"
              className={({ isActive }) =>
                `inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-md border border-primary font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'bg-surface-card text-primary-hover'
                    : 'bg-surface-white text-primary hover:bg-surface-card'
                }`
              }
            >
              Coba Demo
            </NavLink>
            <NavLink
              to="/daftar"
              className={({ isActive }) =>
                `inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-md font-label text-label-lg transition-colors duration-state-change shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? 'bg-primary-hover text-on-primary-hover ring-2 ring-accent'
                    : 'bg-primary text-on-primary hover:bg-primary-hover'
                }`
              }
            >
              Daftar Uji Coba
            </NavLink>
          </div>

          {/* Tombol Menu Ponsel */}
          <button
            type="button"
            aria-label="Buka menu navigasi"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-md bg-surface-card border border-outline text-on-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <Menu className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Panel Navigasi Ponsel dari Kanan */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!drawerOpen}
      >
        {/* Area Gelap (Overlay) — klik untuk menutup */}
        <div
          className="fixed inset-0 bg-on-surface/50"
          onClick={closeDrawer}
          aria-hidden="true"
        />

        {/* Panel Samping Kanan */}
        <aside
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className={`fixed inset-y-0 right-0 w-80 max-w-[85vw] bg-surface-white border-l border-outline shadow-2xl flex flex-col justify-between transform transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col">
            <div className="h-20 px-6 border-b border-outline flex items-center justify-between gap-4">
              <Link
                to="/"
                onClick={closeDrawer}
                className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
              >
                <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center">
                  <ScaleLogoIcon className="w-5 h-5" />
                </span>
                <span className="font-headline text-headline-sm text-on-surface">NolSisa</span>
              </Link>
              <button
                type="button"
                aria-label="Tutup menu navigasi"
                onClick={closeDrawer}
                className="w-11 h-11 rounded-md bg-surface-card border border-outline text-on-surface inline-flex items-center justify-center hover:bg-surface cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navigasi seluler" className="p-4 flex flex-col gap-1">
              <NavLink
                to="/"
                end
                onClick={closeDrawer}
                className={({ isActive }) =>
                  `w-full px-4 py-3 rounded-md font-label text-label-lg transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-surface-card text-primary border border-outline'
                      : 'text-on-surface hover:bg-surface border border-transparent'
                  }`
                }
              >
                <span>Beranda</span>
              </NavLink>
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeDrawer}
                  className={({ isActive }) =>
                    `w-full px-4 py-3 rounded-md font-label text-label-lg transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-surface-card text-primary border border-outline'
                        : 'text-on-surface hover:bg-surface border border-transparent'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="p-5 border-t border-outline bg-surface flex flex-col gap-3">
            <Link
              to="/demo"
              onClick={closeDrawer}
              className="w-full inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-md bg-surface-white border border-primary text-primary font-label text-label-lg hover:bg-surface-card transition-colors"
            >
              Coba Demo
            </Link>
            <Link
              to="/daftar"
              onClick={closeDrawer}
              className="w-full inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors shadow-sm"
            >
              Daftar Uji Coba
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
};
