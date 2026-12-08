import IletisimFormu from "./IletisimFormu";
import Link from "next/link";

export default function IletisimSayfasi() {
  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#1E293B]">
      <header className="sticky top-0 z-50 bg-[#F4F7FA]/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="font-bold text-lg text-[#1E293B]">
            Gamze Susam
          </Link>
          <nav className="flex gap-6 text-sm font-medium text-slate-600">
            <Link href="/#hakkimda" className="hover:text-[#1E293B] transition">Hakkımda</Link>
            <Link href="/egitim" className="hover:text-[#1E293B] transition">Eğitim & Staj</Link>
            <Link href="/#projeler" className="hover:text-[#1E293B] transition">Projeler</Link>
            <Link href="/iletisim" className="text-[#1E293B] font-semibold">İletişim</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-16">
        <div className="bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm">
          <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-slate-600 bg-slate-100 border border-slate-200 rounded-full">
            İLETİŞİM FORMU
          </span>
          <h1 className="text-3xl font-bold text-[#1E293B] mb-2">İletişim</h1>
          <p className="text-slate-600 mb-8 text-sm sm:text-base">
            Büyük veri analitiği, makine öğrenmesi projeleri veya iş birliği fırsatları için aşağıdaki form üzerinden mesajınızı iletebilirsiniz.
          </p>

          <IletisimFormu />
        </div>
      </main>
    </div>
  );
}