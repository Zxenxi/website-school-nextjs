// src/components/Navbar.tsx

"use client"; 

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  // State untuk dropdown di desktop
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [admissionsOpen, setAdmissionsOpen] = useState(false);

  // == BARU: State untuk mengontrol menu mobile ==
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Sisi Kiri: Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              Mutiara Ibu
            </Link>
          </div>

          {/* Tengah: Link Navigasi Desktop */}
          <div className="hidden md:block">
            {/* ... (kode navigasi desktop tidak berubah) ... */}
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/" className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Beranda</Link>
              <Link href="/tentang-kami" className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Tentang Kami</Link>
              <div className="relative" onMouseEnter={() => setAcademicsOpen(true)} onMouseLeave={() => setAcademicsOpen(false)}>
                <button className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium focus:outline-none">Akademik</button>
                {academicsOpen && (
                  <div className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1"><Link href="/akademik/tk" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">TK (Taman Kanak-kanak)</Link><Link href="/akademik/sd" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">SD (Sekolah Dasar)</Link><Link href="/akademik/smp" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">SMP (Sekolah Menengah Pertama)</Link></div>
                )}
              </div>
              <div className="relative" onMouseEnter={() => setAdmissionsOpen(true)} onMouseLeave={() => setAdmissionsOpen(false)}>
                <button className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium focus:outline-none">Pendaftaran</button>
                {admissionsOpen && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1"><Link href="/admissions/procedure" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Prosedur</Link><Link href="/admissions/register-tk" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Daftar TK</Link><Link href="/admissions/register-sd" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Daftar SD</Link><Link href="/admissions/register-smp" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Daftar SMP</Link></div>
                )}
              </div>
              <Link href="/contact" className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">Kontak</Link>
            </div>
          </div>

          {/* Sisi Kanan: Tombol CTA Desktop */}
          <div className="hidden md:block">
            <button className="bg-blue-600 text-white font-bold px-4 py-2 rounded-full text-sm hover:bg-blue-700 transition-colors">
              Daftar Sekarang
            </button>
          </div>

          {/* == BARU: Tombol Hamburger dengan onClick == */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} // Mengubah state saat diklik
              className="text-gray-600 hover:text-blue-600 p-2 rounded-md"
              aria-label="Buka menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* == BARU: Kontainer Menu Mobile == */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/" className="text-gray-600 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">Beranda</Link>
            <Link href="/tentang-kami" className="text-gray-600 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">Tentang Kami</Link>
            <Link href="/akademik" className="text-gray-600 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">Akademik</Link>
            <Link href="/pendaftaran" className="text-gray-600 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">Pendaftaran</Link>
            <Link href="/contact" className="text-gray-600 hover:text-blue-600 block px-3 py-2 rounded-md text-base font-medium">Kontak</Link>
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="px-5">
              <button className="w-full bg-blue-600 text-white font-bold px-4 py-2 rounded-full text-sm hover:bg-blue-700">
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}