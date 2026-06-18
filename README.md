# E Earn Hub - GitHub Safe Static Demo

This is a static front-end demo of an online course/community website.

## Features

- Modern home page
- Course listing
- Customer registration demo
- Customer login demo
- Locked/unlocked video preview logic
- WhatsApp payment request flow
- Admin panel demo
- Course and video management demo
- Payment approval demo
- Customer dashboard
- Reports page
- Mobile responsive design

## Important Notice

This version is safe for GitHub Pages as a **front-end demo only**.

It does not use a real database, server, or protected video storage. Data is saved only in the browser using `localStorage`.

Do not use this static version as a real paid-course platform because JavaScript code and demo data are visible in the browser.

For a real client project, use a backend system such as PHP + MySQL, Laravel, Node.js, or another secure server-side stack.

## Demo Accounts

Optional local testing accounts are included in `assets/js/app.js`:

- Admin: `admin@example.com`
- Customer: `customer@example.com`
- Password: `ChangeMe123`

Change or remove these before presenting to a real client.

## WhatsApp Number

The WhatsApp number is set as a placeholder in:

```js
const WHATSAPP_NUMBER = "947XXXXXXXX";
```

Replace it with your business number before real use.

Use country code without the `+` sign.

Example:

```js
const WHATSAPP_NUMBER = "94771234567";
```

## How to Publish on GitHub Pages

1. Create a new GitHub repository.
2. Upload all project files.
3. Go to **Settings**.
4. Go to **Pages**.
5. Select branch: `main`.
6. Select folder: `/root`.
7. Save.
8. GitHub will give you a public website link.

## Security Reminder

GitHub Pages is static hosting. It cannot securely protect paid videos, passwords, or admin actions.

Use this project as a portfolio/demo website only.
