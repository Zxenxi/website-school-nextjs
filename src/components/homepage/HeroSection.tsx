// src/components/homepage/HeroSection.tsx

import Link from 'next/link';

export default function HeroSection() {
  return (
    // Section utama, menempati seluruh tinggi layar (h-screen)
    // relative diperlukan untuk memposisikan overlay
    <section 
      className="relative h-screen flex items-center justify-center text-white"
      style={{ backgroundImage: 'url(/images/hero-background.jpg)' }}
    >
      {/* Background Image Cover */}
      <div className="bg-cover bg-center bg-no-repeat w-full h-full absolute top-0 left-0" 
        style={{ backgroundImage: 'url(/images/hero-background.jpg)' }}
      ></div>

      {/* Overlay Gelap untuk membuat teks lebih mudah dibaca */}
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50"></div>

      {/* Konten Teks dan Tombol */}
      {/* z-10 memastikan konten ini berada di atas overlay */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Selamat Datang di Sekolah Mutiara Ibu
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          Membentuk Hati, Pikiran, dan Semangat Generasi Penerus Bangsa.
        </p>
        
        {/* Container untuk tombol-tombol */}
        <div className="flex justify-center gap-4">
          <Link href="/pendaftaran" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition-transform transform hover:scale-105">
            Lihat Program
          </Link>
          <Link href="/kontak" className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold py-3 px-6 rounded-full transition-colors">
            Jadwalkan Kunjungan
          </Link>
        </div>
      </div>
    </section>
  );
}