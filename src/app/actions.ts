"use server";

import { emptyDemo, readDemo, validateDemo, type DemoErrors, type DemoValues } from "@/lib/demo-request";

export type DemoState = {
  status: "idle" | "invalid" | "failed" | "sent";
  values: DemoValues;
  errors: DemoErrors;
};

type Request = DemoValues & { language: "nl" | "en" };

/** Sends the request as an email through Resend (https://resend.com). */
async function sendEmail(request: Request, key: string) {
  const to = process.env.DEMO_FORM_TO || "hello@opscargo.ai";
  const from = process.env.DEMO_FORM_FROM || "CargoAI website <website@opscargo.ai>";
  const lines = [
    `Naam: ${request.name}`,
    `Bedrijf: ${request.company}`,
    `E-mail: ${request.email}`,
    `Telefoon: ${request.phone}`,
    `Aantal chauffeurs: ${request.drivers}`,
    `Taal van de site: ${request.language === "en" ? "Engels" : "Nederlands"}`,
    "",
    "Bericht:",
    request.message || "(geen bericht)",
  ];
  // RESEND_API_URL only exists so the form can be tested against a local stand-in.
  const response = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: request.email,
      subject: `Demo-aanvraag: ${request.company} (${request.drivers} chauffeurs)`,
      text: lines.join("\n"),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Resend answered ${response.status}: ${(await response.text()).slice(0, 200)}`);
}

/** Sends the request as JSON to an address of your own, such as a Zapier, Make or n8n webhook. */
async function sendJson(request: Request, endpoint: string) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(process.env.DEMO_FORM_TOKEN ? { Authorization: `Bearer ${process.env.DEMO_FORM_TOKEN}` } : {}),
    },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`status ${response.status}`);
}

/**
 * Checks the request and sends it: by email when RESEND_API_KEY is set, and/or as JSON to DEMO_FORM_ENDPOINT.
 * Only says "sent" when every address that is set accepted it.
 */
export async function requestDemo(_previous: DemoState, form: FormData): Promise<DemoState> {
  const values = readDemo(form);

  // The hidden field is only ever filled in by bots. Act as if it worked, send nothing.
  if (form.get("website")) return { status: "sent", values: emptyDemo, errors: {} };

  const errors = validateDemo(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  const request: Request = { ...values, language: form.get("language") === "en" ? "en" : "nl" };
  const key = process.env.RESEND_API_KEY;
  const endpoint = process.env.DEMO_FORM_ENDPOINT;
  if (!key && !endpoint) {
    console.error("Demo request not sent: set RESEND_API_KEY or DEMO_FORM_ENDPOINT (see .env.example).");
    return { status: "failed", values, errors: {} };
  }

  try {
    if (key) await sendEmail(request, key);
    if (endpoint) await sendJson(request, endpoint);
  } catch (error) {
    console.error("Demo request not sent:", error instanceof Error ? error.message : "unknown error");
    return { status: "failed", values, errors: {} };
  }

  return { status: "sent", values: emptyDemo, errors: {} };
}
