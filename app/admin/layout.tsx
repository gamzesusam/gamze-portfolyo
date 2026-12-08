import Link from "next/link";
import { yoneticiGerekli } from "../lib/auth";
import { cikisYap } from "./actions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const yonetici = await yoneticiGerekli();

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#1E293B]">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link href="/admin" className="font-bold text-base text-[#1E293B]">
            Yönetim Paneli
          </Link>
          <nav className="flex flex-wrap gap-5 font-medium text-slate-600">
            <Link href="/admin" className="hover:text-[#1E293B] transition">
              Panel
            </Link>
            <Link href="/admin/is-deneyimleri" className="hover:text-[#1E293B] transition">
              Deneyimler
            </Link>
            <Link href="/admin/mesajlar" className="hover:text-[#1E293B] transition">
              Mesajlar
            </Link>
            <Link href="/admin/sifre" className="hover:text-[#1E293B] transition">
              Şifre
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-4">
            <Link
              href="/"
              className="text-xs font-medium text-slate-500 hover:text-[#1E293B] transition"
            >
              Siteyi Gör ↗
            </Link>
            <span className="text-slate-400 text-xs hidden sm:inline">
              {yonetici.eposta}
            </span>
            <form action={cikisYap}>
              <button
                type="submit"
                className="rounded-xl border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-[#1E293B] hover:text-white transition cursor-pointer"
              >
                Çıkış
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">{children}</main>
    </div>
  );
}