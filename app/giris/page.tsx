import GirisFormu from "./giris-formu";
import Link from "next/link";

export default function GirisSayfasi() {
  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#1E293B] flex flex-col justify-center items-center px-6">
      <div className="w-full max-w-md bg-white rounded-2xl p-8 sm:p-10 border border-slate-200 shadow-sm">
        <div className="mb-6">
          <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-slate-600 bg-slate-100 border border-slate-200 rounded-full">
            YÖNETİM PANELİ
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B]">
            Yönetici girişi
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Portfolyo verilerini yönetmek için oturum açın.
          </p>
        </div>

        <GirisFormu />

        <div className="mt-6 pt-5 border-t border-slate-100 text-center">
          <Link
            href="/"
            className="text-sm text-slate-500 hover:text-[#1E293B] transition"
          >
            ← Portfolyo ana sayfasına dön
          </Link>
        </div>
      </div>
    </div>
  );
}