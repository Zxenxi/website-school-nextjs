// src/components/tentang-kami/SejarahSection.tsx

import Image from 'next/image';

export default function SejarahSection() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Kolom Kiri: Teks Sejarah */}
          <div className="text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
              Sejarah Singkat Mutiara Ibu
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Berdiri sejak tahun 2010, Sekolah Mutiara Ibu lahir dari sebuah mimpi sederhana 
                Yayasan Kasih Ibu untuk menciptakan ruang belajar yang inspiratif bagi anak-anak Indonesia. 
                Kami memulai perjalanan dengan sebuah gedung kecil dan segelintir siswa TK yang penuh semangat.
              </p>
              <p>
                Dengan dedikasi para pendidik dan kepercayaan dari masyarakat, kami terus bertumbuh. 
                Pada tahun 2015, kami membuka jenjang Sekolah Dasar (SD) dan disusul dengan jenjang 
                Sekolah Menengah Pertama (SMP) pada tahun 2020. Setiap langkah adalah bukti komitmen kami 
                terhadap pendidikan yang berkualitas dan berkarakter.
              </p>
              <p>
                Kini, Sekolah Mutiara Ibu telah menjadi rumah bagi ratusan siswa dan terus berinovasi 
                untuk memberikan yang terbaik bagi masa depan mereka.
              </p>
            </div>
          </div>
          
          {/* Kolom Kanan: Gambar */}
          <div className="w-full h-96 relative rounded-lg overflow-hidden shadow-lg order-first lg:order-last">
            <Image
              src="/images/history-photo.jpg" // Pastikan nama file gambar sesuai
              alt="Gedung pertama Sekolah Mutiara Ibu"
              layout="fill"
              objectFit="cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
}