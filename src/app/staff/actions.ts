"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { anonKey } from "@/lib/chpSupabase";
import { api, isAdmin, staffToken, statuses } from "./data";

import { accessCookie, refreshCookie, pendingEmailCookie, sessionCookies, staffCookie } from "@/lib/staffSession";

export async function requestCode(form:FormData) {
  const jar=await cookies();
  const email=String(form.get("email") ?? jar.get(pendingEmailCookie)?.value ?? "").trim().toLowerCase();
  if (email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) redirect("/staff?notice=email");
  const res=await api("/functions/v1/chp-staff-code",anonKey,{method:"POST",body:JSON.stringify({email})});
  if (!res.ok) redirect("/staff?notice="+(res.status===429?"slow":"delivery"));
  jar.set(pendingEmailCookie,email,{...staffCookie,maxAge:3600});
  redirect("/staff?step=verify");
}

export async function signIn(form:FormData) {
  const jar = await cookies();
  const email = jar.get(pendingEmailCookie)?.value;
  if (!email) redirect("/staff?notice=expired");
  const code = String(form.get("code") || "").trim();
  if (!/^\d{6,10}$/.test(code)) redirect("/staff?step=verify&notice=login");
  const result = await api("/auth/v1/verify", anonKey, {method:"POST",body:JSON.stringify({email,token:code,type:"email"})});
  if (!result.ok) redirect("/staff?step=verify&notice="+(result.status===429?"slow":"login"));
  const session = await result.json();
  if (!session.refresh_token || !session.access_token || !await isAdmin(session.access_token)) redirect("/staff?notice=login");
  for (const item of sessionCookies(session)) jar.set({...item,...staffCookie});
  jar.set(pendingEmailCookie,"",{...staffCookie,maxAge:0});
  redirect("/staff");
}
export async function signOut() {
  const jar=await cookies();
  const token=jar.get(accessCookie)?.value;
  for (const name of [accessCookie,refreshCookie,pendingEmailCookie]) jar.set(name,"",{...staffCookie,maxAge:0});
  if (token) await api("/auth/v1/logout?scope=local", token,{method:"POST"}).catch(()=>null);
  redirect("/staff");
}
export async function saveFollowUp(form:FormData) {
  const token=await staffToken();
  if (!token) redirect("/staff?notice=expired");
  const id=String(form.get("reference"));
  const status=String(form.get("status"));
  const note=String(form.get("note")||"").trim();
  const revision=Number(form.get("revision"));
  if (!/^[a-f\d-]{36}$/i.test(id)||!statuses.includes(status)||note.length>4000||!Number.isSafeInteger(revision)||revision<0) redirect("/staff?notice=invalid");
  const res=await api("/rest/v1/website_enquiries?select=reference&reference=eq."+id+"&revision=eq."+revision,token,{
    method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({follow_up_status:status,staff_note:note,revision:revision+1}),
  });
  const saved=res.ok && (await res.json()).length===1;
  revalidatePath("/staff");
  redirect("/staff?notice="+(saved?"saved":"conflict"));
}
