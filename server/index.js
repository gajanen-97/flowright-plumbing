const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const { Resend } = require('resend');

const app = express();
const port = process.env.PORT || 3001;
const resend = new Resend(process.env.RESEND_API_KEY);

// Allow localhost in dev; in production the frontend is served from this same server
const isProduction = process.env.NODE_ENV === 'production';
app.use(cors({ origin: isProduction ? false : /^http:\/\/localhost(:\d+)?$/ }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve built React app in production
if (isProduction) {
  const clientDist = path.join(__dirname, '../client/dist');
  app.use(express.static(clientDist));
}

const FROM_ADDRESS = 'FlowRight Plumbing <onboarding@resend.dev>';
// In dev: use your own email (Resend only delivers to account owner until domain is verified)
// In production: change this to 'info@flowrightplumbing.com.au' after verifying your domain
const BUSINESS_EMAIL = 'gaja.mustardai@gmail.com';
const BUSINESS_PHONE = '0412 555 789';

const urgencyLabels = {
  emergency: 'Emergency — ASAP',
  urgent: 'Urgent — within 48 hours',
  routine: 'Routine',
};

const serviceLabels = {
  'emergency-plumbing': 'Emergency Plumbing',
  'blocked-drains': 'Blocked Drains',
  'hot-water': 'Hot Water Systems',
  'gas-fitting': 'Gas Fitting',
  'bathroom-renovations': 'Bathroom Renovations',
  'general-maintenance': 'General Maintenance',
  other: 'Other / Not Sure',
};

const getTimeframe = (urgency) => {
  const map = {
    emergency: "We'll call you back within 15 minutes. For the fastest response, call 0412 555 789 now.",
    urgent: "We'll be in touch within 2–4 hours to confirm a booking.",
    routine: "We'll get back to you within 1–2 business days with a quote.",
  };
  return map[urgency] || "We'll be in touch shortly.";
};

// Business notification email HTML
function buildBusinessEmail(data) {
  const now = new Date().toLocaleString('en-AU', { timeZone: 'Australia/Sydney' });
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="background: #1e3a5f; padding: 20px; text-align: center;">
        <h1 style="color: #f47920; margin: 0; font-size: 24px;">New Quote Request</h1>
        <p style="color: #fff; margin: 8px 0 0;">${serviceLabels[data.service] || data.service} — ${urgencyLabels[data.urgency] || data.urgency}</p>
      </div>
      <div style="padding: 24px; background: #f9f9f9;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 35%; border-bottom: 1px solid #e5e7eb;">Customer Name</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${data.name}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #e5e7eb;">Phone</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;"><a href="tel:${data.phone}" style="color: #f47920;">${data.phone}</a></td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #e5e7eb;">Email</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${data.email || 'Not provided'}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #e5e7eb;">Location</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${data.suburb}${data.postcode ? ` ${data.postcode}` : ''}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #e5e7eb;">Service</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${serviceLabels[data.service] || data.service}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #e5e7eb;">Urgency</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb; color: ${data.urgency === 'emergency' ? '#dc2626' : '#333'};">${urgencyLabels[data.urgency] || data.urgency}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; border-bottom: 1px solid #e5e7eb;">Photos</td><td style="padding: 8px 0; border-bottom: 1px solid #e5e7eb;">${data.photoCount > 0 ? `${data.photoCount} photo(s) attached` : 'None'}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Description</td><td style="padding: 8px 0;">${data.description || 'None provided'}</td></tr>
        </table>
        <p style="margin-top: 20px; color: #666; font-size: 12px;">Submitted: ${now} AEST</p>
      </div>
    </div>
  `;
}

// Customer confirmation email HTML
function buildCustomerEmail(data) {
  const timeframe = getTimeframe(data.urgency);
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
      <div style="background: #1e3a5f; padding: 24px; text-align: center;">
        <h1 style="color: #fff; margin: 0 0 8px; font-size: 28px;">FlowRight Plumbing</h1>
        <p style="color: #f47920; margin: 0; font-size: 16px;">Western Sydney's Emergency Plumber</p>
      </div>
      <div style="padding: 32px 24px; background: #fff;">
        <h2 style="color: #1e3a5f; margin: 0 0 16px;">Thanks for your quote request, ${data.name.split(' ')[0]}!</h2>
        <p style="margin: 0 0 16px; line-height: 1.6;">${timeframe}</p>
        <div style="background: #f0f4f8; border-left: 4px solid #f47920; padding: 16px; margin: 24px 0; border-radius: 4px;">
          <p style="margin: 0; font-weight: bold; color: #1e3a5f;">Your Request Summary</p>
          <p style="margin: 8px 0 0;">Service: ${serviceLabels[data.service] || data.service}</p>
          <p style="margin: 4px 0 0;">Location: ${data.suburb}</p>
        </div>
        ${data.urgency === 'emergency' ? `
          <div style="background: #fef2f2; border: 2px solid #dc2626; padding: 16px; margin: 24px 0; border-radius: 4px; text-align: center;">
            <p style="margin: 0; font-weight: bold; color: #dc2626; font-size: 16px;">For immediate assistance:</p>
            <a href="tel:0412555789" style="display: block; font-size: 24px; font-weight: bold; color: #dc2626; text-decoration: none; margin-top: 8px;">${BUSINESS_PHONE}</a>
            <p style="margin: 8px 0 0; color: #666; font-size: 14px;">Available 24/7 — We Answer Every Call</p>
          </div>
        ` : ''}
        <p style="margin: 24px 0 0; color: #666; font-size: 14px;">
          Questions? Call us anytime: <a href="tel:0412555789" style="color: #f47920;">${BUSINESS_PHONE}</a><br>
          Or email: <a href="mailto:${BUSINESS_EMAIL}" style="color: #f47920;">${BUSINESS_EMAIL}</a>
        </p>
      </div>
      <div style="background: #1e3a5f; padding: 16px; text-align: center;">
        <p style="color: #9ca3af; margin: 0; font-size: 12px;">FlowRight Plumbing | NSW Licence #267891 | ABN: 45 678 901 234</p>
        <p style="color: #9ca3af; margin: 4px 0 0; font-size: 12px;">Serving Western Sydney 24/7</p>
      </div>
    </div>
  `;
}

// POST /api/send-quote
app.post('/api/send-quote', async (req, res) => {
  try {
    console.log('Received body:', JSON.stringify(req.body, null, 2));

    const body = req.body || {};
    const { service, urgency, description, name, email, phone, suburb, postcode, photoCount } = body;

    if (!name || !phone || !suburb || !service || !urgency) {
      console.log('Missing fields:', { name, phone, suburb, service, urgency });
      return res.status(400).json({ success: false, error: 'Missing required fields.' });
    }

    const serviceLabel = serviceLabels[service] || service;
    const urgencyLabel = urgencyLabels[urgency] || urgency;

    // Send business notification
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: BUSINESS_EMAIL,
      subject: `New Quote Request — ${serviceLabel} (${urgencyLabel})`,
      html: buildBusinessEmail({ service, urgency, description, name, email, phone, suburb, postcode, photoCount: photoCount || 0 }),
    });

    // Send customer confirmation
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: BUSINESS_EMAIL,
      subject: "We've received your quote request — FlowRight Plumbing",
      html: buildCustomerEmail({ service, urgency, name, suburb }),
    });

    res.json({ success: true, message: 'Quote request received.' });
  } catch (err) {
    console.error('Route error:', err);
    res.status(500).json({ success: false, error: err?.message || String(err) });
  }
});

// POST /api/send-contact
app.post('/api/send-contact', async (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !message) {
    return res.status(400).json({ success: false, error: 'Name and message are required.' });
  }

  try {
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: BUSINESS_EMAIL,
      subject: `Website Enquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #1e3a5f; padding: 20px;">
            <h2 style="color: #fff; margin: 0;">New Website Enquiry</h2>
          </div>
          <div style="padding: 24px; background: #f9f9f9;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email || 'Not provided'}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Message:</strong></p>
            <p style="background: #fff; padding: 12px; border-radius: 4px;">${message}</p>
          </div>
        </div>
      `,
    });

    res.json({ success: true, message: 'Enquiry received.' });
  } catch (err) {
    console.error('Resend error:', err);
    res.status(500).json({ success: false, error: 'Failed to send message.' });
  }
});

// React Router catch-all — must be after all API routes
if (isProduction) {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

app.listen(port, () => {
  console.log(`FlowRight server running on http://localhost:${port}`);
});
