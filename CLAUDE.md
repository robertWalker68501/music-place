# MusiciansPlace

A community site for musicians to hang out, share ideas, form bands, share music, and interact with fans.

The product is early. Public pages exist as route shells. Authentication, the signed-in dashboard shell, and the profile editor are the parts that actually work. Sidebar links for artists, music, bands, events, and posts point at dashboard routes that do not have pages yet. Upload routes for feed media, audio, and generic files are already defined for those future features.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 App Router (`next` 16.5), React 19, TypeScript |
| Package manager | pnpm |
| Styling | Tailwind CSS 4 (`@tailwindcss/turbopack`, `tw-animate-css`, `@tailwindcss/typography`) |
| UI | shadcn (`base-vega` style) on `@base-ui/react`, Lucide icons, `next-themes` |
| Database | PostgreSQL through Prisma 7 and `@prisma/adapter-pg` |
| Auth | Better Auth (email/password with verification, GitHub, Google) |
| Email | Resend and React Email |
| Uploads | UploadThing |
| Forms | React Hook Form, Zod 4, `@hookform/resolvers` |
| Rich text | TinyMCE, with `sanitize-html` available for stored HTML |
| Fonts | Public Sans (body), DM Sans (headings) via `next/font` |

`next.config.ts` turns on `cacheComponents` and `partialPrefetching`. This Next.js release differs from older App Router versions. Before changing framework APIs, read the matching guide in `node_modules/next/dist/docs/`.

## Application shape

Route groups do not appear in the URL.

- `app/(root)` — public site with `Header` and `Footer`. Routes: `/`, `/artists`, `/bands`, `/music`, `/events`, `/forums`, `/about`, `/contact`. These pages are placeholders.
- `app/(auth)` — `/sign-in`, `/sign-up`, `/verify-email`. A session redirects to `/dashboard`.
- `app/(dashboard)/dashboard` — signed-in area. `requireAuth()` redirects guests to `/sign-in`. Layout renders `AppSidebar`.
- `app/(dashboard)/dashboard/[id]/profile` — profile editor for the signed-in user only. Anyone else gets `notFound()`.
- `app/api/auth/[...all]` — Better Auth handler.
- `app/api/uploadthing` — authenticated file router.

Dashboard navigation (`components/sidebar/UserSidebarMenu.tsx`) links to `/dashboard`, `/dashboard/artists`, `/dashboard/music`, `/dashboard/bands`, `/dashboard/events`, `/dashboard/posts`, and `/dashboard/[userId]/profile`.

## Data model

`prisma/schema.prisma` currently stores Better Auth tables plus profile fields. There are no Artist, Band, Music, Event, or Post models yet.

`User` fields beyond the auth defaults: `role` (schema default `"user"`), `bio`, `location`, `image`, and optional links for Spotify, SoundCloud, website, YouTube, Instagram, and TikTok. Related models are `Session`, `Account`, and `Verification`.

Prisma 7 details:

- Client generator output is `app/generated/prisma`. Import it from `@/app/generated/prisma/client`.
- CLI config lives in `prisma7.config.ts` and reads `DATABASE_URL`.
- The shared client is `lib/prisma.ts`. It uses the `PrismaPg` driver adapter and is cached on `globalThis` outside production.

## Auth and authorization

`lib/auth.ts` configures Better Auth with the Prisma adapter.

- Email and password are on. Verification is required. Passwords are 10–128 characters. Verification email is sent on sign-up through Resend (`lib/send-verification-email.tsx`, `emails/verification-email.tsx`). Users are not auto-signed-in after verifying.
- GitHub and Google are social providers.
- Extra user fields (`role`, `bio`, `location`, and the site URLs) are declared on the auth user. `role` is not client-writable. Its Better Auth default is `"USER"`, while the Prisma column default is `"user"`.
- `lib/auth-client.ts` is the React client and infers those extra fields. It uses `NEXT_PUBLIC_APP_URL`.

Server helpers:

- `getSession()` — read the session, or `null`.
- `requireAuth()` — session required; otherwise redirect to `/sign-in`.
- `requireAdmin()` — session required, and `role` must be `admin` or `owner`; otherwise redirect to `/dashboard`.

Client forms (`components/auth/forms`) call `authClient` for sign-in, sign-up, and social sign-in. Profile updates go through server actions, not the auth client.

## Profile and uploads

`/dashboard/[id]/profile` loads the current user and renders:

- `UploadAvatarForm` — one image, saved by `actions/user/update-user-avatar.ts`.
- `SaveSiteUrlsForm` — location and external links, saved by `actions/user/save-site-urls.ts`.

Both actions validate with Zod (`lib/schemas/user-schema.ts`), require a session, and refuse updates for any user id other than the session user. Avatar URLs must be HTTPS UploadThing file URLs. After a successful write, actions call `revalidatePath` and `refresh()`.

`app/api/uploadthing/core.ts` requires a session and exposes:

- `imageUploader` — images, up to 4MB, five files (avatars, TinyMCE, `FileUploadField`).
- `feedMediaUploader` — image, audio, and video for a future social feed.
- `audioUploader` — audio up to 64MB for a future music system.
- `fileUploader` — generic blobs up to 16MB.

## How code is organized

```
app/                  routes, layouts, API handlers, generated Prisma client
actions/              server actions ('use server')
components/
  ui/                 shadcn components
  form-fields/        shared form controls and TinyMCE editor
  auth/ profile/      feature UI
  layout/ navigation/ sidebar/ shared/
lib/                  auth, prisma, schemas, utils
emails/               React Email templates
prisma/               schema and migrations
providers/            theme, tooltip, and toast providers
```

Path alias `@/*` maps to the repo root.

Conventions already in the code:

- Server Components are the default. Add `'use client'` for forms, theme, and other browser state.
- Pages and layouts that read the session or the database are split into an async inner component wrapped in `<Suspense>`, because `cacheComponents` is enabled.
- In this Next.js version, dynamic route `params` are a `Promise`.
- Zod schemas live in `lib/schemas`. Forms use `zodResolver` and `FormFieldControl`.
- Server actions return `{ success: true } | { success: false; error: string }` and surface errors with the toast component.
- UI primitives come from `components/ui`. Prefer those and `FormFieldControl` over one-off inputs.
- Class names are merged with `cn` from `lib/utils`.

## Environment

Variables referenced in source:

- `DATABASE_URL`
- `NEXT_PUBLIC_APP_URL`
- `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `RESEND_API_KEY`, `EMAIL_FROM`
- `NEXT_PUBLIC_TINYMCE_API_KEY`

## Commands

```bash
pnpm dev
pnpm build
pnpm lint
```

Prisma is the v7 CLI (`prisma` in devDependencies), configured by `prisma7.config.ts`.
