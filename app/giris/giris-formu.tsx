"use client";

import { useActionState } from "react";
import { girisYap } from "./actions";

const baslangic = { hata: "" };

const alanStili =
  "w-full rounded-xl border border-slate-300 bg-[#F8FAFC] px-4 py-3 text-[#1E293B] placeholder:text-slate-400 focus:border-[#1E293B] focus:bg-white focus:outline-none transition";

export default function GirisFormu() {
  const [durum, formAction, bekliyor] = useActionState(girisYap, baslangic);

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="eposta" className="block text-sm font-medium mb-2 text-[#1E293B]">
          E-posta
        </label>
        <input
          id="eposta"
          name="eposta"
          type="email"
          required
          maxLength={150}
          autoComplete="username"
          className={alanStili}
        />
      </div>

      <div>
        <label htmlFor="sifre" className="block text-sm font-medium mb-2 text-[#1E293B]">
          Şifre
        </label>
        <input
          id="sifre"
          name="sifre"
          type="password"
          required
          maxLength={200}
          autoComplete="current-password"
          className={alanStili}
        />
      </div>

      <button
        type="submit"
        disabled={bekliyor}
        className="w-full rounded-xl bg-[#1E293B] px-6 py-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-50 transition cursor-pointer"
      >
        {bekliyor ? "Kontrol ediliyor..." : "Giriş yap"}
      </button>

      {durum.hata && (
        <p role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {durum.hata}
        </p>
      )}
    </form>
  );
}