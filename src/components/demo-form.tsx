"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { requestDemo, type DemoState } from "@/app/actions";
import type { Lang } from "@/config/pages";
import { legalLinks, site } from "@/config/site";
import type { Content } from "@/content";
import { demoFields, emptyDemo, readDemo, requiredFields, validateDemo, type DemoErrors, type DemoField } from "@/lib/demo-request";

const initial: DemoState = { status: "idle", values: emptyDemo, errors: {} };

const attributes: Record<DemoField, React.InputHTMLAttributes<HTMLInputElement>> = {
  name: { type: "text", autoComplete: "name" },
  company: { type: "text", autoComplete: "organization" },
  email: { type: "email", autoComplete: "email", inputMode: "email", spellCheck: false },
  phone: { type: "tel", autoComplete: "tel", inputMode: "tel" },
  drivers: {},
  message: {},
};

export function DemoForm({ t, lang }: { t: Content["demo"]; lang: Lang }) {
  const [state, send, pending] = useActionState(requestDemo, initial);
  const [errors, setErrors] = useState<DemoErrors>(state.errors);
  const [attempt, setAttempt] = useState(0);
  const [answered, setAnswered] = useState(state);
  const form = useRef<HTMLFormElement>(null);
  const message = useRef<HTMLDivElement>(null);

  // A new answer from the server replaces what the browser check found.
  if (answered !== state) {
    setAnswered(state);
    setErrors(state.errors);
  }

  // After a failed check: go to the first field with a message.
  useEffect(() => {
    if (attempt > 0 || state.status === "invalid") {
      form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    }
  }, [attempt, state]);

  // After sending: go to the result.
  useEffect(() => {
    if (state.status === "sent" || state.status === "failed") message.current?.focus();
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const found = validateDemo(readDemo(data));
    setErrors(found);
    if (Object.keys(found).length > 0) setAttempt((n) => n + 1);
    else startTransition(() => send(data));
  }

  if (state.status === "sent") {
    return (
      <div ref={message} tabIndex={-1} role="status" className="self-center p-7 sm:p-11">
        <CircleCheck aria-hidden className="size-10 text-bright" />
        <p className="mt-4 text-2xl font-semibold tracking-tight">{t.successTitle}</p>
        <p className="lead mt-2 text-haze">{t.successText}</p>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;
  const control =
    "w-full min-h-13 rounded-xl border border-[#58747e] bg-[#0b2530] px-4 py-2.5 text-white transition-colors hover:border-bright aria-invalid:border-2 aria-invalid:border-danger";

  const describe = (field: DemoField) =>
    [errors[field] && `${field}-error`, field === "message" && "message-hint"].filter(Boolean).join(" ") || undefined;

  const common = (field: DemoField) => ({
    id: field,
    name: field,
    defaultValue: state.values[field],
    required: requiredFields.includes(field),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": describe(field),
  });

  return (
    // action works without JavaScript; with it, onSubmit checks first
    <form
      ref={form}
      action={send}
      onSubmit={onSubmit}
      noValidate
      className="relative p-6 sm:p-9 lg:p-11"
    >
      {state.status === "failed" && !hasErrors && !pending && (
        <div ref={message} tabIndex={-1} role="alert" className="mb-6 flex gap-3 rounded-xl border border-danger/50 bg-[#3a1620] p-4 text-[#ffd9de]">
          <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">{t.failTitle}</p>
            <p>{t.failText}</p>
            {site.contactEmail && (
              <a className="inline-flex min-h-11 items-center font-semibold underline" href={`mailto:${site.contactEmail}`}>
                {site.contactEmail}
              </a>
            )}
          </div>
        </div>
      )}
      <p role="status" className={hasErrors ? "mb-5 font-semibold text-danger" : "sr-only"}>
        {hasErrors ? t.invalidTitle : ""}
      </p>

      <p className="mb-5 text-[0.9375rem] text-haze">{t.requiredNote}</p>

      <div className="grid gap-5 sm:grid-cols-2">
        {demoFields.map((field) => (
          <div key={field} className={field === "drivers" || field === "message" ? "sm:col-span-2" : ""}>
            <label htmlFor={field} className="mb-1.5 block font-semibold">
              {t.fields[field]}
              {requiredFields.includes(field) && <span aria-hidden="true"> *</span>}
            </label>
            {field === "message" && (
              <p id="message-hint" className="-mt-1 mb-2 text-[0.9375rem] text-haze">
                {t.messageHint}
              </p>
            )}
            {field === "drivers" ? (
              <select key={state.values.drivers} {...common(field)} className={`${control} select`}>
                <option value="">{t.driversChoose}</option>
                {t.drivers.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : field === "message" ? (
              <textarea {...common(field)} rows={4} className={control} />
            ) : (
              <input {...common(field)} {...attributes[field]} className={control} />
            )}
            {errors[field] && (
              <p id={`${field}-error`} className="mt-1.5 text-[0.9375rem] font-medium text-danger">
                {t.errors[field][errors[field]]}
              </p>
            )}
          </div>
        ))}
      </div>

      <input type="hidden" name="language" value={lang} />

      {/* Hidden from people; bots fill it in */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">{t.honeypot}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" aria-disabled={pending} className="btn btn-main mt-7 min-h-14 w-full px-8 aria-disabled:opacity-70 sm:w-auto">
        {pending ? t.sending : t.submit}
      </button>
      <p className="mt-4 text-[0.9375rem] text-haze">
        {t.privacyBefore}
        <a href={legalLinks[lang].privacy} className="font-medium text-bright underline underline-offset-2">
          {t.privacyLink}
        </a>
        {t.privacyAfter}
      </p>
    </form>
  );
}
