"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { panelRpc } from "./data";
import { isLiveSite } from "@/lib/liveSite";
import { guestFeedback } from "@/lib/guestFeedback";

const cookieOptions = { path: "/staff", httpOnly: true, sameSite: "strict" as const, secure: process.env.NODE_ENV === "production" };

export async function unlock(form: FormData) {
  const code = form.get("code");
  const feedback = form.get("view") === "feedback";
  const retry = feedback ? "/staff?view=feedback&notice=" : "/staff?notice=";
  if (typeof code !== "string" || !code || code.length > 72) redirect(retry + "denied");
  const result = await panelRpc<{ status: string; ticket?: string }>("unlock", { code }).catch(() => null);
  if (!result?.ticket || !/^[a-f0-9]{64}$/.test(result.ticket)) {
    const notice = result?.status === "limited" ? "limited" : result?.status === "denied" ? "denied" : "unavailable";
    redirect(retry + notice);
  }
  (await cookies()).set("chp_panel", result.ticket, { ...cookieOptions, maxAge: 28800 });
  redirect(feedback ? "/staff/feedback" : "/staff");
}

export async function lock() {
  const jar = await cookies();
  const ticket = jar.get("chp_panel")?.value;
  if (ticket) await panelRpc("lock", { ticket });
  jar.set("chp_panel", "", { ...cookieOptions, maxAge: 0 });
  redirect("/staff");
}

export async function moderateFeedback(form: FormData) {
  if (!(await isLiveSite())) redirect("/staff");
  const ticket = (await cookies()).get("chp_panel")?.value;
  if (!ticket) redirect("/staff?view=feedback");
  const requestId = form.get("requestId");
  const operation = form.get("operation");
  const page = Number(form.get("page"));
  const back = "/staff/feedback?page=" + (Number.isSafeInteger(page) && page > 0 && page <= 100000 ? page : 1);
  if (typeof requestId !== "string" || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(requestId) ||
      (operation !== "publish" && operation !== "unpublish")) redirect(back + "&notice=failed");
  let response: Response | null = null;
  try { response = await guestFeedback("moderate", JSON.stringify({ ticket, requestId, publish: operation === "publish" })); } catch { /* Report below. */ }
  if (response?.status === 401) redirect("/staff?view=feedback");
  redirect(back + (response?.ok ? (operation === "publish" ? "&notice=published" : "&notice=unpublished") : "&notice=failed"));
}
