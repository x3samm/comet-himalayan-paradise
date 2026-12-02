import { NextRequest, NextResponse } from "next/server";
import { projectUrl, anonKey } from "@/lib/chpSupabase";
import { accessCookie, refreshCookie, sessionCookies, staffCookie } from "@/lib/staffSession";

export async function proxy(request: NextRequest) {
  const refresh = request.cookies.get(refreshCookie)?.value;
  if (!refresh || request.cookies.has(accessCookie)) return NextResponse.next();
  let result: Response;
  try {
    result = await fetch(projectUrl + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: anonKey, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refresh }),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });
  } catch {
    return new NextResponse("Staff login is temporarily unavailable. Please refresh to retry.", {status:503, headers:{"Cache-Control":"no-store"}});
  }
  if (!result.ok) {
    if (result.status !== 400 && result.status !== 401 && result.status !== 403)
      return new NextResponse("Please refresh to retry your staff session.", {status:503, headers:{"Cache-Control":"no-store"}});
    const response = NextResponse.next();
    response.cookies.set(refreshCookie, "", {...staffCookie,maxAge:0});
    return response;
  }
  const renewed = sessionCookies(await result.json());
  for (const item of renewed) request.cookies.set(item.name, item.value);
  const response = NextResponse.next({request:{headers:request.headers}});
  for (const item of renewed) response.cookies.set({...item,...staffCookie});
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
export const config = { matcher: "/staff/:path*" };
