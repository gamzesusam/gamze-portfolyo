"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { sql } from "../../lib/db";
import { yoneticiGerekli } from "../../lib/auth";
import { sifreGucluMu } from "../../lib/sifre";

export async function sifreDegistir(
  _onceki: { ok: boolean; mesaj: string },
  formData: FormData
): Promise<{ ok: boolean; mesaj: string }> {
  const yonetici = await yoneticiGerekli();

  const eskiSifre = String(formData.get("eski_sifre") ?? "");
  const yeniSifre = String(formData.get("yeni_sifre") ?? "");
  const yeniSifreTekrar = String(formData.get("yeni_sifre_tekrar") ?? "");

  if (yeniSifre !== yeniSifreTekrar) {
    return { ok: false, mesaj: "Yeni şifreler birbiriyle eşleşmiyor." };
  }

  if (!sifreGucluMu(yeniSifre)) {
    return {
      ok: false,
      mesaj:
        "Yeni şifre en az 10 karakter olmalı; en az 1 harf, 1 rakam ve 1 özel karakter içermelidir.",
    };
  }

  const rows = await sql`
    SELECT sifre_hash FROM yoneticiler WHERE id = ${yonetici.id}
  `;
  const kayit = rows[0];
  if (!kayit) {
    return { ok: false, mesaj: "Yönetici kaydı bulunamadı." };
  }

  const eskiDogruMu = await bcrypt.compare(eskiSifre, kayit.sifre_hash);
  if (!eskiDogruMu) {
    return { ok: false, mesaj: "Mevcut (eski) şifreniz hatalı." };
  }

  const ayniMi = await bcrypt.compare(yeniSifre, kayit.sifre_hash);
  if (ayniMi) {
    return { ok: false, mesaj: "Yeni şifre eski şifrenizle aynı olamaz." };
  }

  const yeniHash = await bcrypt.hash(yeniSifre, 12);

  await sql`
    UPDATE yoneticiler
    SET sifre_hash = ${yeniHash}, sifre_degisim = now()
    WHERE id = ${yonetici.id}
  `;

  const cerezStore = await cookies();
  const mevcutToken =
    cerezStore.get("oturum_token")?.value ||
    cerezStore.get("oturum")?.value ||
    cerezStore.get("token")?.value ||
    "";

  if (mevcutToken) {
    await sql`
      DELETE FROM oturumlar
      WHERE yonetici_id = ${yonetici.id} AND token <> ${mevcutToken}
    `;
  }

  revalidatePath("/admin");
  return {
    ok: true,
    mesaj: "Şifreniz güvenli şekilde güncellendi ve diğer cihaz oturumları kapatıldı.",
  };
}