import { sql } from "../lib/db";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function EgitimVeDeneyimSayfasi() {
  const deneyimler = await sql`
    SELECT i.*, s.ad AS sirket_adi
    FROM is_deneyimleri i
    LEFT JOIN sirketler s ON i.kategori_id = s.id
    WHERE i.yayinda = true
    ORDER BY i.baslangic DESC NULLS LAST
  `;

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#1E293B]">
      <header className="sticky top-0 z-50 bg-[#F4F7FA]/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="font-bold text-lg text-[#1E293B]">
            Gamze Susam
          </Link>
          <nav className="flex gap-6 text-sm font-medium text-slate-600">
            <Link href="/#hakkimda" className="hover:text-[#1E293B] transition">Hakkımda</Link>
            <Link href="/egitim" className="text-[#1E293B] font-semibold">Eğitim & Staj</Link>
            <Link href="/#projeler" className="hover:text-[#1E293B] transition">Projeler</Link>
            <Link href="/iletisim" className="hover:text-[#1E293B] transition">İletişim</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16 space-y-16">
        <section>
          <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-slate-600 bg-white border border-slate-200 rounded-full">
            AKADEMİK GEÇMİŞ
          </span>
          <h1 className="text-3xl font-bold text-[#1E293B] mb-8">Eğitim.</h1>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-[#1E293B]">
                Manisa Celal Bayar Üniversitesi
              </h2>
              <p className="text-sm font-medium text-slate-500 mt-1 mb-3">
                Manisa Teknik Bilimler MYO · İstatistik Bölümü · Büyük Veri Analistliği Programı · Devam ediyor
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                C#, SQL ve Python dersleri; İleri Veri Analitiği dersinde maaş tahmini projesi; Sosyal Sorumluluk dersinde grup projesi.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h2 className="text-xl font-bold text-[#1E293B]">
                Özcan Sabancı Mesleki ve Teknik Anadolu Lisesi
              </h2>
              <p className="text-sm font-medium text-slate-500 mt-1 mb-3">
                Bilişim Teknolojileri · Mezun
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Bilgisayar eğitimi; HTML, CSS ve JavaScript ile geliştirdiğim iki web sitesi projesi.
              </p>
            </div>
          </div>
        </section>

        <section>
          <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-slate-600 bg-white border border-slate-200 rounded-full">
            VERİTABANI KAYITLARI
          </span>
          <h2 className="text-3xl font-bold text-[#1E293B] mb-8">
            İş ve Staj Deneyimleri.
          </h2>

          <div className="space-y-4">
            {deneyimler.map((item: any) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-slate-300 transition"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="text-xl font-bold text-[#1E293B]">
                    {item.pozisyon}
                  </h3>
                  {item.calisma_sekli && (
                    <span className="px-2.5 py-0.5 text-xs font-medium bg-slate-100 text-slate-700 rounded-md border border-slate-200 capitalize">
                      {item.calisma_sekli}
                    </span>
                  )}
                </div>

                <p className="text-sm font-medium text-slate-500 mb-3">
                  {item.sirket_adi || "Kurum Belirtilmedi"}
                  {item.baslangic && (
                    <>
                      {" · "}
                      {new Date(item.baslangic).toLocaleDateString("tr-TR", {
                        year: "numeric",
                        month: "long",
                      })}
                      {" - "}
                      {item.bitis
                        ? new Date(item.bitis).toLocaleDateString("tr-TR", {
                            year: "numeric",
                            month: "long",
                          })
                        : "Devam Ediyor"}
                    </>
                  )}
                </p>

                {item.aciklama && (
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {item.aciklama}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}