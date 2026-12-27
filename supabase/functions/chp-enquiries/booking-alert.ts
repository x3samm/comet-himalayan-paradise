// Booking alerts go to the owner's inbox independently of the public contact link.
const bookingInbox = "himalayan.paradise@gmail.com";
const apiKey = Deno.env.get("RESEND_API_KEY")?.trim();
const sender = Deno.env.get("CHP_BOOKING_FROM")?.trim();

// Report missing settings at startup without logging credentials or customer data.
if (!apiKey || !sender) {
  console.warn("Booking alert configuration missing",
    !apiKey ? "RESEND_API_KEY" : "", !sender ? "CHP_BOOKING_FROM" : "");
}

export async function bookingAlert(reference: string, type: "homestay" | "plot") {
  if (!apiKey || !sender) {
    console.error("Booking alert unavailable", type, reference);
    return;
  }
  // Keep customer details in the access-controlled panel.
  const body = JSON.stringify({
    from: sender,
    to: [bookingInbox],
    subject: "CHP · New " + type + " request",
    text: "A new " + type + " request is ready for review.\n\nReference: " + reference +
      "\nOpen the staff panel: https://www.thehimalayancamp.com/staff",
  });
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + apiKey,
          "Content-Type": "application/json",
          "Idempotency-Key": "chp-booking/" + reference,
        },
        body,
        signal: AbortSignal.timeout(5000),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && typeof result?.id === "string" && result.id) {
        console.info("Booking alert accepted", type, reference, result.id);
        return;
      }
      if (!response.ok && response.status < 500 && response.status !== 429 &&
          response.status !== 408 && result?.name !== "concurrent_idempotent_requests") {
        console.error("Booking alert rejected", type, reference, response.status);
        return;
      }
    } catch {
      // Retry transient failures with the same message key.
    }
    if (attempt < 2) await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
  }
  console.error("Booking alert failed after retries", type, reference);
}
