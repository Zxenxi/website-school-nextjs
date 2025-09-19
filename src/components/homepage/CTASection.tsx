// src/components/homepage/CTASection.tsx

import Link from 'next/link';

export default function CTASection() {
  return (
    <section className="bg-blue-600">
      <div className="max-w-4xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          <span className="block">Siap Memulai Perjalanan Pendidikan Anak Anda?</span>
        </h2>
        <p className="mt-4 text-lg leading-6 text-blue-100">
          Kami siap menyambut putra-putri Anda dengan tangan terbuka. 
          Daftarkan sekarang untuk tahun ajaran baru.
        </p>
        <Link 
          href="/pendaftaran" 
          className="mt-8 w-full inline-flex items-center justify-center px-8 py-3 border border-transparent rounded-full shadow-md text-base font-medium text-blue-600 bg-white hover:bg-blue-50 sm:w-auto transition-transform transform hover:scale-105"
        >
          Daftar Sekarang
        </Link>
      </div>
    </section>
  );
}