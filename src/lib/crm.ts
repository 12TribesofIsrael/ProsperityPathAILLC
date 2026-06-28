// Client-side CRM lead push — sends a lead into the BMB LeadStack CRM hosted form.
//
// theprosperitypathai.com is a static SPA (no backend), so this runs in the browser.
// The hosted-form endpoint is public (CORS *) and needs no API key — the form id is
// the capability — so a browser fetch is safe. Posting here fires the CRM's
// Speed-to-Lead automation (instant welcome email to the lead + owner notification)
// and creates the contact + pipeline deal in the Prosperity Path sub-account.
//
// Fire-and-forget: never throws, never blocks the UI. `keepalive` lets the request
// finish even though the page navigates to /thank-you right after submit.

const CRM_FORM_URL =
  "https://bmb-crm.vercel.app/api/forms/1f8CVi41rQ4uNUOtiBlb/submit";

export interface CrmLead {
  name?: string;
  email?: string;
  phone?: string;
}

export async function pushLeadToCrm(lead: CrmLead): Promise<void> {
  const email = (lead.email ?? "").trim().toLowerCase();
  const name = (lead.name ?? "").trim() || email;
  if (!name || !email) return; // the form requires both name + email

  const values: Record<string, string> = { name, email };
  const phone = (lead.phone ?? "").trim();
  if (phone) values.phone = phone;

  try {
    await fetch(CRM_FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ values }),
      keepalive: true,
    });
  } catch (err) {
    console.error("[crm] lead push failed", err);
  }
}
