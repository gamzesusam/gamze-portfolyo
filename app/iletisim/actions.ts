"use server";

import { sql } from "../lib/db";

export async function mesajGonder(
  _onceki: { ok: boolean; mesaj: string },
  formData: FormData
): Promise<{ ok: boolean; mesaj: string }> {
  const adSoyad = String(formData.get("ad_soyad") ?? "").trim();
  const eposta = String(formData.get("eposta") ?? "").trim();
  const mesaj = String(formData.get("mesaj") ?? "").trim();
  const kvkk = formData.get("kvkk_onay") === "on";

  if (!adSoyad || !eposta || !mesaj) {
    return { ok: false, mesaj: "Lütfen tüm alanları doldurun." };
  }
  if (adSoyad.length > 100) {
    return { ok: false, mesaj: "Ad soyad en fazla 100 karakter olabilir." };
  }
  if (eposta.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
    return { ok: false, mesaj: "Lütfen geçerli bir e-posta adresi girin." };
  }
  if (mesaj.length > 2000) {
    return { ok: false, mesaj: "Mesaj en fazla 2000 karakter olabilir." };
  }
  if (!kvkk) {
    return { ok: false, mesaj: "Devam etmek için KVKK onayı gereklidir." };
  }

  try {
    await sql`
      INSERT INTO iletisim_mesajlari (ad_soyad, eposta, mesaj, kvkk_onay)
      VALUES (${adSoyad}, ${eposta}, ${mesaj}, ${kvkk})
    `;
  } catch {
    return {
      ok: false,
      mesaj: "Mesaj şu an kaydedilemedi. Lütfen daha sonra tekrar deneyin.",
    };
  }

  return { ok: true, mesaj: "Mesajınız alındı, teşekkürler!" };
}