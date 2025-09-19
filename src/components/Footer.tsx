// src/components/Footer.tsx

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Kolom 1: Info Sekolah */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Sekolah Mutiara Ibu</h3>
            <p className="text-gray-400">Di bawah naungan Yayasan Kasih Ibu.</p>
            <p className="text-gray-400 text-sm">
              Jl. Pendidikan No. 123,
              <br />
              Jakarta Selatan, Indonesia 12345
            </p>
          </div>

          {/* Kolom 2: Tautan Cepat */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase">Tautan Cepat</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/tentang-kami" className="text-gray-400 hover:text-white">Tentang Kami</Link></li>
              <li><Link href="/akademik" className="text-gray-400 hover:text-white">Akademik</Link></li>
              <li><Link href="/pendaftaran" className="text-gray-400 hover:text-white">Pendaftaran</Link></li>
              <li><Link href="/kontak" className="text-gray-400 hover:text-white">Kontak</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Program */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase">Program</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/akademik/tk" className="text-gray-400 hover:text-white">TK (Taman Kanak-kanak)</Link></li>
              <li><Link href="/akademik/sd" className="text-gray-400 hover:text-white">SD (Sekolah Dasar)</Link></li>
              <li><Link href="/akademik/smp" className="text-gray-400 hover:text-white">SMP (Sekolah Menengah Pertama)</Link></li>
            </ul>
          </div>

          {/* Kolom 4: Hubungi Kami & Media Sosial */}
          <div>
            <h4 className="font-semibold tracking-wider uppercase">Hubungi Kami</h4>
            <ul className="mt-4 space-y-2 text-gray-400">
              <li>Email: <a href="mailto:info@mutiaraibu.sch.id" className="hover:text-white">info@mutiaraibu.sch.id</a></li>
              <li>Telepon: <a href="tel:+62211234567" className="hover:text-white">(021) 123-4567</a></li>
            </ul>
            <div className="flex space-x-4 mt-6">
              {/* Nanti kita bisa ganti ini dengan ikon SVG */}
              <a href="#" className="text-gray-400 hover:text-white">[IG]</a>
              <a href="#" className="text-gray-400 hover:text-white">[FB]</a>
              <a href="#" className="text-gray-400 hover:text-white">[YT]</a>
            </div>
          </div>
        </div>
        
        {/* Bagian Copyright */}
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2025 Yayasan Kasih Ibu. Semua Hak Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}