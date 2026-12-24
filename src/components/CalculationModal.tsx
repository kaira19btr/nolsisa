import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  RUMUS_SISA,
  formatDesimal,
  hitungTingkatSisaPersen,
} from '../config/angka';

interface CalculationModalProps {
  open: boolean;
  onClose: () => void;
}

export const CalculationModal: React.FC<CalculationModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const beratTersajiKg = (RUMUS_SISA.contohPorsi * RUMUS_SISA.contohBeratStandarGram) / 1000;
  const tingkatSisaPersen = Math.round(
    hitungTingkatSisaPersen(
      RUMUS_SISA.contohBeratSisaKg,
      RUMUS_SISA.contohPorsi,
      RUMUS_SISA.contohBeratStandarGram
    )
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="calc-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-white border border-outline rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="bg-surface-card border-b border-outline px-6 py-4 flex items-center justify-between gap-4">
          <h2 id="calc-modal-title" className="font-headline text-headline-sm text-primary">
            Rincian perhitungan sisa
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup rincian perhitungan"
            className="w-10 h-10 rounded-md bg-surface-white border border-outline text-on-surface flex items-center justify-center hover:bg-surface cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div className="bg-surface border border-outline rounded-md p-4">
            <p className="font-label text-label-sm text-on-surface-muted">Rumus dasar</p>
            <p className="font-mono text-mono-md text-on-surface mt-1">
              Tingkat sisa = berat sisa : (jumlah porsi x berat standar)
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center border-b border-outline-subtle pb-2">
              <span className="font-body text-body-md text-on-surface-muted">Komponen</span>
              <span className="font-label text-label-lg text-on-surface">Sayur bening</span>
            </div>
            <div className="flex justify-between items-center border-b border-outline-subtle pb-2">
              <span className="font-body text-body-md text-on-surface-muted">Porsi x berat standar</span>
              <span className="font-label text-label-lg text-on-surface tabular-nums">
                {RUMUS_SISA.contohPorsi} x {RUMUS_SISA.contohBeratStandarGram} g ={' '}
                {formatDesimal(beratTersajiKg)} kg
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-outline-subtle pb-2">
              <span className="font-body text-body-md text-on-surface-muted">Berat sisa terukur</span>
              <span className="font-label text-label-lg text-on-surface tabular-nums">
                {formatDesimal(RUMUS_SISA.contohBeratSisaKg)} kg
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-outline-subtle pb-2">
              <span className="font-body text-body-md text-on-surface-muted">Tingkat sisa</span>
              <span className="font-headline text-headline-sm text-status-warn tabular-nums">
                {tingkatSisaPersen}%
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-body text-body-md text-on-surface-muted">
                Batas penandaan (dasar {RUMUS_SISA.garisDasarPersen}% +{' '}
                {RUMUS_SISA.pengaliSimpangan} x {RUMUS_SISA.simpanganBakuPersen}%)
              </span>
              <span className="font-label text-label-lg text-primary tabular-nums">
                {RUMUS_SISA.batasPenandaanPersen}%
              </span>
            </div>
          </div>

          <p className="font-body text-body-md text-on-surface-muted bg-surface-card border border-outline rounded-md p-4">
            Sayur bening melampaui batas {RUMUS_SISA.batasPenandaanPersen}% di 9 dari 12 sekolah
            selama {RUMUS_SISA.jumlahSiklusPenandaan} siklus menu berturut-turut, sehingga ditandai
            untuk tinjauan ahli gizi.
          </p>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-primary-hover cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
