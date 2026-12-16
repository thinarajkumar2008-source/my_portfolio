import nodemailer from 'nodemailer';

function escapeHtml(text = '') {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTransporter() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!user || !pass) {
    return null;
  }

  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT) || 465;

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

/**
 * Sends an optional email notification when a new visitor contact message is saved.
 * Gracefully no-ops if SMTP_USER / SMTP_PASS are not configured.
 */
export async function sendContactNotification({
  name,
  email,
  subject,
  message,
  createdAt,
}) {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: 'smtp-not-configured' };
  }

  const recipient =
    process.env.NOTIFY_EMAIL?.trim() || process.env.SMTP_USER?.trim();
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');
  const timestamp = new Date(createdAt || Date.now()).toLocaleString();

  await transporter.sendMail({
    from: `"THINA.DEV Portfolio" <${process.env.SMTP_USER.trim()}>`,
    to: recipient,
    replyTo: email,
    subject: `[THINA.DEV] New Message: ${subject}`,
    text: [
      'New contact message received on THINA.DEV',
      `Name: ${name}`,
      `Email: ${email}`,
      `Subject: ${subject}`,
      `Time: ${timestamp}`,
      '',
      message,
    ].join('\n'),
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#0F2238;color:#FFFFFF;padding:24px;border-radius:12px;">
        <h2 style="margin:0 0 8px;color:#C9A24D;">THINA.DEV — New Visitor Message</h2>
        <p style="margin:0 0 16px;font-size:13px;color:#cbd5e1;">Received on ${escapeHtml(timestamp)}</p>
        <div style="background:#17324A;padding:16px;border-radius:8px;border:1px solid rgba(201,162,77,0.35);">
          <p style="margin:0 0 8px;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin:0 0 8px;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin:0 0 12px;"><strong>Subject:</strong> ${safeSubject}</p>
          <p style="margin:0;line-height:1.6;">${safeMessage}</p>
        </div>
      </div>
    `,
  });

  return { sent: true };
}
