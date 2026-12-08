"use client";

import { useActionState } from "react";
import { sifreDegistir } from "./actions";

export default function AdminSifreSayfasi() {
  const [state, formAction, isPending] = useActionState(sifreDegistir, {
    ok: false,
    mesaj: "",
  });

  return (
    <div className="max-w-lg">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider text-slate-600 bg-white border border-slate-200 rounded-full">
          GÜVENLİK AYARLARI
        </span>
        <h1 className="text-3xl font-bold text-[#1E293B]">Şifre Değiştir</h1>
        <p className="text-sm text-slate-500 mt-1">
          En az 10 karakter; harf, rakam ve özel karakter içeren güçlü bir şifre belirleyin.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <form action={formAction} className="space-y-4">
          {state.mesaj && (
            <div
              className={`p-3.5 rounded-xl border text-sm ${
                state.ok
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {state.mesaj}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-[#1E293B] mb-1.5">
              Eski şifre
            </label>
            <input
              type="password"
              name="eski_sifre"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm focus:border-[#1E293B] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1E293B] mb-1.5">
              Yeni şifre
            </label>
            <input
              type="password"
              name="yeni_sifre"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm focus:border-[#1E293B] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1E293B] mb-1.5">
              Yeni şifre (tekrar)
            </label>
            <input
              type="password"
              name="yeni_sifre_tekrar"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm focus:border-[#1E293B] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 rounded-xl bg-[#1E293B] text-white text-sm font-semibold hover:bg-slate-800 transition disabled:opacity-50 cursor-pointer mt-2"
          >
            {isPending ? "Güncelleniyor..." : "Şifreyi Güncelle"}
          </button>
        </form>
      </div>
    </div>
  );
}