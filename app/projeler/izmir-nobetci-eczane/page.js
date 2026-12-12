import Link from "next/link";

export const metadata = {
  title: "İzmir Nöbetçi Eczane Bulucu | UX Vaka Çalışması - Gamze Susam",
  description:
    "65+ yaş bireyler için erişilebilir, konum tabanlı ve çevrimdışı hata toleranslı nöbetçi eczane bulucu vaka çalışması.",
};

export default function IzmirNobetciEczaneCaseStudy() {
  const YOUTUBE_VIDEO_ID = "v=rWviCKFh7ms&feature=youtu.be";
  const LIVE_APP_URL = "https://izmir-nobetci-eczane.vercel.app";
  const GITHUB_REPO_URL = "https://github.com/gamzesusam/izmir-nobetci-eczane";

  return (
    <main className="min-h-screen bg-[#F1F6F9] text-[#212A3E] py-12 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="space-y-4 border-b border-slate-300 pb-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-semibold text-[#1B3C53] hover:underline"
          >
            ← Portfolyoya Dön
          </Link>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#1B3C53] text-white">
              UX / Erişilebilirlik Vaka Çalışması
            </span>
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[#456882] text-white">
              Next.js · Leaflet · Chart.js · GitHub Actions
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#1B3C53]">
            İzmir Nöbetçi Eczane Bulucu
          </h1>
          <p className="text-lg text-[#394867] leading-relaxed">
            Gece ilacı biten 65+ yaş bireyler ve yakınlarının en fazla 3
            dokunuşla kendilerine en yakın nöbetçi eczaneye ulaşıp tek tuşla
            arayabilmelerini sağlayan konum tabanlı, yüksek kontrastlı kamu
            hizmeti arayüzü.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={LIVE_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg bg-[#1B3C53] text-white font-semibold hover:bg-[#394867] transition"
            >
              Canlı Uygulamayı Aç ↗
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-lg border-2 border-[#1B3C53] text-[#1B3C53] font-semibold hover:bg-white transition"
            >
              GitHub Kaynak Kodu ↗
            </a>
          </div>
        </header>

        <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-[#1B3C53]">
            1. Problem, Kurgusal Müşteri ve Hedef Kitle
          </h2>
          <p className="leading-relaxed text-[#394867]">
            <strong>Senaryo:</strong> İzmir Yaşlı Dayanışma Derneği (kurgusal
            müşteri) için geliştirilen bu projede temel sorun; mevcut nöbetçi
            eczane sitelerinin küçük puntolar, reklam karmaşası ve çok adımlı
            ilçe/mahalle filtreleri nedeniyle 65+ yaş bireyler tarafından gece
            acil durumlarında kolayca kullanılamamasıdır.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-[#F1F6F9] border-l-4 border-[#1B3C53]">
              <span className="block text-sm font-semibold text-[#456882]">
                Erişilebilirlik Hedefi
              </span>
              <strong className="text-xl text-[#1B3C53]">
                Min. 20px Yazı &amp; 100 Skor
              </strong>
            </div>
            <div className="p-4 rounded-xl bg-[#F1F6F9] border-l-4 border-[#0F766E]">
              <span className="block text-sm font-semibold text-[#456882]">
                Etkileşim Sınırı
              </span>
              <strong className="text-xl text-[#1B3C53]">
                En Fazla 3 Dokunuş
              </strong>
            </div>
            <div className="p-4 rounded-xl bg-[#F1F6F9] border-l-4 border-[#394867]">
              <span className="block text-sm font-semibold text-[#456882]">
                Dayanıklılık
              </span>
              <strong className="text-xl text-[#1B3C53]">
                Çevrimdışı Yedek Veri
              </strong>
            </div>
          </div>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-[#1B3C53]">
            2. Otomatik Veri Hattı ve Mimari Şema
          </h2>
          <p className="leading-relaxed text-[#394867]">
            İzmir Büyükşehir Belediyesi Açık Veri Portalı&apos;ndan gelen veriler
            her gün 09:05&apos;te GitHub Actions üzerinden Python betiğiyle
            çekilerek hem güncel liste hem de günlük zaman serisi olarak JSON
            formatında depolanır. Canlı API erişilemez olduğunda arayüz
            çökmeden son başarılı veri setiyle hizmet vermeye devam eder.
          </p>
          <pre className="bg-[#212A3E] text-[#F1F6F9] p-4 rounded-xl text-sm overflow-x-auto leading-relaxed">
{`[İzmir BB Açık Veri API]
       │
       ▼ (Her gün 09:05 - GitHub Actions Cron)
[scripts/fetch_data.py] ──► Yedekli API Kontrolü & Zaman Serisi Kaydı
       │
       ▼
[data/guncel.json & data/gecmis.json]
       │
       ▼ (İstemci tarafı canlı doğrulama + Hata toleransı)
[Next.js Arayüzü] ──► Geolocation + Haversine + Leaflet Harita + Chart.js`}
          </pre>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-2xl font-bold text-[#1B3C53]">
            3. Ürün Demo Videosu (70 Saniye)
          </h2>
          <p className="text-[#394867]">
            Konum izniyle en yakın 3 eczanenin hesaplanması, harita
            senkronizasyonu, erişilebilir tablo görünümleri ve canlı API
            kesintisinde yedek veri modunun çalışması:
          </p>
          <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-300 bg-black">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`}
              title="İzmir Nöbetçi Eczane Bulucu Demo Videosu"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>

        <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
          <h2 className="text-2xl font-bold text-[#1B3C53]">
            4. Kullanılabilirlik Testi ve Tasarım İterasyonu
          </h2>
          <p className="leading-relaxed text-[#394867]">
            İki katılımcı ile 3 temel görev (konumla en yakın eczaneyi bulma,
            ilçe filtreleme ve tek dokunuşla arama) üzerinden test yürütüldü.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1B3C53] text-white">
                  <th className="p-3 rounded-tl-lg">Katılımcı</th>
                  <th className="p-3">Görev 1 (Konum)</th>
                  <th className="p-3">Görev 2 (İlçe)</th>
                  <th className="p-3">Görev 3 (Arama)</th>
                  <th className="p-3 rounded-tr-lg">Gözlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-3 font-semibold">Katılımcı 1</td>
                  <td className="p-3">Başarılı (~6 sn)</td>
                  <td className="p-3">Başarılı (~5 sn)</td>
                  <td className="p-3">Başarılı (~3 sn)</td>
                  <td className="p-3">
                    Konum butonu ile ilçe seçim kutusu aynı lacivert çerçeve
                    ailesinde olduğu için ilk saniyede duraksadı.
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Katılımcı 2</td>
                  <td className="p-3">Başarılı (~8 sn)</td>
                  <td className="p-3">Başarılı (~7 sn)</td>
                  <td className="p-3">Başarılı (~3 sn)</td>
                  <td className="p-3">
                    Birincil konum eyleminin daha ayırt edici bir renkle öne
                    çıkarılmasını önerdi.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="inline-block px-2 py-1 text-xs font-bold bg-slate-200 text-slate-800 rounded">
                ÖNCE
              </span>
              <p className="text-sm text-[#394867]">
                Birincil &quot;Konumumu Kullan&quot; butonu ile ilçe seçim
                alanı aynı lacivert renk tonundaydı; görsel hiyerarşi zayıftı.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 space-y-2">
              <span className="inline-block px-2 py-1 text-xs font-bold bg-[#0F766E] text-white rounded">
                SONRA
              </span>
              <p className="text-sm text-[#212A3E]">
                Birincil buton yüksek kontrastlı zümrüt yeşiline (#0F766E) ve
                belirgin gölgeye taşınarak ana aksiyon ilk bakışta ayrıştırıldı.
              </p>
            </div>
          </div>

        </section>

        <section className="grid sm:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
            <h2 className="text-xl font-bold text-[#1B3C53]">
              Lighthouse Mobil Denetimi
            </h2>
            <ul className="space-y-2 text-[#394867]">
              <li>
                <strong>Erişilebilirlik (Accessibility):</strong> 100 / 100
              </li>
              <li>
                <strong>Performans (Performance):</strong> 88 / 100
              </li>
              <li>
                <strong>En İyi Uygulamalar &amp; SEO:</strong> 96 / 100
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
            <h2 className="text-xl font-bold text-[#1B3C53]">
              Bir Haftam Daha Olsaydı Ne Yapardım?
            </h2>
            <ul className="list-disc list-inside space-y-2 text-sm text-[#394867]">
              <li>
                Web Speech API ile eczane adını ve adresini sesli okuyan tek
                tuşluk &quot;Sesli Dinle&quot; özelliği eklerdim.
              </li>
              <li>
                Service Worker (PWA) entegrasyonu ile internet tamamen kesik
                olsa dahi sayfanın tarayıcı önbelleğinden sıfırdan açılmasını
                sağlardım.
              </li>
              <li>
                Yürüme ve toplu taşıma süresini hesaplayan rota entegrasyonu
                eklerdim.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}