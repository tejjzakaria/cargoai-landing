"use server";

import { emptyDemo, readDemo, validateDemo, type DemoErrors, type DemoValues } from "@/lib/demo-request";

export type DemoState = {
  status: "idle" | "invalid" | "failed" | "sent";
  values: DemoValues;
  errors: DemoErrors;
};

/** Checks the request and sends it as JSON to DEMO_FORM_ENDPOINT. Only says "sent" when that address accepted it. */
export async function requestDemo(_previous: DemoState, form: FormData): Promise<DemoState> {
  const values = readDemo(form);

  // The hidden field is only ever filled in by bots. Act as if it worked, send nothing.
  if (form.get("website")) return { status: "sent", values: emptyDemo, errors: {} };

  const errors = validateDemo(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  const endpoint = process.env.DEMO_FORM_ENDPOINT;
  if (!endpoint) {
    console.error("Demo request not sent: DEMO_FORM_ENDPOINT is not set (see .env.example).");
    return { status: "failed", values, errors: {} };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(process.env.DEMO_FORM_TOKEN ? { Authorization: `Bearer ${process.env.DEMO_FORM_TOKEN}` } : {}),
      },
      body: JSON.stringify({ ...values, language: form.get("language") === "en" ? "en" : "nl" }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`status ${response.status}`);
  } catch (error) {
    console.error("Demo request not sent:", error instanceof Error ? error.message : "unknown error");
    return { status: "failed", values, errors: {} };
  }

  return { status: "sent", values: emptyDemo, errors: {} };
}
