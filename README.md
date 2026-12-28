<div align="center">

<img src="docs/images/cover.webp" alt="Pamantiak Web, an event page with online registration for the SMAN 7 Padang reunion" width="100%">

# Pamantiak Web

Event page, online registration and committee dashboard for PAMATIAK API VOL.1, a reunion of four class years of SMAN 7 Padang.

<img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js">
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
<img src="https://img.shields.io/badge/Firebase-DD2C00?style=flat-square&logo=firebase&logoColor=white" alt="Firebase">
<img src="https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white" alt="Cloudinary">
<img src="https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS">
<a href="LICENSE"><img src="https://img.shields.io/badge/License-All_rights_reserved-555555?style=flat-square" alt="License: all rights reserved"></a>

<a href="https://pamantiak-smanju.vercel.app/"><b>Live site</b></a> &nbsp;·&nbsp; <a href="#features">Features</a> &nbsp;·&nbsp; <a href="#admin-access">Admin access</a> &nbsp;·&nbsp; <a href="#getting-started">Getting started</a>

</div>

## Overview

The reunion brought together the classes of 23, 24, 25 and 26 on 5 and 6 September 2026. This site gave them one page with the schedule, location and contacts, and one form to register. The committee follows registrations live and exports the list for the event.

## Screenshots

| Admin dashboard | Admin sign-in |
|---|---|
| ![Admin dashboard with registration totals per class year and the attendee table](docs/images/admin.webp) | ![Admin sign-in form with email and password](docs/images/admin-login.webp) |

<sub>The attendees shown are sample data.</sub>

## Features

**Public page**
- Event date, location, fee, deadline and committee contacts
- Registration form with checks on name, class year and WhatsApp number
- Screenshot upload as proof (JPG, PNG or WEBP, up to 5 MB)

**Committee**
- Live totals per class year and a searchable attendee table
- Export to PDF and Excel, with links to each proof
- Event details and contacts edited from the dashboard

## How it works

```mermaid
flowchart LR
  P["Participant"] --> F["Registration form<br/>checked with Zod"]
  F -->|"screenshot"| C["Cloudinary"]
  F -->|"registration"| DB[("Cloud Firestore")]
  A["Committee admin"] -->|"email sign-in"| AU["Firebase Authentication"]
  AU --> R{"Firestore rules<br/>admins only"}
  R --> DB
  DB --> D["Dashboard<br/>PDF and Excel"]
```

## Admin access

Admins sign in with Firebase Authentication. An account can read attendee data only if its user ID has a document in the `admins` collection. [`firestore.rules`](firestore.rules) enforces this on the server, so hiding the page is not the only protection.

To add an admin:

1. In the Firebase console, open **Authentication** and enable **Email/Password**.
2. Add a user and copy the user UID.
3. In **Firestore Database**, create the collection `admins` with a document whose ID is that UID. The document can hold one field, such as `name`.
4. Publish the rules in `firestore.rules`, from the **Rules** tab or with the Firebase CLI:

   ```bash
   npx firebase-tools deploy --only firestore:rules --project YOUR_PROJECT_ID
   ```

## Tech stack

| Tool | Used for |
|---|---|
| Next.js 16, React 19, TypeScript | Application |
| Tailwind CSS 4, GSAP, Framer Motion, Lenis | Interface and motion |
| React Hook Form, Zod | Form and validation |
| Firebase Authentication, Cloud Firestore | Admin accounts and data |
| Cloudinary | Proof screenshots |
| jsPDF, SheetJS | PDF and Excel export |

## Getting started

You need Node.js 20.9 or newer, a Firebase project and a Cloudinary account.

```bash
git clone https://github.com/nadhil13/pamantiak-web.git
cd pamantiak-web
npm install
```

Replace the Firebase configuration in `lib/firebase.ts`, and the Cloudinary cloud name and upload preset in `components/registration-form.tsx`, with your own. Follow [Admin access](#admin-access), then run:

```bash
npm run dev        # http://localhost:3000
```

## Project structure

```text
app/page.tsx                      Public event page
app/admin/                        Sign-in check and dashboard
components/registration-form.tsx  Form, validation and upload
hooks/use-settings.ts             Live event settings
firestore.rules                   Database access rules
```

## License

Copyright © 2026 PAMATIAK API VOL.1 committee. All rights reserved. The code is public for reading only. See [LICENSE](LICENSE). To report a security problem, see [SECURITY.md](SECURITY.md).

## Developer

**Muhammad Nadhil Arsy Al-Wafi**

[Portfolio](https://nadhil-portfolio-five.vercel.app/) &nbsp;·&nbsp; [GitHub](https://github.com/nadhil13) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/muhammadnadhilarsy/) &nbsp;·&nbsp; [nadhilarsy@gmail.com](mailto:nadhilarsy@gmail.com)
