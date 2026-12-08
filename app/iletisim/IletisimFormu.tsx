"use client";

import { useActionState } from "react";
import { mesajGonder } from "./actions";

export default function IletisimFormu() {
  const [state, formAction, isPending] = useActionState(mesajGonder, {
    ok: false,
    mesaj: "",
  });

  return (
    <form action={formAction} className="space-y-5">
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
          Ad soyad
        </label>
        <input
          type="text"
          name="ad_soyad"
          required
          placeholder="Adınız ve soyadınız"
          className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E293B] focus:bg-white transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#1E293B] mb-1.5">
          E-posta
        </label>
        <input
          type="email"
          name="eposta"
          required
          placeholder="ornek@eposta.com"
          className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E293B] focus:bg-white transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#1E293B] mb-1.5">
          Mesajınız
        </label>
        <textarea
          name="mesaj"
          rows={5}
          required
          placeholder="Mesajınızı buraya yazabilirsiniz..."
          className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E293B] focus:bg-white transition"
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer pt-1">
        <input
          type="checkbox"
          name="kvkk_onay"
          required
          className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1E293B] focus:ring-[#1E293B]"
        />
        <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Adım, e-posta adresim ve mesajımın, yalnızca bana dönüş yapılması amacıyla işlenmesini ve 1 yıl saklanıp ardından anonimleştirilmesini kabul ediyorum.
        </span>
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="px-7 py-3 rounded-xl bg-[#1E293B] text-white font-medium text-sm hover:bg-slate-800 transition disabled:opacity-50 cursor-pointer"
      >
        {isPending ? "Gönderiliyor..." : "Gönder"}
      </button>
    </form>
  );
}