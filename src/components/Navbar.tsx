"use client";

import { useState, useEffect, Fragment } from "react";
import Link from "next/link";
import { Menu, Transition } from "@headlessui/react";

// Ikon panah untuk dropdown
function ChevronDownIcon({ open }: { open?: boolean }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : "rotate-0"}`}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  );
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  // Dynamic styling based on scroll state
  const navClasses = isScrolled ? "bg-white/80 shadow-md backdrop-blur-lg" : "bg-transparent";
  const textColor = isScrolled ? "text-gray-600" : "text-white";
  const hoverColor = isScrolled ? "hover:text-blue-600" : "hover:text-gray-200";
  const logoColor = isScrolled ? "text-blue-600" : "text-white";
  const ctaButtonClasses = isScrolled ? "bg-blue-600 text-white hover:bg-blue-700 border-transparent" : "bg-transparent border-white text-white hover:bg-white hover:text-blue-600";

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${navClasses}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" onClick={handleMobileLinkClick} className={`text-2xl font-bold transition-colors duration-300 ${logoColor}`}>
              Mutiara Ibu
            </Link>
          </div>

          {/* === Desktop Menu === */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/" className={`${textColor} ${hoverColor} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300`}>Beranda</Link>
            <Link href="/tentang-kami" className={`${textColor} ${hoverColor} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300`}>Tentang Kami</Link>
            {/* Desktop Dropdown Akademik */}
            <Menu as="div" className="relative">
              {({ open }) => (
                <>
                  <Menu.Button className={`inline-flex items-center gap-x-1 ${textColor} ${hoverColor} px-3 py-2 rounded-md text-sm font-medium focus:outline-none transition-colors duration-300`}>
                    <span>Akademik</span>
                    <ChevronDownIcon open={open} />
                  </Menu.Button>
                  <Transition as={Fragment} enter="transition ease-out duration-100" enterFrom="transform opacity-0 scale-95" enterTo="transform opacity-100 scale-100" leave="transition ease-in duration-75" leaveFrom="transform opacity-100 scale-100" leaveTo="transform opacity-0 scale-95">
                    <Menu.Items className="absolute left-0 mt-2 w-56 origin-top-left bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="py-1">
                        <Menu.Item><Link href="/akademik/tk" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">TK (Taman Kanak-kanak)</Link></Menu.Item>
                        <Menu.Item><Link href="/akademik/sd" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">SD (Sekolah Dasar)</Link></Menu.Item>
                        <Menu.Item><Link href="/akademik/smp" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">SMP (Sekolah Menengah Pertama)</Link></Menu.Item>
                      </div>
                    </Menu.Items>
                  </Transition>
                </>
              )}
            </Menu>
            <Link href="/kontak" className={`${textColor} ${hoverColor} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300`}>Kontak</Link>
          </div>

          {/* CTA Desktop */}
          <div className="hidden md:flex items-center">
            <Link href="/pendaftaran" className={`font-bold px-4 py-2 rounded-full text-sm border-2 transition-all duration-300 ${ctaButtonClasses}`}>Daftar Sekarang</Link>
          </div>

          {/* === Hamburger Button === */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`${textColor} ${hoverColor} p-2 rounded-md transition-colors duration-300`} aria-label="Toggle menu">
              {isMobileMenuOpen ? (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>) : (<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>)}
            </button>
          </div>
        </div>
      </div>

      {/* === Mobile Menu (IMPROVED) === */}
      <Transition show={isMobileMenuOpen} as={Fragment} enter="transition ease-out duration-200" enterFrom="opacity-0 -translate-y-4" enterTo="opacity-100 translate-y-0" leave="transition ease-in duration-150" leaveFrom="opacity-100 translate-y-0" leaveTo="opacity-0 -translate-y-4">
        <div className="md:hidden bg-white/95 backdrop-blur-lg shadow-lg absolute w-full border-t border-gray-200">
          <div className="px-4 pt-3 pb-4 space-y-1">
            <Link href="/" onClick={handleMobileLinkClick} className="block text-gray-800 hover:text-blue-600 py-2 rounded-md font-medium">Beranda</Link>
            <Link href="/tentang-kami" onClick={handleMobileLinkClick} className="block text-gray-800 hover:text-blue-600 py-2 rounded-md font-medium">Tentang Kami</Link>
            
            {/* Mobile Dropdown Akademik */}
            <div>
              <button onClick={() => toggleDropdown('akademik')} className="w-full flex justify-between items-center text-gray-800 hover:text-blue-600 py-2 rounded-md font-medium">
                <span>Akademik</span>
                <ChevronDownIcon open={openDropdown === 'akademik'} />
              </button>
              {openDropdown === 'akademik' && (
                <div className="pl-4 pt-2 space-y-1">
                  <Link href="/akademik/tk" onClick={handleMobileLinkClick} className="block text-gray-600 hover:text-blue-600 py-2 rounded-md">TK (Taman Kanak-kanak)</Link>
                  <Link href="/akademik/sd" onClick={handleMobileLinkClick} className="block text-gray-600 hover:text-blue-600 py-2 rounded-md">SD (Sekolah Dasar)</Link>
                  <Link href="/akademik/smp" onClick={handleMobileLinkClick} className="block text-gray-600 hover:text-blue-600 py-2 rounded-md">SMP (Sekolah Menengah Pertama)</Link>
                </div>
              )}
            </div>
            
            <Link href="/kontak" onClick={handleMobileLinkClick} className="block text-gray-800 hover:text-blue-600 py-2 rounded-md font-medium">Kontak</Link>
          </div>
          <div className="px-4 pb-4">
            <Link href="/pendaftaran" onClick={handleMobileLinkClick} className="block w-full text-center bg-blue-600 text-white font-bold px-4 py-2 rounded-full text-sm hover:bg-blue-700">
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </Transition>
    </nav>
  );
}