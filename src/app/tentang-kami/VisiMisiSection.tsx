// src/components/tentang-kami/VisiMisiSection.tsx

export default function VisiMisiSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Kolom Visi */}
          <div className="p-8 border border-gray-200 rounded-lg">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">
              Visi Kami
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              "Menjadi institusi pendidikan terdepan yang menghasilkan generasi cerdas, 
              kreatif, berakhlak mulia, dan siap menghadapi tantangan global."
            </p>
          </div>

          {/* Kolom Misi */}
          <div className="p-8 border border-gray-200 rounded-lg">
            <h2 className="text-3xl font-bold text-green-600 mb-4">
              Misi Kami
            </h2>
            <ul className="space-y-3 text-lg text-gray-700 list-disc list-inside">
              <li>
                Menyelenggarakan pendidikan berkualitas yang mengintegrasikan 
                kurikulum nasional dengan wawasan internasional.
              </li>
              <li>
                Mengembangkan potensi setiap siswa secara holistik, mencakup 
                aspek akademis, non-akademis, dan karakter.
              </li>
              <li>
                Menciptakan lingkungan belajar yang aman, nyaman, dan inovatif 
                dengan dukungan teknologi.
              </li>
              <li>
                Menjalin kemitraan yang kuat dengan orang tua dan masyarakat 
                untuk mendukung perkembangan siswa.
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}