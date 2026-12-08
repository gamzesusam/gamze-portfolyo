import { sql } from "../../lib/db";
import { yoneticiGerekli } from "../../lib/auth";
import {
  okunduIsaretle,
  mesajSil,
  suresiDolanlariAnonimlestir,
} from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminMesajlarSayfasi() {
  await yoneticiGerekli();

  const mesajlar = await sql`
    SELECT * FROM iletisim_mesajlari
    ORDER BY gonderim_zamani DESC
  `;

  const imhaGecmisi = await sql`
    SELECT * FROM imha_kayitlari
    ORDER BY zaman DESC
    LIMIT 5
  `;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider text-slate-600 bg-white border border-slate-200 rounded-full">
            GELEN KUTUSU & KVKK
          </span>
          <h1 className="text-3xl font-bold text-[#1E293B]">
            İletişim Mesajları
          </h1>
        </div>

        <form action={suresiDolanlariAnonimlestir}>
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-amber-600 text-white text-xs sm:text-sm font-semibold hover:bg-amber-700 transition shadow-sm cursor-pointer"
          >
            Süresi dolan mesajları anonimleştir (1 Yıl+)
          </button>
        </form>
      </div>

      {imhaGecmisi.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            KVKK İmha / Anonimleştirme Kayıtları
          </h2>
          <div className="flex flex-wrap gap-3">
            {imhaGecmisi.map((k: any) => (
              <span
                key={k.id}
                className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs"
              >
                {new Date(k.zaman).toLocaleString("tr-TR")} —{" "}
                <strong>{k.adet}</strong> kayıt anonimleştirildi
              </span>
            ))}
          </div>
        </div>
      )}

      {mesajlar.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
          Henüz gelen mesaj bulunmuyor.
        </div>
      ) : (
        <div className="space-y-4">
          {mesajlar.map((m: any) => (
            <div
              key={m.id}
              className={`bg-white rounded-2xl border p-6 shadow-sm transition ${
                m.okundu
                  ? "border-slate-200"
                  : "border-[#1E293B] ring-1 ring-[#1E293B]/10"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-[#1E293B]">{m.ad_soyad}</h3>
                    {!m.okundu && (
                      <span className="px-2 py-0.5 text-[11px] font-semibold bg-[#1E293B] text-white rounded-md">
                        Yeni
                      </span>
                    )}
                    {m.kvkk_onay && (
                      <span className="px-2 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md">
                        KVKK Onaylı
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {m.eposta} ·{" "}
                    {new Date(m.gonderim_zamani).toLocaleString("tr-TR")}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {!m.okundu && (
                    <form action={okunduIsaretle}>
                      <input type="hidden" name="id" value={m.id} />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-[#1E293B] hover:bg-slate-200 transition cursor-pointer"
                      >
                        Okundu İşaretle
                      </button>
                    </form>
                  )}

                  <form action={mesajSil}>
                    <input type="hidden" name="id" value={m.id} />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition cursor-pointer"
                    >
                      Sil
                    </button>
                  </form>
                </div>
              </div>

              <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-wrap bg-[#F8FAFC] p-4 rounded-xl border border-slate-100">
                {m.mesaj}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}