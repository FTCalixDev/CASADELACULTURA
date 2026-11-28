/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ThemeProvider } from './providers/ThemeProvider.tsx';
import { SmoothScrollProvider } from './providers/SmoothScrollProvider.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ActividadesPage } from './pages/ActividadesPage.tsx';
import { HistoriaPage } from './pages/HistoriaPage.tsx';
import { UbicacionPage } from './pages/UbicacionPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" enableSystem={false}>
      <BrowserRouter>
        <SmoothScrollProvider>
          <ScrollToTopOnNavigate />
          <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#121211] dark:bg-[#0B0B0D] dark:text-[#F4F4F0] transition-colors duration-300">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/actividades" element={<ActividadesPage />} />
                <Route path="/talleres" element={<Navigate to="/actividades" replace />} />
                <Route path="/historia" element={<HistoriaPage />} />
                <Route path="/galeria" element={<Navigate to="/historia" replace />} />
                <Route path="/ubicacion" element={<UbicacionPage />} />
                <Route path="/contacto" element={<Navigate to="/ubicacion" replace />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
