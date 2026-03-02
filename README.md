# AI Text Editor

A collaborative rich text editor built with Next.js, featuring real-time multi-user collaboration, AI-assisted writing, and team-based document management — inspired by Google Docs.

## Features

- **Real-time collaboration** — Multiple users can edit the same document simultaneously with live cursor presence and comment threads
- **AI writing assistant** — Generate, edit, and review content using an integrated AI panel powered by OpenAI
- **Rich text editing** — Full WYSIWYG editor with support for headings, tables, task lists, images, links, text alignment, colors, and highlights
- **Document templates** — Kickstart documents from a curated template gallery
- **Team & organization support** — Share and manage documents across individuals or Clerk-managed organizations
- **Document management** — Search, rename, and delete documents from a centralized dashboard
- **Adjustable ruler** — Configurable page margins synced in real time across collaborators
- **Inline comments & notifications** — Thread-based annotations with an inbox for unread activity

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Editor | Tiptap 3.x |
| Real-time collaboration | Liveblocks |
| Database & backend | Convex |
| Authentication | Clerk |
| AI | Vercel AI SDK + OpenAI |
| Styling | Tailwind CSS v4, Radix UI (shadcn/ui) |
| State management | Zustand |
| URL state | nuqs |

## Prerequisites

- Node.js 22+
- npm
- Accounts and API keys for:
  - [Clerk](https://clerk.com) — authentication
  - [Convex](https://convex.dev) — database & backend
  - [Liveblocks](https://liveblocks.io) — real-time collaboration
  - [OpenAI](https://platform.openai.com) — AI features

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/tiziaco/ai-text-editor.git
cd ai-text-editor
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example file and fill in your credentials:

```bash
cp .env.example .env.local
```

```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Convex
NEXT_PUBLIC_CONVEX_URL=

# Liveblocks
LIVEBLOCKS_SECRET_KEY=

# OpenAI
OPENAI_API_KEY=
```

### 4. Set up Convex

```bash
npx convex dev
```

This starts the Convex development server and auto-generates types in `convex/_generated/`.

### 4. Build the application

```bash
npm run dbuild
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev    # Start the development server
npm run build  # Create a production build
npm run start  # Serve the production build
npm run lint   # Run ESLint
```

## Project Structure

```
src/
├── app/
│   ├── (home)/page.tsx                    # Template gallery & document list
│   ├── documents/
│   │   ├── page.tsx                       # All documents view
│   │   └── [documentId]/page.tsx          # Editor view
│   └── api/
│       ├── generate/route.ts              # AI generation endpoint
│       └── liveblocks-auth/route.ts       # Liveblocks session auth
├── components/
│   ├── editor/
│   │   ├── core/editor.tsx                # Tiptap editor setup
│   │   ├── generative/                    # AI panel & menus
│   │   ├── collaboration/                 # Room & comment threads
│   │   └── ui/                            # Toolbar, menubar, navbar, ruler
│   ├── home/                              # Template gallery, document table
│   └── ui/                                # Shared Radix UI primitives
├── store/use-editor-store.ts              # Zustand editor state
├── hooks/use-search-param.ts              # nuqs URL state hook
├── constants/templates.ts                 # Document template definitions
└── providers/convex-client-provider.tsx   # Convex + Clerk provider

convex/
├── schema.ts                              # Database schema
├── documents.ts                           # Document queries & mutations
└── auth.config.ts                         # Clerk ↔ Convex auth integration
```

## Access Control

Documents support two ownership models:

- **Personal** — only the creator can read, edit, and delete their document
- **Organization** — any member of the Clerk organization can read and edit; only the owner can delete

Access is enforced both in Convex mutations and in the Liveblocks authorization endpoint.

## License

This project is dual-licensed:

- **Non-Commercial Use**: [MIT License](LICENSE) — Free for educational, personal, and non-commercial projects
- **Commercial Use**: Requires explicit written permission. For commercial licensing inquiries, please contact the project maintainers

If you wish to use this code for any commercial purpose, profit-generating activity, or business application, you must obtain a commercial license agreement first.
