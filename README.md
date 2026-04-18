# FileVault

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Gibs2000/docmorph-the-elegant-document-converter)

A modern full-stack file management application built with Cloudflare Workers, React, Convex, and Tailwind CSS. Securely upload, list, download, and delete files with user authentication (email/password with OTP verification, anonymous sign-in), responsive UI, dark mode support, and production-ready architecture.

## ✨ Features

- **User Authentication**: Email/password with OTP verification, password reset, anonymous access
- **File Management**: Upload, list, download, and delete user-specific files with metadata
- **Real-time Backend**: Convex for database, auth, and file storage
- **Edge API**: Cloudflare Workers for fast, global API routing with CORS and error handling
- **Modern UI**: shadcn/ui components, Tailwind CSS, animations, dark/light themes
- **Type-Safe**: Full TypeScript with Convex type generation
- **Production-Ready**: Error reporting, health checks, optimistic updates
- **Responsive Design**: Mobile-first with sidebar layout and theme toggle

## 🛠 Tech Stack

| Category | Technologies |
|----------|--------------|
| **Frontend** | React 18, Vite, TypeScript, React Router, TanStack Query, shadcn/ui, Tailwind CSS, Lucide Icons, Sonner (toasts) |
| **Backend** | Convex (DB, Auth, Storage), Cloudflare Workers (Hono) |
| **Auth** | Convex Auth with custom OTP email provider |
| **Styling** | Tailwind CSS, Tailwind Animate, CSS Variables |
| **Dev Tools** | Bun, ESLint, TypeScript, Wrangler |

## 🚀 Quick Start

1. **Clone & Install**
   ```bash
   git clone <your-repo>
   cd <project>
   bun install
   ```

2. **Set Environment Variables**
   Create `.env` or use your platform's secrets:
   ```
   VITE_CONVEX_URL=https://your-app.convex.cloud  # After `bun run backend:deploy`
   ANDROMO_SMTP_URL=https://your-smtp.andromo.com  # Optional: for email OTP
   ANDROMO_SMTP_API_KEY=your-smtp-api-key         # Optional
   ```

3. **Deploy Backend (Convex)**
   ```bash
   bun run backend:deploy
   ```
   Copy the `CONVEX_URL` from the output and set `VITE_CONVEX_URL`.

4. **Run Locally**
   ```bash
   bun dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or `$PORT`).

## 📋 Installation & Setup

### Prerequisites
- [Bun](https://bun.sh/) v1.0+
- [Cloudflare Wrangler](https://developers.cloudflare.com/workers/wrangler/install/)
- [Convex Account](https://dashboard.convex.dev/) (free tier available)
- Cloudflare Account with Workers enabled

### Steps
1. Install dependencies: `bun install`
2. Deploy Convex backend: `bun run backend:deploy`
3. Set `VITE_CONVEX_URL` (from Convex dashboard)
4. (Optional) Configure SMTP for email auth (Andromo SMTP or similar)
5. Development: `bun dev`
6. Build: `bun run build`

## 💻 Usage

- **Sign In**: Use email/password or anonymous mode. OTP sent via email.
- **File Operations**:
  - Upload files via drag-and-drop or form (integrate `convex/files.ts` queries/mutations).
  - List files: `useQuery(api.files.listFiles)`
  - Delete: `useMutation(api.files.deleteFile)`
- **API Routes**: Extend `worker/userRoutes.ts` for custom endpoints (e.g., `/api/files`).
- **Customization**:
  - UI: Edit `src/pages/`, `src/components/`
  - Backend: Add to `convex/schema.ts`, `convex/files.ts`
  - Routes: `worker/userRoutes.ts`

Example file upload integration in React:
```tsx
import { useMutation, useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';

const files = useQuery(api.files.listFiles);
const generateUrl = useMutation(api.files.generateUploadUrl);
const saveMetadata = useMutation(api.files.saveFileMetadata);
```

## 🔧 Development

- **Scripts**:
  | Command | Description |
  |---------|-------------|
  | `bun dev` | Dev server (Convex + Vite) |
  | `bun build` | Build for production |
  | `bun lint` | Lint codebase |
  | `bun preview` | Preview build |
  | `bun run cf-typegen` | Generate Worker types |

- **Hot Reload**: Full HMR for frontend/backend.
- **Type Generation**: `npx convex dev` or `wrangler types`.
- **Testing**: Add Vitest/Jest as needed.

## ☁️ Deployment

Deploy to Cloudflare Workers in one command:

```bash
bun run deploy
```

Or manually:
1. Deploy Convex: `bun run backend:deploy`
2. Build assets: `vite build`
3. Deploy Worker: `wrangler deploy`

**Custom Domain**: Update `wrangler.jsonc` and `wrangler.toml` if needed.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Gibs2000/docmorph-the-elegant-document-converter)

**Bindings**: Worker automatically binds `ASSETS` for static files.

## 📁 Project Structure

```
├── convex/          # Backend: Schema, Auth, Files, Queries/Mutations
├── src/             # Frontend: React app, Components, Pages
├── worker/          # Cloudflare Worker: API Router (Hono)
├── shared/          # Shared types/utils
└── ...              # Configs (Vite, Tailwind, TS)
```

## 🤝 Contributing

1. Fork & clone
2. Install: `bun install`
3. Create feature branch: `bun dev`
4. PR to `main`

## 📄 License

MIT License. See [LICENSE](LICENSE) for details.