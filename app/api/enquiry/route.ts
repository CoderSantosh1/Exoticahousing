import { NextResponse } from "next/server";
import { readEnquiry, validateEnquiry } from "@/lib/validation";
import type { EnquiryField, FormResponse } from "@/lib/types";

/**
 * Receives enquiry forms (contact section, contact page, lead popup).
 * Uses the same rules as the browser (lib/validation.ts).
 * Set LEAD_FORWARD_URL in the server environment to forward each lead to your CRM / mail script
 * (for example the existing PHP handler). Without it, leads are only logged on the server.
 */
export async function POST(req: Request) {
  const fd = await req.formData().catch(() => null);
  if (!fd) return json({ status: "error", message: "The form couldn't be read. Refresh the page and try again." }, 400);
  if (String(fd.get("website") || "")) return json({ status: "success" }); // honeypot: silently accept bots

  // home page "Security Check: What is 17 + 9 ?" (same question as the old site)
  if (fd.has("math_captcha") && String(fd.get("math_captcha")).trim() !== "26") {
    return json({ status: "error", message: "The security check answer is wrong. Try again." }, 422);
  }

  const values = readEnquiry(fd);
  const errors = validateEnquiry(values);
  if (fd.get("form") === "landing") delete errors.agreement; // the landing page's short forms have no checkbox
  const first = Object.values(errors)[0];
  if (first) return json({ status: "error", errors, message: first }, 422);

  const lead = {
    name: values.name,
    phone: values.phone,
    email: values.email,
    message: values.message,
    pageurl: String(fd.get("pageurl") || "").slice(0, 500),
    agreement: values.agreement ? "yes" : "no",
    source: "website",
  };
  const target = process.env.LEAD_FORWARD_URL;
  if (target) {
    try {
      const r = await fetch(target, { method: "POST", body: new URLSearchParams(lead), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error(`Forward failed: ${r.status}`);
    } catch (err) {
      console.error("[enquiry] forward error", err);
      return json({ status: "error", message: "Your enquiry wasn't sent. Try again, or call 8010137137." }, 502);
    }
  } else {
    console.log("[enquiry]", JSON.stringify(lead));
  }
  return json({ status: "success" });
}

function json(body: FormResponse<EnquiryField>, status = 200) {
  return NextResponse.json(body, { status });
}
