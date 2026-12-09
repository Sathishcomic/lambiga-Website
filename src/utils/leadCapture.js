const WHATSAPP_NUMBER = '917305745741';

export function createWhatsAppUrl(fields, formType) {
  const message = [
    `New Lambiga ${formType}`,
    ...Object.entries(fields)
      .filter(([key, value]) => key !== 'website' && key !== 'formType' && value)
      .map(([label, value]) => `${label}: ${value}`)
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export async function sendLeadToSheet(fields) {
  const endpoint = import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL?.trim();
  if (!endpoint) {
    throw new Error('Google Sheets is not configured. Add the deployed Apps Script URL to .env.local.');
  }
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(endpoint)) {
    throw new Error('The Google Sheets web app URL is invalid. Use the deployed Apps Script URL ending in /exec.');
  }

  const body = new URLSearchParams(fields);
  await fetch(endpoint, {method: 'POST', mode: 'no-cors', body});
}
