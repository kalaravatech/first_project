# kalaravaTech

Virtual tech, real solutions.

Full-stack website for **kalaravaTech**, a virtual (remote-first) software solutions company.

- `/client` — React + Vite frontend (React Router, plain CSS)
- `/server` — Node.js + Express API (contact form endpoint)

## Requirements

- Node.js 18+ and npm

## Install

From the project root, install dependencies for both apps:

```bash
npm run install:all
```

(This runs `npm install` inside both `server/` and `client/`.)

## Configure the server (optional)

Copy the example environment file and fill in real values if you want the contact form to send
email via Nodemailer:

```bash
cp server/.env.example server/.env
```

If `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` are not set, contact form submissions are instead
appended to `server/data/messages.json` — no email service required to run the app locally.

## Run locally (development)

From the project root:

```bash
npm run dev
```

This starts both servers concurrently:

- Client (Vite): http://localhost:5173
- Server (Express API): http://localhost:4000

The Vite dev server proxies `/api/*` requests to the Express server, so the contact form works
out of the box in development.

You can also run each app individually:

```bash
npm run client   # just the React app
npm run server   # just the Express API
```

## Build for production

```bash
npm run build
```

This builds the client into `client/dist`. Serve that folder with any static host, and run the
API separately with:

```bash
npm start
```

(Point the client at the deployed API URL and update `CLIENT_ORIGIN` in `server/.env` to your
deployed client URL for CORS.)

## Project structure

```
kalaravaTech/
├── client/               React app (Vite)
│   └── src/
│       ├── components/   Navbar, Footer, ServiceCard
│       ├── pages/        Home, About, Services, Contact
│       └── data/         Services content
├── server/               Express API
│   ├── routes/contact.js POST /api/contact
│   ├── lib/mailer.js     Nodemailer helper
│   └── data/messages.json  Fallback storage when email isn't configured
└── package.json          Root scripts (install:all, dev, build, start)
```

## API

### `POST /api/contact`

Body:

```json
{ "name": "Jane Doe", "email": "jane@example.com", "message": "Hello!" }
```

Responses:

- `200 { "success": true }` on success
- `400 { "success": false, "errors": { "field": "message" } }` on validation failure
- `500 { "success": false, "errors": { "form": "message" } }` on server/email error
# first_project
# first_project
