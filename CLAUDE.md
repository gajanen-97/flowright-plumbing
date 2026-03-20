# FlowRight Plumbing — Full-Stack Application

## Project Overview
FlowRight Plumbing is a Western Sydney emergency plumbing business website. This is a full-stack application built with React (frontend) and Express (backend), featuring a 5-step quote request form with email delivery via Resend.

**Business:** FlowRight Plumbing
**Phone:** 0412 555 789
**Email:** info@flowrightplumbing.com.au
**Licence:** NSW #267891
**ABN:** 45 678 901 234
**USP:** 24/7 emergency callouts, 60-minute response guarantee

---

## Tech Stack
- **Frontend:** React 18 + Vite + React Router v6 + Tailwind CSS v3
- **Backend:** Express.js (port 3001)
- **Email:** Resend API (`resend` npm package)
- **Dev runner:** `concurrently` (runs both client and server together)

---

## Directory Structure
```
Gaja_Plumbing_Site/
├── client/                        # React frontend (Vite)
│   ├── src/
│   │   ├── main.jsx               # React entry point
│   │   ├── App.jsx                # Router setup
│   │   ├── index.css              # Tailwind directives
│   │   ├── data/
│   │   │   └── mockData.js        # All business data (services, team, reviews etc.)
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   │   ├── Layout.jsx     # Wrapper: Banner + Header + Outlet + Footer
│   │   │   │   ├── EmergencyBanner.jsx
│   │   │   │   ├── Header.jsx     # Responsive nav with hamburger
│   │   │   │   └── Footer.jsx
│   │   │   ├── UI/
│   │   │   │   ├── TrustBar.jsx
│   │   │   │   ├── ServiceCard.jsx
│   │   │   │   └── TestimonialCard.jsx
│   │   │   └── Forms/
│   │   │       └── MultiStepQuoteForm.jsx  # 5-step form
│   │   └── pages/
│   │       ├── Home.jsx
│   │       ├── Services.jsx
│   │       ├── Emergency.jsx
│   │       ├── ServiceAreaChecker.jsx
│   │       ├── Contact.jsx
│   │       └── About.jsx
│   ├── index.html
│   ├── vite.config.js             # Includes proxy to :3001
│   ├── tailwind.config.js         # Custom colours, animations
│   ├── postcss.config.js
│   └── package.json
├── server/
│   ├── index.js                   # Express server, Resend email endpoints
│   ├── .env                       # RESEND_API_KEY (not committed)
│   └── package.json
├── package.json                   # Root — concurrently dev script
├── .gitignore
└── CLAUDE.md                      # This file
```

---

## Setup Instructions

### 1. Install all dependencies
```bash
npm run install:all
```

### 2. Configure environment variables
Create `server/.env`:
```
RESEND_API_KEY=re_your_api_key_here
PORT=3001
```

### 3. Run in development
```bash
npm run dev
```
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

---

## Environment Variables

| Variable | Location | Description |
|---|---|---|
| `RESEND_API_KEY` | `server/.env` | Resend API key for sending emails |
| `PORT` | `server/.env` | Server port (default 3001) |

---

## Resend Email Setup

1. Create account at [resend.com](https://resend.com)
2. Go to **API Keys** → Create a new key
3. Copy the key into `server/.env` as `RESEND_API_KEY`
4. **Development**: Use `from: "FlowRight Plumbing <onboarding@resend.dev>"` — this only delivers to the Resend account owner's email
5. **Production**: Verify your domain at Resend → Domains, then change `from` to `info@flowrightplumbing.com.au`

---

## API Endpoints

### `POST /api/send-quote`
Sends a quote request. Body:
```json
{
  "service": "blocked-drains",
  "urgency": "urgent",
  "description": "Blocked kitchen sink",
  "name": "John Smith",
  "email": "john@example.com",
  "phone": "0412 000 000",
  "suburb": "Parramatta",
  "postcode": "2150",
  "photoCount": 2
}
```
- Sends notification to `info@flowrightplumbing.com.au`
- Sends confirmation to customer email

### `POST /api/send-contact`
General enquiry. Body: `{ name, email, phone, message }`

---

## Design System

| Token | Value | Use |
|---|---|---|
| `primary` | `#1e3a5f` | Nav, headings, primary elements |
| `primary-dark` | `#152b47` | Hover states, hero gradient |
| `cta` | `#f47920` | CTAs, emergency elements, accents |
| `cta-dark` | `#d4621a` | CTA hover states |

- **Australian English** throughout (colour, licence, organisation)
- **All phone numbers** must use `<a href="tel:0412555789">` click-to-call links
- **Mobile-first** responsive design

---

## Extending the Site

### Adding a new service
Edit `client/src/data/mockData.js` — add to the `services` array. The Services page and Home page both map over this array automatically.

### Adding a new page
1. Create `client/src/pages/NewPage.jsx`
2. Add route in `client/src/App.jsx`
3. Add nav link in `client/src/components/Layout/Header.jsx`

### Changing business details
All business info is centralised in `client/src/data/mockData.js` under `businessInfo`.

---

## Key Business Data
- Callout fees: Standard $120 / After-hours $180 / Public holiday $240 (first 30 min, parts separate, GST included)
- 15 years in business (founded 2010)
- 4.8 Google rating
- 60-minute response guarantee across Western Sydney
- Service areas: Parramatta, Penrith, Blacktown, Liverpool, and 16 more Western Sydney suburbs
