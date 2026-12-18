/** Field rules for the demo form. Used in the browser and again on the server. */

export const demoFields = ["name", "company", "email", "phone", "drivers", "message"] as const;
export type DemoField = (typeof demoFields)[number];
export type DemoValues = Record<DemoField, string>;
export type DemoErrors = Partial<Record<DemoField, "required" | "invalid">>;

export const requiredFields: readonly DemoField[] = ["name", "company", "email", "phone", "drivers"];

const MAX: Record<DemoField, number> = { name: 120, company: 160, email: 254, phone: 30, drivers: 20, message: 2000 };

/** The choices for the number of drivers. The texts next to them are in the content files. */
export const driverCounts = ["1-9", "10-24", "25-49", "50-99", "100-150", "151+"];

export const emptyDemo: DemoValues = { name: "", company: "", email: "", phone: "", drivers: "", message: "" };

export function readDemo(form: FormData): DemoValues {
  const values = { ...emptyDemo };
  for (const field of demoFields) {
    const value = form.get(field);
    if (typeof value === "string") values[field] = value.trim();
  }
  return values;
}

export function validateDemo(values: DemoValues): DemoErrors {
  const errors: DemoErrors = {};
  for (const field of demoFields) {
    if (!values[field]) {
      if (requiredFields.includes(field)) errors[field] = "required";
    } else if (values[field].length > MAX[field]) {
      errors[field] = "invalid";
    }
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "invalid";
  if (values.phone) {
    const digits = values.phone.replace(/\D/g, "").length;
    if (!/^[+\d][\d\s()\-.]*$/.test(values.phone) || digits < 9 || digits > 15) errors.phone = "invalid";
  }
  if (values.drivers && !driverCounts.includes(values.drivers)) errors.drivers = "invalid";
  return errors;
}
