import { sql } from "../lib/db";
import { yoneticiGerekli } from "../lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminAnaSayfa() {
  const yonetici = await yoneticiGerekli();

  const [mesaj] = await sql`
    SELECT COUNT(*)::int AS adet FROM iletisim_mesajlari WHERE okundu = false
  `;
  const [deneyim] = await sql`
    SELECT COUNT(*)::int AS adet FROM is_deneyimleri
  `;
  const [sifre] = await sql`
    SELECT (CURRENT_DATE - sifre_degisim::date) AS gun
    FROM yoneticiler WHERE id = ${yonetici.id}
  `;

  return (
    <div>
      <div className="mb-8">
        <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold tracking-wider text-slate-600 bg-white border border-slate-200 rounded-full">
          GENEL BAKIŞ
        </span>
        <h1 className="text-3xl font-bold text-[#1E293B]">Panel</h1>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-2">
            Okunmamış mesaj
          </p>
          <p className="text-4xl font-bold text-[#1E293B]">{mesaj.adet}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <p className="text-sm font-medium text-slate-500 mb-2">
            Toplam deneyim kaydı
          </p>
          <p className="text-4xl font-bold text-[#1E293B]">{deneyim.adet}</p>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-2xl border border-slate-200 px-6 py-4 shadow-sm inline-block">
        <p className="text-sm text-slate-600">
          Şifreniz{" "}
          <strong className="text-[#1E293B]">{sifre?.gun ?? "0"}</strong> gün
          önce değiştirildi.
        </p>
      </div>
    </div>
  );
}