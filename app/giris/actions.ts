"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { sql } from "../lib/db";
import { oturumOlustur } from "../lib/auth";

export async function girisYap(
  _onceki: { hata: string },
  formData: FormData
): Promise<{ hata: string }> {
  const hataMesaji = "E-posta veya şifre hatalı.";

  const eposta = String(formData.get("eposta") ?? "").trim().toLowerCase();
  const sifre = String(formData.get("sifre") ?? "");

  if (!eposta || !sifre || eposta.length > 150 || sifre.length > 200) {
    return { hata: hataMesaji };
  }

  const rows = await sql`
    SELECT id, sifre_hash FROM yoneticiler WHERE lower(eposta) = ${eposta}
  `;
  const yonetici = rows[0];
  if (!yonetici) return { hata: hataMesaji };

  const dogru = await bcrypt.compare(sifre, yonetici.sifre_hash);
  if (!dogru) return { hata: hataMesaji };

  await oturumOlustur(yonetici.id);
  redirect("/admin");
}