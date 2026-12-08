"use server";

import { redirect } from "next/navigation";
import { oturumuKapat } from "../lib/auth";

export async function cikisYap(): Promise<void> {
  await oturumuKapat();
  redirect("/giris");
}