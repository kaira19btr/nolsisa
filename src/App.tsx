import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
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
    document.title = PAGE_TITLES[pathname] ?? 'NolSisa — Timbang Sekali, Laporan Jadi';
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
