CREATE TABLE IF NOT EXISTS sirketler (
  id   SERIAL PRIMARY KEY,
  ad   TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS is_deneyimleri (
  id            SERIAL PRIMARY KEY,
  pozisyon      TEXT NOT NULL,
  aciklama      TEXT,
  calisma_sekli TEXT NOT NULL DEFAULT 'ofis',
  baslangic     DATE,
  bitis         DATE,
  kategori_id   INT REFERENCES sirketler(id) ON DELETE SET NULL,
  yayinda       BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS iletisim_mesajlari (
  id              SERIAL PRIMARY KEY,
  ad_soyad        TEXT NOT NULL,
  eposta          TEXT NOT NULL,
  mesaj           TEXT NOT NULL,
  kvkk_onay       BOOLEAN NOT NULL DEFAULT false,
  okundu          BOOLEAN NOT NULL DEFAULT false,
  gonderim_zamani TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS yoneticiler (
  id            SERIAL PRIMARY KEY,
  eposta        TEXT NOT NULL UNIQUE,
  sifre_hash    TEXT NOT NULL,
  sifre_degisim TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS oturumlar (
  token       TEXT PRIMARY KEY,
  yonetici_id INT NOT NULL REFERENCES yoneticiler(id) ON DELETE CASCADE,
  son_kullanim TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS imha_kayitlari (
  id    SERIAL PRIMARY KEY,
  adet  INT NOT NULL,
  zaman TIMESTAMPTZ NOT NULL DEFAULT now()
);

SELECT * 
FROM is_deneyimleri 
WHERE bitis IS NULL;

SELECT id, pozisyon, baslangic, bitis,
       (COALESCE(bitis, CURRENT_DATE) - baslangic) AS gun
FROM is_deneyimleri
ORDER BY gun DESC
LIMIT 5;

SELECT calisma_sekli, COUNT(*) AS deneyim_sayisi
FROM is_deneyimleri
GROUP BY calisma_sekli;

SELECT s.ad AS kategori_adi, COUNT(i.id) AS deneyim_sayisi
FROM sirketler s
LEFT JOIN is_deneyimleri i ON s.id = i.kategori_id
GROUP BY s.id, s.ad
ORDER BY deneyim_sayisi DESC;

SELECT * 
FROM is_deneyimleri 
WHERE pozisyon ILIKE '%2516016002%';

UPDATE is_deneyimleri 
SET bitis = CURRENT_DATE 
WHERE id = 5;

DELETE FROM is_deneyimleri
WHERE (COALESCE(bitis, CURRENT_DATE) - baslangic) < 30;

SELECT EXTRACT(DAY FROM (now() - sifre_degisim))::INT AS gun_once
FROM yoneticiler
WHERE eposta = 'gamzeesusam@gmail.com';

WITH anonimlestirilenler AS (
  UPDATE iletisim_mesajlari
  SET ad_soyad = 'Anonim', 
      eposta = 'anonim@example.invalid', 
      mesaj = '[anonimleştirildi]'
  WHERE gonderim_zamani < now() - interval '1 year'
  RETURNING id
)
INSERT INTO imha_kayitlari (adet, zaman)
SELECT COUNT(*), now() FROM anonimlestirilenler;