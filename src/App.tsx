import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { BerandaPage } from './pages/BerandaPage';
import { CaraKerjaPage } from './pages/CaraKerjaPage';
import { ProdukPage } from './pages/ProdukPage';
import { HargaPage } from './pages/HargaPage';
import { DampakPage } from './pages/DampakPage';
import { TentangPage } from './pages/TentangPage';
import { DaftarPage } from './pages/DaftarPage';
import { DemoPage } from './pages/DemoPage';
import { NotFoundPage } from './pages/NotFoundPage';

const PAGE_TITLES: Record<string, string> = {
  '/': 'NolSisa — Timbang Sekali, Laporan Jadi',
  '/cara-kerja': 'Cara Kerja - NolSisa',
  '/produk': 'Produk - NolSisa',
  '/harga': 'Harga - NolSisa',
  '/dampak': 'Dampak - NolSisa',
  '/tentang': 'Tentang - NolSisa',
  '/daftar': 'Daftar Uji Coba - NolSisa',
  '/demo': 'Coba Demo - NolSisa',
};

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] ?? '404 — Halaman Tidak Ditemukan - NolSisa';
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<BerandaPage />} />
          <Route path="/cara-kerja" element={<CaraKerjaPage />} />
          <Route path="/produk" element={<ProdukPage />} />
          <Route path="/harga" element={<HargaPage />} />
          <Route path="/dampak" element={<DampakPage />} />
          <Route path="/tentang" element={<TentangPage />} />
          <Route path="/daftar" element={<DaftarPage />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
