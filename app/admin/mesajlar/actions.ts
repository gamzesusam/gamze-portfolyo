"use server";

import { revalidatePath } from "next/cache";
import { sql } from "../../lib/db";
import { yoneticiGerekli } from "../../lib/auth";

export async function okunduIsaretle(formData: FormData) {
  await yoneticiGerekli();

  const id = Number(formData.get("id"));
  await sql`UPDATE iletisim_mesajlari SET okundu = true WHERE id = ${id}`;

  revalidatePath("/admin/mesajlar");
  revalidatePath("/admin");
}

export async function mesajSil(formData: FormData) {
  await yoneticiGerekli();

  const id = Number(formData.get("id"));
  await sql`DELETE FROM iletisim_mesajlari WHERE id = ${id}`;

  revalidatePath("/admin/mesajlar");
  revalidatePath("/admin");
}

export async function suresiDolanlariAnonimlestir() {
  await yoneticiGerekli();

  await sql`
    WITH anonimlestirilenler AS (
      UPDATE iletisim_mesajlari
      SET ad_soyad = 'Anonim',
          eposta = 'anonim@example.invalid',
          mesaj = '[anonimleştirildi]'
      WHERE gonderim_zamani < now() - interval '1 year'
        AND ad_soyad <> 'Anonim'
      RETURNING id
    )
    INSERT INTO imha_kayitlari (adet, zaman)
    SELECT COUNT(*), now() FROM anonimlestirilenler
  `;

  revalidatePath("/admin/mesajlar");
}