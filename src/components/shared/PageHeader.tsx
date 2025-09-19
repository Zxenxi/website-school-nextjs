// src/components/shared/PageHeader.tsx

// Kita membuat interface untuk mendefinisikan props yang akan diterima komponen ini
interface PageHeaderProps {
  title: string;
  subtitle: string;
}

// Komponen menerima title dan subtitle sebagai props
export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section 
      className="relative bg-gray-700 h-64 flex items-center justify-center text-white"
    >
      {/* Anda bisa menambahkan gambar latar belakang di sini jika mau */}
      {/* <div className="bg-cover bg-center w-full h-full absolute top-0 left-0" style={{ backgroundImage: 'url(/images/about-us-bg.jpg)' }}></div> */}
      {/* <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50"></div> */}
      
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
        <p className="mt-2 text-lg text-gray-300">{subtitle}</p>
      </div>
    </section>
  );
}