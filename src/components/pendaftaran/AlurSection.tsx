// src/components/pendaftaran/AlurSection.tsx

const steps = [
  {
    step: 1,
    title: "Isi Formulir Online",
    description: "Langkah pertama adalah mengisi formulir pendaftaran online yang tersedia di bawah ini dengan data yang lengkap dan benar."
  },
  {
    step: 2,
    title: "Konfirmasi & Jadwal",
    description: "Tim kami akan menghubungi Anda untuk mengonfirmasi data dan menjadwalkan sesi observasi serta wawancara orang tua."
  },
  {
    step: 3,
    title: "Observasi & Wawancara",
    description: "Calon siswa akan mengikuti sesi observasi, sementara orang tua akan melakukan sesi wawancara dengan pihak sekolah."
  },
  {
    step: 4,
    title: "Pengumuman Penerimaan",
    description: "Hasil penerimaan akan kami umumkan melalui email atau telepon sesuai dengan jadwal yang telah ditentukan."
  },
  {
    step: 5,
    title: "Daftar Ulang",
    description: "Setelah dinyatakan diterima, orang tua diharapkan untuk menyelesaikan proses administrasi dan daftar ulang."
  }
];

export default function AlurSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
            Alur Pendaftaran Siswa Baru
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Ikuti 5 langkah mudah untuk bergabung dengan keluarga Sekolah Mutiara Ibu.
          </p>
        </div>

        <div className="relative">
          {/* Garis vertikal di tengah */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200" aria-hidden="true"></div>

          {/* Mapping steps */}
          {steps.map((item, index) => (
            <div key={item.step} className="relative mb-12 flex justify-center">
              
              {/* === PERUBAHAN DI SINI: Layout Kiri-Kanan === */}

              {/* Jika index genap (0, 2, 4...), konten di KIRI */}
              {index % 2 === 0 ? (
                <>
                  <div className="w-1/2 pr-8 text-right">
                    <h3 className="text-xl font-bold text-blue-600">{item.title}</h3>
                    <p className="mt-2 text-gray-600">{item.description}</p>
                  </div>
                  <div className="w-1/2"></div>
                </>
              ) : (
              /* Jika index ganjil (1, 3...), konten di KANAN */
                <>
                  <div className="w-1/2"></div>
                  <div className="w-1/2 pl-8 text-left">
                    <h3 className="text-xl font-bold text-blue-600">{item.title}</h3>
                    <p className="mt-2 text-gray-600">{item.description}</p>
                  </div>
                </>
              )}
              
              {/* Titik di tengah timeline */}
              <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 bg-white border-4 border-blue-600 rounded-full h-8 w-8 flex items-center justify-center font-bold text-blue-600">
                {item.step}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}