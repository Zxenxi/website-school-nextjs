// src/components/pendaftaran/FormSection.tsx
"use client"; // Formulir memerlukan interaktivitas, jadi kita tandai sebagai Client Component

export default function FormSection() {
  // Fungsi ini akan kita kembangkan nanti untuk mengirim data
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // Mencegah halaman refresh saat form disubmit
    alert("Fungsi pengiriman formulir akan diimplementasikan selanjutnya!");
  };

  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
            Formulir Pendaftaran Online
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Silakan isi data di bawah ini dengan lengkap dan benar.
          </p>
        </div>

        {/* Tag <form> dengan event handler onSubmit */}
        <form onSubmit={handleSubmit} className="mt-12 bg-white p-8 rounded-lg shadow-lg">
          {/* Bagian 1: Data Calon Siswa */}
          <fieldset className="mb-10">
            <legend className="text-xl font-semibold text-gray-800 border-b-2 border-blue-500 pb-2 mb-6 w-full">
              1. Data Calon Siswa
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nama Lengkap */}
              <div>
                <label htmlFor="namaLengkap" className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                <input type="text" id="namaLengkap" name="namaLengkap" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
              </div>
              {/* Nama Panggilan */}
              <div>
                <label htmlFor="namaPanggilan" className="block text-sm font-medium text-gray-700">Nama Panggilan</label>
                <input type="text" id="namaPanggilan" name="namaPanggilan" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
              </div>
              {/* Jenis Kelamin */}
              <div>
                <label htmlFor="jenisKelamin" className="block text-sm font-medium text-gray-700">Jenis Kelamin</label>
                <select id="jenisKelamin" name="jenisKelamin" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                  <option>Pilih Salah Satu</option>
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
              {/* Tanggal Lahir */}
              <div>
                <label htmlFor="tanggalLahir" className="block text-sm font-medium text-gray-700">Tanggal Lahir</label>
                <input type="date" id="tanggalLahir" name="tanggalLahir" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
              </div>
              {/* Jenjang Pendidikan */}
               <div>
                <label htmlFor="jenjang" className="block text-sm font-medium text-gray-700">Jenjang Pendidikan yang Dituju</label>
                <select id="jenjang" name="jenjang" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
                  <option>Pilih Jenjang</option>
                  <option value="TK">TK (Taman Kanak-kanak)</option>
                  <option value="SD">SD (Sekolah Dasar)</option>
                  <option value="SMP">SMP (Sekolah Menengah Pertama)</option>
                </select>
              </div>
            </div>
          </fieldset>

          {/* Bagian 2: Data Orang Tua / Wali */}
          <fieldset className="mb-10">
             <legend className="text-xl font-semibold text-gray-800 border-b-2 border-green-500 pb-2 mb-6 w-full">
              2. Data Orang Tua / Wali
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nama Ayah */}
              <div>
                <label htmlFor="namaAyah" className="block text-sm font-medium text-gray-700">Nama Ayah</label>
                <input type="text" id="namaAyah" name="namaAyah" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
              </div>
              {/* Nama Ibu */}
              <div>
                <label htmlFor="namaIbu" className="block text-sm font-medium text-gray-700">Nama Ibu</label>
                <input type="text" id="namaIbu" name="namaIbu" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
              </div>
              {/* Nomor Telepon */}
              <div>
                <label htmlFor="telepon" className="block text-sm font-medium text-gray-700">Nomor Telepon / WhatsApp Aktif</label>
                <input type="tel" id="telepon" name="telepon" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
              </div>
               {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Alamat Email</label>
                <input type="email" id="email" name="email" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
              </div>
            </div>
          </fieldset>
          
           {/* Tombol Submit */}
           <div className="text-right">
             <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105">
               Kirim Pendaftaran
             </button>
           </div>
        </form>
      </div>
    </section>
  );
}