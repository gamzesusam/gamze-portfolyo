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