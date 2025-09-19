// src/components/homepage/ProgramsSection.tsx

import Link from 'next/link';

// Data untuk setiap kartu program. Ini membuat kode lebih rapi.
const programs = [
  {
    level: "TK Mutiara Ibu",
    description: "Pendidikan usia dini yang berfokus pada pengembangan kreativitas, motorik, dan karakter melalui metode bermain sambil belajar.",
    link: "/akademik/tk",
    icon: "🎨" // Placeholder icon, bisa diganti dengan SVG atau gambar
  },
  {
    level: "SD Mutiara Ibu",
    description: "Kurikulum komprehensif yang membangun fondasi akademis yang kuat dan menumbuhkan rasa ingin tahu serta kemampuan berpikir kritis.",
    link: "/akademik/sd",
    icon: "📚" // Placeholder icon
  },
  {
    level: "SMP Mutiara Ibu",
    description: "Mempersiapkan siswa untuk jenjang pendidikan selanjutnya dengan pendalaman materi, pengembangan bakat, dan pembentukan kepemimpinan.",
    link: "/akademik/smp",
    icon: "🌍" // Placeholder icon
  }
];

export default function ProgramsSection() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Judul Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
            Jenjang Pendidikan Kami
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Menyediakan pendidikan berkualitas di setiap tahap perkembangan anak.
          </p>
        </div>

        {/* Grid untuk Kartu Program */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div 
              key={program.level} 
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className="text-5xl mb-4">{program.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{program.level}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{program.description}</p>
              <Link href={program.link} className="text-blue-600 hover:text-blue-800 font-semibold transition-colors">
                Selengkapnya →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}