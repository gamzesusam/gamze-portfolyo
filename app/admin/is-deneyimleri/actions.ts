"use server";

import { revalidatePath } from "next/cache";
import { sql } from "../../lib/db";
import { yoneticiGerekli } from "../../lib/auth";

export async function deneyimEkle(formData: FormData) {
  await yoneticiGerekli();

  const pozisyon = String(formData.get("pozisyon") ?? "").trim();
  const aciklama = String(formData.get("aciklama") ?? "").trim() || null;
  const calisma_sekli = String(formData.get("calisma_sekli") ?? "ofis");
  const baslangic = String(formData.get("baslangic") ?? "") || null;
  const bitis = String(formData.get("bitis") ?? "") || null;
  const kategori_id = Number(formData.get("kategori_id")) || null;
  const yayinda = formData.get("yayinda") === "on";

  if (!pozisyon) return;

  await sql`
    INSERT INTO is_deneyimleri (pozisyon, aciklama, calisma_sekli, baslangic, bitis, kategori_id, yayinda)
    VALUES (${pozisyon}, ${aciklama}, ${calisma_sekli}, ${baslangic}, ${bitis}, ${kategori_id}, ${yayinda})
  `;

  revalidatePath("/admin/is-deneyimleri");
  revalidatePath("/admin");
  revalidatePath("/egitim");
  revalidatePath("/");
}

export async function deneyimGuncelle(formData: FormData) {
  await yoneticiGerekli();

  const id = Number(formData.get("id"));
  const pozisyon = String(formData.get("pozisyon") ?? "").trim();
  const aciklama = String(formData.get("aciklama") ?? "").trim() || null;
  const calisma_sekli = String(formData.get("calisma_sekli") ?? "ofis");
  const baslangic = String(formData.get("baslangic") ?? "") || null;
  const bitis = String(formData.get("bitis") ?? "") || null;
  const kategori_id = Number(formData.get("kategori_id")) || null;

  if (!id || !pozisyon) return;

  await sql`
    UPDATE is_deneyimleri
    SET pozisyon = ${pozisyon},
        aciklama = ${aciklama},
        calisma_sekli = ${calisma_sekli},
        baslangic = ${baslangic},
        bitis = ${bitis},
        kategori_id = ${kategori_id}
    WHERE id = ${id}
  `;

  revalidatePath("/admin/is-deneyimleri");
  revalidatePath("/egitim");
  revalidatePath("/");
}

export async function yayinDurumuDegistir(formData: FormData) {
  await yoneticiGerekli();

  const id = Number(formData.get("id"));
  const yeniDurum = formData.get("yayinda") === "true";

  await sql`
    UPDATE is_deneyimleri SET yayinda = ${yeniDurum} WHERE id = ${id}
  `;

  revalidatePath("/admin/is-deneyimleri");
  revalidatePath("/egitim");
  revalidatePath("/");
}

export async function deneyimSil(formData: FormData) {
  await yoneticiGerekli();

  const id = Number(formData.get("id"));
  await sql`DELETE FROM is_deneyimleri WHERE id = ${id}`;

  revalidatePath("/admin/is-deneyimleri");
  revalidatePath("/admin");
  revalidatePath("/egitim");
  revalidatePath("/");
}