// src/components/homepage/WelcomeSection.tsx

import Link from 'next/link';
import Image from 'next/image';

export default function WelcomeSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Kolom Kiri: Gambar */}
          <div className="w-full h-80 relative rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/images/welcome-photo.jpg" // Pastikan nama file gambar sesuai
              alt="Sambutan Sekolah Mutiara Ibu"
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-500 hover:scale-110"
            />
          </div>

          {/* Kolom Kanan: Teks Sambutan */}
          <div className="text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Sambutan Hangat dari Sekolah Mutiara Ibu
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Di Yayasan Kasih Ibu, kami percaya bahwa setiap anak adalah permata yang unik. 
              Melalui Sekolah Mutiara Ibu, kami berdedikasi untuk menyediakan lingkungan belajar yang aman, 
              menyenangkan, dan merangsang kreativitas untuk jenjang TK, SD, dan SMP. Mari bergabung 
              dengan keluarga kami dan lihat putra-putri Anda bertumbuh menjadi pribadi yang cerdas dan berkarakter.
            </p>
            <Link href="/tentang-kami" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition-transform transform hover:scale-105 inline-block">
              Selengkapnya
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}