export const accessCookie = "chp_staff";
export const refreshCookie = "chp_staff_refresh";
export const pendingEmailCookie = "chp_staff_pending";
export const rememberSeconds = 60 * 60 * 24 * 90;

export const staffCookie = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/staff",
};

export function sessionCookies(session: { access_token: string; refresh_token: string; expires_in: number }) {
  // Drop the access cookie shortly before the JWT expires so the next visit renews it.
  return [
    { name: accessCookie, value: session.access_token, maxAge: Math.max(1, session.expires_in - 60) },
    { name: refreshCookie, value: session.refresh_token, maxAge: rememberSeconds },
  ];
}
