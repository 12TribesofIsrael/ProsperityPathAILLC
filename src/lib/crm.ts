// Client-side CRM lead push — sends a lead into the BMB LeadStack CRM hosted form.
//
// theprosperitypathai.com is a static SPA (no backend), so this runs in the browser.
// The hosted-form endpoint is public (CORS *) and needs no API key — the form id is
// the capability — so a browser fetch is safe. Posting here creates the contact and
// the pipeline deal in the Prosperity Path sub-account and fires its instant-response
// automation (welcome email to the lead + owner notification).
//
// The call is AWAITED and its result returned. The CRM turns away junk with a 400
// (bad email, keyboard-mash name); if we navigated to /thank-you without waiting, a
// rejected lead would see "success" and nobody would ever know it was dropped.

const CRM_FORM_URL =
  "https://bmb-crm.vercel.app/api/forms/1f8CVi41rQ4uNUOtiBlb/submit";

export interface CrmLead {
  name?: string;
  email?: string;
  phone?: string;
  /** Free text that lands as the first note on the contact. */
  message?: string;
  /** Honeypot value — always empty for a real visitor. */
  hp?: string;
}

export interface CrmResult {
  ok: boolean;
  /** Human-readable reason, safe to show the visitor. */
  error?: string;
}

const ATTRIBUTION_PARAMS: Record<string, string> = {
  utm_source: "utmSource",
  utm_medium: "utmMedium",
  utm_campaign: "utmCampaign",
  utm_content: "utmContent",
  utm_term: "utmTerm",
  fbclid: "fbclid",
  gclid: "gclid",
};

/** Where the visitor came from, so a paid click is still traceable in the CRM. */
function readAttribution(): Record<string, string> {
  const out: Record<string, string> = {};
  try {
    // HashRouter: a tagged link may carry its query before or after the "#".
    const hashQuery = window.location.hash.includes("?")
      ? window.location.hash.slice(window.location.hash.indexOf("?"))
      : "";
    for (const source of [window.location.search, hashQuery]) {
      const params = new URLSearchParams(source);
      for (const [param, key] of Object.entries(ATTRIBUTION_PARAMS)) {
        const value = params.get(param);
        if (value && !out[key]) out[key] = value;
      }
    }
    out.landingPage = window.location.href.slice(0, 500);
    if (document.referrer) out.referrer = document.referrer.slice(0, 500);
  } catch {
    // Attribution is a nice-to-have; never let it block a lead.
  }
  return out;
}

const GENERIC_ERROR =
  "We couldn't send your information just now. Please try again in a moment.";

export async function pushLeadToCrm(lead: CrmLead): Promise<CrmResult> {
  const email = (lead.email ?? "").trim().toLowerCase();
  const name = (lead.name ?? "").trim() || email;
  if (!name || !email) {
    return { ok: false, error: "Please enter your name and email address." };
  }

  const values: Record<string, string> = { name, email };
  const phone = (lead.phone ?? "").trim();
  if (phone) values.phone = phone;
  const message = (lead.message ?? "").trim();
  if (message) values.message = message;

  try {
    const res = await fetch(CRM_FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        values,
        attribution: readAttribution(),
        hp: lead.hp ?? "",
      }),
    });
    if (res.ok) return { ok: true };

    let serverError = "";
    try {
      const data = (await res.json()) as { error?: string };
      serverError = data?.error ?? "";
    } catch {
      // Non-JSON error body — fall through to the generic message.
    }
    console.error("[crm] lead push rejected", res.status, serverError);
    // A 400 is the CRM asking the visitor to fix their entry; show its wording.
    return { ok: false, error: res.status === 400 && serverError ? serverError : GENERIC_ERROR };
  } catch (err) {
    console.error("[crm] lead push failed", err);
    return { ok: false, error: GENERIC_ERROR };
  }
}

interface FormStepLike {
  fields: Array<{
    name: string;
    label: string;
    type: string;
    options?: Array<{ value: string; label: string }>;
  }>;
}

/**
 * Turn the multi-step form's answers into a CrmLead. Name, email and phone map to
 * their own CRM fields; every other answer (goal, score range, service interest,
 * referral source, consent) is written out in plain words as the contact's first note.
 */
export function leadFromForm(
  steps: FormStepLike[],
  formData: Record<string, string>,
): CrmLead {
  const lines: string[] = [];
  for (const step of steps) {
    for (const field of step.fields) {
      if (["name", "email", "phone", "hp"].includes(field.name)) continue;
      const raw = (formData[field.name] ?? "").trim();
      if (!raw) continue;
      const shown =
        field.type === "checkbox"
          ? "Yes"
          : field.options?.find((o) => o.value === raw)?.label ?? raw;
      lines.push(`${field.label.replace(/:$/, "")}: ${shown}`);
    }
  }
  return {
    name: formData.name,
    email: formData.email,
    phone: formData.phone,
    message: lines.join("\n"),
    hp: formData.hp,
  };
}
