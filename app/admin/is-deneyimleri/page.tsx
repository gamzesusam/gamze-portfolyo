import { sql } from "../../lib/db";
import { yoneticiGerekli } from "../../lib/auth";
import {
  deneyimEkle,
  deneyimGuncelle,
  yayinDurumuDegistir,
  deneyimSil,
} from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminIsDeneyimleriSayfasi() {
  await yoneticiGerekli();

  const sirketler = await sql`SELECT id, ad FROM sirketler ORDER BY ad ASC`;
  const deneyimler = await sql`
    SELECT i.*, s.ad AS sirket_adi
    FROM is_deneyimleri i
    LEFT JOIN sirketler s ON i.kategori_id = s.id
    ORDER BY i.id DESC
  `;

  return (
    <div className="space-y-10">
      <div>
        <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider text-slate-600 bg-white border border-slate-200 rounded-full">
          MODÜL YÖNETİMİ
        </span>
        <h1 className="text-3xl font-bold text-[#1E293B]">
          İş ve Staj Deneyimleri
        </h1>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <h2 className="text-lg font-bold text-[#1E293B] mb-5">
          Yeni Deneyim Ekle
        </h2>
        <form action={deneyimEkle} className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Pozisyon *
            </label>
            <input
              name="pozisyon"
              required
              placeholder="Örn: Veri Analisti Stajyeri"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm focus:border-[#1E293B] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Şirket / Kurum
            </label>
            <select
              name="kategori_id"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm focus:border-[#1E293B] focus:bg-white focus:outline-none"
            >
              <option value="">Seçiniz...</option>
              {sirketler.map((s: any) => (
                <option key={s.id} value={s.id}>
                  {s.ad}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Çalışma Şekli
            </label>
            <select
              name="calisma_sekli"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm focus:border-[#1E293B] focus:bg-white focus:outline-none"
            >
              <option value="ofis">Ofis</option>
              <option value="uzaktan">Uzaktan</option>
              <option value="hibrit">Hibrit</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Başlangıç
              </label>
              <input
                type="date"
                name="baslangic"
                className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm focus:border-[#1E293B] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Bitiş (Devam ediyorsa boş)
              </label>
              <input
                type="date"
                name="bitis"
                className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm focus:border-[#1E293B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Açıklama
            </label>
            <textarea
              name="aciklama"
              rows={2}
              placeholder="Yapılan görev ve sorumluluklar..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-300 text-sm focus:border-[#1E293B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2 flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                name="yayinda"
                defaultChecked
                className="h-4 w-4 rounded border-slate-300"
              />
              Sitede yayında olsun
            </label>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#1E293B] text-white text-sm font-semibold hover:bg-slate-800 transition cursor-pointer"
            >
              + Kayıt Ekle
            </button>
          </div>
        </form>
      </div>

      <div className="space-y-4">
        {deneyimler.map((item: any) => {
          const baslangicStr = item.baslangic
            ? new Date(item.baslangic).toISOString().split("T")[0]
            : "";
          const bitisStr = item.bitis
            ? new Date(item.bitis).toISOString().split("T")[0]
            : "";

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                <div>
                  <span className="text-xs font-semibold text-slate-400">
                    #{item.id} · {item.sirket_adi || "Kurum Yok"}
                  </span>
                  <h3 className="text-lg font-bold text-[#1E293B]">
                    {item.pozisyon}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {/* Yayında / Yayında Değil Düğmesi */}
                  <form action={yayinDurumuDegistir}>
                    <input type="hidden" name="id" value={item.id} />
                    <input
                      type="hidden"
                      name="yayinda"
                      value={String(!item.yayinda)}
                    />
                    <button
                      type="submit"
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                        item.yayinda
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                          : "bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200"
                      }`}
                    >
                      {item.yayinda ? "● Yayında" : "○ Yayında Değil"}
                    </button>
                  </form>

                  <form action={deneyimSil}>
                    <input type="hidden" name="id" value={item.id} />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 transition cursor-pointer"
                    >
                      Sil
                    </button>
                  </form>
                </div>
              </div>

              {/* Satır İçi Düzenleme Formu (UPDATE) */}
              <details className="group">
                <summary className="text-xs font-semibold text-slate-500 hover:text-[#1E293B] cursor-pointer select-none">
                  Kaydı Düzenle ▾
                </summary>
                <form
                  action={deneyimGuncelle}
                  className="grid sm:grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100"
                >
                  <input type="hidden" name="id" value={item.id} />
                  <input
                    name="pozisyon"
                    defaultValue={item.pozisyon}
                    required
                    className="px-3 py-2 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm"
                  />
                  <select
                    name="kategori_id"
                    defaultValue={item.kategori_id ?? ""}
                    className="px-3 py-2 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm"
                  >
                    <option value="">Kurum Seçiniz</option>
                    {sirketler.map((s: any) => (
                      <option key={s.id} value={s.id}>
                        {s.ad}
                      </option>
                    ))}
                  </select>
                  <select
                    name="calisma_sekli"
                    defaultValue={item.calisma_sekli ?? "ofis"}
                    className="px-3 py-2 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm"
                  >
                    <option value="ofis">Ofis</option>
                    <option value="uzaktan">Uzaktan</option>
                    <option value="hibrit">Hibrit</option>
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      name="baslangic"
                      defaultValue={baslangicStr}
                      className="px-3 py-2 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm"
                    />
                    <input
                      type="date"
                      name="bitis"
                      defaultValue={bitisStr}
                      className="px-3 py-2 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm"
                    />
                  </div>
                  <textarea
                    name="aciklama"
                    rows={2}
                    defaultValue={item.aciklama ?? ""}
                    className="sm:col-span-2 px-3 py-2 rounded-lg bg-[#F8FAFC] border border-slate-300 text-sm"
                  />
                  <div className="sm:col-span-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#1E293B] text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
                    >
                      Değişiklikleri Kaydet
                    </button>
                  </div>
                </form>
              </details>
            </div>
          );
        })}
      </div>
    </div>
  );
}