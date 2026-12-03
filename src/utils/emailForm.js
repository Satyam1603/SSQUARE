/**
 * Builds a pre-filled subject and body draft template for email inquiries.
 */
export function buildInquiryDraft(firmName, fields = {}) {
  const service = fields.service || 'Tax, GST & Financial Advisory';
  const name = fields.name?.trim() || '[Your Full Name]';
  const phone = fields.phone?.trim() || '[Your Mobile Number]';
  const email = fields.email?.trim() || '[Your Email Address]';
  const message = fields.message?.trim() || '[Please describe your requirement or query here]';

  const subject = `Inquiry for ${service} - ${firmName}`;
  const body =
    `Dear ${firmName} Team,\n\n` +
    `I would like to inquire about: ${service}\n\n` +
    `My Contact Details:\n` +
    `- Full Name: ${name}\n` +
    `- Mobile Number: ${phone}\n` +
    `- Email: ${email}\n\n` +
    `Query / Requirements:\n${message}\n\n` +
    `Best regards,\n${name}`;

  return { subject, body };
}

/**
 * Returns a Gmail Web Compose URL pre-filled with To, Subject, and Draft Body.
 */
export function buildGmailComposeUrl(toEmail, subject, body) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: toEmail,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/**
 * Returns a mailto: URL pre-filled with Subject and Draft Body.
 */
export function buildMailtoUrl(toEmail, subject, body) {
  return `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Submits a form directly via FormSubmit AJAX so the submission is emailed
 * to recipientEmail without opening a mail app or leaving the page.
 */
export async function submitFormToEmail(recipientEmail, subject, fields) {
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...fields,
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...(fields.email ? { _replyto: fields.email } : {}),
    }),
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    // Ignore non-JSON bodies and rely on response.ok
  }

  const failed = !response.ok || data?.success === false || data?.success === 'false';
  if (failed) {
    throw new Error(data?.message || `Submission failed with status ${response.status}`);
  }

  return data;
}
