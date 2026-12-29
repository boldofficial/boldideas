// Server-only: the emails sent when someone enquires through the website.
// Every value from the visitor is HTML-escaped before it goes into a message.

import { resend } from '@/lib/resend';

const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://getboldideas.com';

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function mailConfig() {
  const from = process.env.FROM_EMAIL;
  const team = process.env.ADMIN_EMAIL;
  if (!from || !team) {
    console.warn('[lead-emails] FROM_EMAIL or ADMIN_EMAIL is not set; lead emails are skipped.');
    return null;
  }
  return { from, team };
}

export interface LeadEmail {
  heading: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  interest?: string;
  details: string;
  /** Links the email to the lead in the admin CRM. */
  leadId?: string;
}

/** Tells the team a lead has arrived, with everything needed to reply from the inbox. */
export async function emailTeamAboutLead(lead: LeadEmail) {
  const config = mailConfig();
  if (!config) return;

  const rows = [
    ['Name', lead.name],
    ['Email', lead.email],
    ['Phone / WhatsApp', lead.phone],
    ['Business', lead.company],
    ['Interested in', lead.interest],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `<tr><td style="padding:4px 12px 4px 0;color:#555">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value!)}</strong></td></tr>`)
    .join('');

  const link = lead.leadId ? `${appUrl}/admin/crm/${lead.leadId}` : `${appUrl}/admin/crm`;
  const subjectName = lead.name || lead.email || 'website visitor';

  await resend.emails.send({
    from: config.from,
    to: config.team,
    subject: `${lead.heading}: ${subjectName}`,
    html: `
      <div style="font-family:Arial,sans-serif;color:#072a52;max-width:560px">
        <h2 style="margin:0 0 12px">${escapeHtml(lead.heading)}</h2>
        <table style="border-collapse:collapse;font-size:14px">${rows}</table>
        <pre style="white-space:pre-wrap;font-family:inherit;font-size:14px;background:#f4f4f5;padding:12px;border-left:4px solid #f9ba51">${escapeHtml(lead.details)}</pre>
        <p><a href="${link}" style="color:#072a52;font-weight:bold">Open the lead in the CRM</a></p>
      </div>`,
  });
}

/** Confirms to the visitor that their message arrived and says when to expect a reply. */
export async function emailLeadAcknowledgement(to: string, name: string) {
  const config = mailConfig();
  if (!config) return;

  const firstName = escapeHtml(name.trim().split(/\s+/)[0] || 'there');

  await resend.emails.send({
    from: config.from,
    to,
    subject: 'We have your message | Bold Ideas',
    html: `
      <div style="font-family:Arial,sans-serif;color:#072a52;max-width:560px;font-size:15px;line-height:1.6">
        <p>Hi ${firstName},</p>
        <p>Thanks for getting in touch with Bold Ideas. Your message is with our team and we will reply within one working day.</p>
        <p>If it is urgent, reply to this email and it will reach us directly.</p>
        <p>Bold Ideas<br/><a href="${appUrl}" style="color:#072a52">${appUrl.replace(/^https?:\/\//, '')}</a></p>
      </div>`,
  });
}
