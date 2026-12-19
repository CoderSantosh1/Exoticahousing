export type Errors = Record<string, string>;

/** Same rules and messages as the live site's enquiry forms. */
export function checkLead(data: FormData): Errors {
  const v = (k: string) => String(data.get(k) ?? "").trim();
  const errors: Errors = {};
  const required = "This field is required";
  if (!v("name")) errors.name = required;
  else if (!/^[a-zA-Z\s]+$/.test(v("name"))) errors.name = "Please enter letters only";
  if (!v("phone")) errors.phone = required;
  else if (!/^[6-9]\d{9}$/.test(v("phone"))) errors.phone = "Please enter valid number";
  if (!v("email")) errors.email = required;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) errors.email = "Please enter a valid email address";
  if (!v("agreement")) errors.agreement = "Please accept the agreement";
  return errors;
}

/** Posts a form; returns null on success, otherwise the message to show. */
export async function sendForm(url: string, data: FormData): Promise<string | null> {
  try {
    const res = await fetch(url, { method: "POST", body: data });
    const body = await res.json();
    return body.status === "success" ? null : body.message || "Something went wrong. Please try again.";
  } catch {
    return "Something went wrong. Please try again.";
  }
}
