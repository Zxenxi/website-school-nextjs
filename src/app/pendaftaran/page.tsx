// src/app/pendaftaran/page.tsx

import PageHeader from "@/components/shared/PageHeader";
import AlurSection from "@/components/pendaftaran/AlurSection";
import FormSection from "@/components/pendaftaran/FormSection";

export default function PendaftaranPage() {
  return (
    <main>
      <PageHeader 
        title="Pendaftaran Siswa Baru"
        subtitle="Satu langkah lebih dekat untuk bergabung dengan kami."
      />
      <AlurSection />
      <FormSection />
      {/* Bagian Formulir akan kita tambahkan di sini selanjutnya */}
    </main>
  );
}