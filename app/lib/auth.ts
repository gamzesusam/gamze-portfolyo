import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { randomBytes } from "crypto";
import { sql } from "./db";

export const OTURUM_COOKIE = "oturum";
const SURE_SANIYE = 60 * 60 * 2;

export async function oturumOlustur(yoneticiId: number) {
  await sql`DELETE FROM oturumlar WHERE bitis < now()`;

  const token = randomBytes(32).toString("hex");
  await sql`
    INSERT INTO oturumlar (token, yonetici_id, bitis)
    VALUES (${token}, ${yoneticiId}, now() + interval '2 hours')
  `;

  const c = await cookies();
  c.set(OTURUM_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SURE_SANIYE,
  });
}

export async function mevcutYonetici() {
  const c = await cookies();
  const token = c.get(OTURUM_COOKIE)?.value;
  if (!token) return null;

  const rows = await sql`
    SELECT y.id, y.eposta
    FROM oturumlar o
    JOIN yoneticiler y ON y.id = o.yonetici_id
    WHERE o.token = ${token} AND o.bitis > now()
  `;
  return rows[0] ?? null;
}

export async function yoneticiGerekli() {
  const yonetici = await mevcutYonetici();
  if (!yonetici) redirect("/giris");
  return yonetici;
}

export async function oturumuKapat() {
  const c = await cookies();
  const token = c.get(OTURUM_COOKIE)?.value;
  if (token) {
    await sql`DELETE FROM oturumlar WHERE token = ${token}`;
  }
  c.delete(OTURUM_COOKIE);
}

export async function digerOturumlariKapat(yoneticiId: number) {
  const c = await cookies();
  const token = c.get(OTURUM_COOKIE)?.value ?? "";
  await sql`
    DELETE FROM oturumlar
    WHERE yonetici_id = ${yoneticiId} AND token <> ${token}
  `;
}