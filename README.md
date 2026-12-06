<div align="center">
  <img src="public/complete_logo.png" alt="Sofotonic" width="320" />

  # Sofotonic

  **From ideas to powerful digital products.**

  An independent digital studio website showcasing services, software products, and a secure admin CMS.

  [Live website](https://sofotonic.com) · [Services](https://sofotonic.com/services) · [Projects](https://sofotonic.com/projects) · [Contact](https://sofotonic.com/contact)
</div>

---

## About

Sofotonic is a responsive website for an independent digital studio based in Karachi, Pakistan. It presents the studio’s services and products, provides project inquiry forms, and includes an administrator area for managing published content and inquiries.

## Features

- **Studio website:** home, about, services, project details, contact, help, and legal pages.
- **Service and project catalog:** service descriptions and Sofotonic products including SmartBiz OS, ESTAVO, Sofomsg, and Sofotonic Brief.
- **Admin CMS:** authenticated dashboard for projects, services, inquiries, footer settings, and activity.
- **Firebase integration:** Firebase Authentication, Cloud Firestore, and optional Cloud Storage for CMS data and image uploads.
- **Responsive UI:** mobile navigation, light/dark themes, and motion effects that respect reduced-motion preferences.
- **SEO support:** page metadata, canonical URLs, sitemap, and `robots.txt`.

## Tech stack

- React 19 and TypeScript
- Vite 7
- Tailwind CSS 3
- React Router 7
- Firebase (Authentication, Firestore, Storage)
- Framer Motion and Lucide React

## Getting started

### Requirements

- Node.js (current LTS recommended)
- npm
- A Firebase project if you need inquiry submissions or the admin CMS

### Install and run

```bash
git clone https://github.com/malik-tanveer/sofotonic.git
cd sofotonic
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

### Firebase configuration

The public website can be run without Firebase using the bundled default project and service data. Firebase is needed for inquiry submissions and admin features.

1. Copy `.env.example` to `.env`.
2. Add the Firebase web app settings from your Firebase project to the `VITE_FIREBASE_*` variables.
3. Enable **Email/Password** authentication in Firebase Authentication for administrator sign-in.
4. Create an `admins/{uid}` Firestore document for each allowed administrator and set `active` to `true`.
5. Set up Firestore access rules for the application’s collections. The repository includes `storage.rules` for image uploads; deploy and review the rules for your Firebase project.
6. Restart the Vite server after changing environment variables.

Do not commit `.env`, passwords, service-account files, or other private credentials. Vite exposes `VITE_*` values in the browser, so only use the Firebase web configuration there—never server-side secrets.

## Available commands

```bash
npm run dev      # Start the local Vite development server
npm run build    # Type-check and create the production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project structure

```text
public/                 Logos, robots.txt, and sitemap
src/
  components/            Shared website components and admin UI
  context/               Authentication and theme providers
  data/siteData.ts       Default studio, service, project, and FAQ content
  lib/                   Firebase initialization and CMS data operations
  pages/                 Public website routes
  pages/admin/            Admin dashboard, forms, and management routes
  types/                 CMS data types
```

`src/main.tsx` mounts the theme and authentication providers, then the React Router application. `src/App.tsx` defines the public routes and protected `/admin` routes. Public catalog pages read from `src/lib/cmsService.ts`, which uses Firebase when configured and falls back to default content otherwise.

## Deployment

Build the static site with `npm run build`; the output is written to `dist/`. `firebase.json` configures Firebase Hosting to serve that directory and rewrite app routes to `index.html`. Configure the same Firebase environment values in your deployment environment if the live CMS and inquiry form need Firebase.

## License

This project is released under the [MIT License](LICENSE).
