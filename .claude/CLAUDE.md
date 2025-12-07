# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a collaborative rich text editor built with **Next.js 16 + React 19 + Tiptap**. It features real-time collaboration via Liveblocks, document persistence via Convex, and authentication through Clerk. The app combines a template-based document creation system with a full-featured WYSIWYG editor supporting organizational/team access control.

## Core Technology Stack

- **Frontend**: Next.js 16 App Router, React 19, TypeScript
- **Editor**: Tiptap 3.x (StarterKit + extensions for tables, tasks, images, links, text styling)
- **Backend/Database**: Convex (serverless backend with real-time queries/mutations)
- **Real-time Collaboration**: Liveblocks (@liveblocks/react-tiptap integration)
- **Authentication**: Clerk (with organization support)
- **State Management**: Zustand for editor instance (`use-editor-store.ts`)
- **URL State**: nuqs library for query parameter management
- **Styling**: Tailwind CSS v4 + Radix UI components (shadcn/ui)
- **Icons**: Lucide React

## Development Commands

```bash
npm run dev    # Start development server (localhost:3000)
npm run build  # Production build
npm run start  # Start production server
npm run lint   # Run ESLint
```

## Architecture & Data Flow

### Authentication & Authorization
- **Clerk** handles user authentication and organization memberships
- Users can own documents individually OR via their organization
- Organization members can edit any document owned by their organization
- Auth integration: `ConvexClientProvider` wraps the app with `ClerkProvider` → `ConvexProviderWithClerk`
- Liveblocks authentication: `/api/liveblocks-auth/route.ts` validates access before granting real-time session

### Database Layer (Convex)
- Schema: `convex/schema.ts` defines `documents` table with fields: `title`, `initialContent`, `ownerId`, `organizationId`, `roomId`
- Functions: `convex/documents.ts` contains queries/mutations:
  - `get`: Paginated document list (with search and org filtering)
  - `getById`, `getByIds`: Document retrieval
  - `create`: Create new document
  - `removeById`: Delete (owner-only)
  - `renameById`: Rename (owner or org member)
- Access from client: Import `api` from `convex/_generated/api` and use Convex React hooks (`useQuery`, `useMutation`)
- Auth config: `convex/auth.config.ts` integrates Clerk with Convex

### Real-time Collaboration (Liveblocks)
- Each document has a `roomId` corresponding to its Liveblocks room
- `liveblocks.config.ts` defines TypeScript types for presence/storage (e.g., `leftMargin`, `rightMargin`)
- Integration: `@liveblocks/react-tiptap` provides collaborative Tiptap extensions
- Authorization: Server-side endpoint validates document access before issuing Liveblocks session token
- Storage syncs editor margins and collaborative editing state

### Editor State Management
- **Single source of truth**: `src/store/use-editor-store.ts` (Zustand store with `{ editor, setEditor }`)
- **Never create component-local editor state** — always use the store
- Toolbar and all formatting components read `editor` from the store
- Editor lifecycle: `editor.tsx` syncs store on `onCreate`, `onUpdate`, `onSelectionUpdate`, `onFocus`, `onBlur`

### File Structure

```
src/
  app/
    layout.tsx                      # Root layout with NuqsAdapter + ConvexClientProvider
    (home)/page.tsx                 # Template gallery homepage
    documents/
      page.tsx                      # Documents list page
      [documentId]/
        page.tsx                    # Editor view (uses Liveblocks + Tiptap)
        actions.ts                  # Server actions for document operations
    api/liveblocks-auth/route.ts   # Liveblocks session authorization
  components/
    editor/                         # Editor, Toolbar, DocumentInput, Ruler, Navbar
    home/                           # TemplateGallery, SearchInput, etc.
    ui/                             # Radix-based primitives (Button, Dialog, etc.)
    loaders/                        # Loading components
  store/use-editor-store.ts         # Zustand editor store
  hooks/use-search-param.ts         # nuqs wrapper for query strings
  constants/templates.ts            # Static template definitions
  providers/convex-client-provider.tsx  # Wraps app with Convex + Clerk
convex/
  schema.ts                         # Database schema
  documents.ts                      # Document queries/mutations
  auth.config.ts                    # Clerk auth integration
  _generated/                       # Auto-generated Convex types
```

## Key Patterns & Conventions

### Accessing Editor State
Always use the Zustand hook:
```typescript
import { useEditorStore } from '@/store/use-editor-store';
const { editor } = useEditorStore();
if (editor) editor.chain().focus().toggleBold().run();
```

### Tiptap Command Patterns
Commands are chained and executed via `editor.chain()`:
```typescript
// Text formatting
editor.chain().focus().toggleBold().run()
editor.chain().focus().setFontSize('14px').run()
editor.chain().focus().setTextAlign('center').run()

// Headings: setHeading({ level: 1-6 })
editor.chain().focus().setHeading({ level: 2 }).run()

// Lists: toggleBulletList(), toggleOrderedList(), toggleTaskList()
```
Reference `src/components/editor/toolbar.tsx` (696 lines) for comprehensive command examples.

### Convex Data Operations
```typescript
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

// Query documents
const documents = useQuery(api.documents.get, {
  paginationOpts: { numItems: 10, cursor: null },
  search: searchTerm
});

// Create document
const createDocument = useMutation(api.documents.create);
const documentId = await createDocument({
  title: "My Doc",
  initialContent: "<p>Hello</p>"
});
```

### URL State Management (nuqs)
```typescript
import { useSearchParam } from '@/hooks/use-search-param';
const [templateId, setTemplateId] = useSearchParam('template');
```
Keeps state shareable via URL (document IDs, filters, etc.).

### Client/Server Component Boundaries
- **Server components** (default): Layouts, page roots
- **Client components** (`"use client"`): Editor, Toolbar, Dialogs, TemplateGallery
- Required for editor + state management + interactivity

### Styling & Components
- Use `cn()` helper from `lib/utils.ts` to merge Tailwind classes
- All UI primitives in `src/components/ui/` (Button, Dialog, DropdownMenu, etc.) — use these directly
- Components wrap Radix primitives with custom Tailwind styling

## Important Implementation Details

### Tiptap Extensions Configuration
Located in `src/components/editor/editor.tsx`:
- **StarterKit**: Headings, bold, italic, code, lists, blockquote
- **Tables**: `@tiptap/extension-table` with full TableKit
- **Tasks**: TaskList + TaskItem extensions
- **Rich content**: Image (with resize via `tiptap-extension-resize-image`), Link, Highlight
- **Text styling**: TextStyle, TextAlign for inline formatting
- Custom `handlePaste` in `editorProps` for paste handling logic

### Document Access Control
- Documents have `ownerId` (creator) and optional `organizationId`
- Access rules:
  - Owner can read/edit/delete their documents
  - Organization members can read/edit (but NOT delete) documents owned by their org
  - Enforced both in Convex mutations and Liveblocks auth endpoint

### Editor Dimensions
- Editor fixed to `min-h-[1054px] w-[816px]` (A4-like dimensions for print)
- Modify carefully if changing print layout

### Theme Support
- `next-themes` package installed for dark mode support
- Theme toggle likely implemented via ThemeProvider in layout

## Common Development Tasks

### Adding a Toolbar Button
1. Import icon from `lucide-react`
2. Add command logic using `editor.chain().focus()...run()`
3. Check button state with `editor.isActive('formatting')`
4. Use existing toolbar button components for consistent styling

### Adding a Document Template
1. Add entry to `src/constants/templates.ts`
2. Add corresponding SVG to `public/templates/`
3. Template gallery auto-renders from the templates array

### Adding a New Convex Function
1. Define in `convex/documents.ts` (or new file)
2. Use `query()` or `mutation()` from `convex/server`
3. Run `npx convex dev` to auto-generate types in `_generated/`
4. Import from `api` in frontend components

### Debugging Editor State
- Check Zustand store: `useEditorStore.getState()` in browser console
- Verify editor initialization: Look for `onCreate` callback in `editor.tsx`
- Toolbar commands not working: Ensure `editor.isActive()` and chain syntax match Tiptap docs
- URL state not persisting: Confirm `NuqsAdapter` wraps app and component uses `useSearchParam` hook

## Important Notes

- Convex functions require authentication via Clerk — `ctx.auth.getUserIdentity()` returns null if unauthenticated
- Liveblocks rooms use document IDs as room names for simplicity
- Organization ID comes from Clerk session claims: `sessionClaims.org_id` or `user.organization_id`
- Some extensions (TextAlign, TextStyle) may conflict with StarterKit — test thoroughly when adding new extensions
- Document content is NOT stored in Convex — only metadata. Real-time content lives in Liveblocks storage.
- `@/` path alias resolves to `./src/` via `tsconfig.json`
