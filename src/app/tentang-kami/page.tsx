// src/app/tentang-kami/page.tsx

import PageHeader from "@/components/shared/PageHeader";
import VisiMisiSection from "./VisiMisiSection";
import SejarahSection from "./SejarahSection";

export default function TentangKamiPage() {
  return (
    <main>
      <PageHeader 
        title="Tentang Mutiara Ibu"
        subtitle="Mengenal lebih dekat visi, misi, dan sejarah sekolah kami."
      />
      <VisiMisiSection />
      <SejarahSection />
      {/* Bagian selanjutnya (Visi & Misi) akan kita tambahkan di sini */}
      {/* <div className="py-24 text-center">
        <p>Konten halaman "Tentang Kami" akan dibangun di sini.</p>
      </div> */}
    </main>
  );
}