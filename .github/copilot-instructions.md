# AI Text Editor - Copilot Instructions

## Project Overview
This is a **Next.js 16 + React 19** rich text editor application built with **Tiptap** editor framework. It combines a template-based document creation system with a full-featured WYSIWYG editor. The app uses modern patterns: App Router, server/client component separation, Zustand state management, and Tailwind CSS with Radix UI components.

## Architecture & Data Flow

### Core Stack
- **Frontend**: Next.js 16, React 19 with TypeScript
- **Editor**: Tiptap (EditorKit starter + extensions for tables, tasks, images, links, text styling)
- **State**: Zustand (`use-editor-store.ts`) - holds single `editor` instance shared across toolbar/formatting components
- **URL State**: `nuqs` library for query parameter management (see `use-search-param.ts` hook)
- **Styling**: Tailwind CSS v4 + shadcn/ui Radix components (prebuilt in `src/components/ui/`)
- **Icons**: Lucide React for toolbar/UI icons

### Key File Structure
```
src/
  app/
    layout.tsx           # Root with NuqsAdapter for URL state
    (home)/page.tsx      # Template gallery (entry point)
    documents/
      [documentId]/page.tsx  # Editor view
  components/
    editor/              # Editor-specific (toolbar, document input, ruler, navbar)
    home/                # Home page components (template gallery, search)
    ui/                  # Reusable Radix-based primitives
  store/use-editor-store.ts  # Zustand: { editor, setEditor }
  hooks/use-search-param.ts  # nuqs wrapper for query strings
  constants/templates.ts     # Static template definitions
```

### State Management Pattern
The `useEditorStore` (Zustand) is the **single source of truth** for the Tiptap editor instance:
- **Toolbar** (`toolbar.tsx`) reads `editor` to check formatting state and apply commands
- **Editor component** syncs on lifecycle: `onCreate`, `onUpdate`, `onSelectionUpdate`, `onFocus`, `onBlur`
- **Document input** uses store to read/write content
- **Do NOT create component-local editor state** — always use the store

### Editor Extensions Configuration
Located in `editor.tsx` - includes:
- **StarterKit**: headings, bold, italic, code, lists, blockquote
- **Tables**: `@tiptap/extension-table` (TableKit)
- **Tasks**: TaskList + TaskItem extensions
- **Rich content**: Image (with resize), Link, TextAlign, Highlight
- **Formatting**: TextStyle for inline color/font sizing
- **Paste handling**: Custom `handlePaste` in editorProps (review for image/formatting logic)

## Development Workflow

### Local Development
```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint check
```

### Key Files to Understand First
1. **`src/components/editor/editor.tsx`** - Tiptap initialization & store sync
2. **`src/store/use-editor-store.ts`** - State container (minimal, just editor instance)
3. **`src/components/editor/toolbar.tsx`** - 696-line file showing all formatting commands (reference for command patterns)
4. **`src/app/(home)/page.tsx`** - Home/templates entry point
5. **`src/app/layout.tsx`** - NuqsAdapter wrapping (required for URL state)

## Patterns & Conventions

### Client/Server Boundaries
- **Server components** (default): layouts, page roots
- **Client components** (`"use client"`): Editor, Toolbar, Dialog forms, Template Gallery
- Reason: Editor + state management + interactivity require client-side hydration

### Accessing Editor State
**Always use the Zustand hook:**
```typescript
import { useEditorStore } from '@/store/use-editor-store';
const { editor } = useEditorStore();
if (editor) editor.chain().focus().toggleBold().run();
```

### Tiptap Command Patterns
Commands chain and execute on `editor.chain()`:
```typescript
// Text formatting
editor.chain().focus().toggleBold().run()
editor.chain().focus().setFontSize('14px').run()
editor.chain().focus().setTextAlign('center').run()

// Headings: setHeading({ level: 1-6 })
editor.chain().focus().setHeading({ level: 2 }).run()

// Lists & complex: toggleBulletList(), toggleOrderedList(), toggleTaskList()
```
Reference `toolbar.tsx` for comprehensive command examples (600+ lines of implementation).

### URL State (Query Parameters)
Use `nuqs` for reactive URL-based state:
```typescript
import { useSearchParam } from '@/hooks/use-search-param';
const [templateId, setTemplateId] = useSearchParam('template');
```
This keeps state shareable via URL (good for document IDs, filters).

### Styling & Component Composition
- **Utility classes**: Use `cn()` helper from `lib/utils.ts` to merge Tailwind classes
- **UI Components**: All primitives in `src/components/ui/` (Button, Dialog, DropdownMenu, etc.) — use these, don't recreate
- **Shadow UI**: Components wrap Radix primitives with custom styling; import and use directly

### TypeScript Patterns
- Strong typing for Tiptap types: `import { type Editor } from '@tiptap/react'`
- Props typing: `interface Props { ... }` in component files
- Editor command types: Tiptap provides full TS support — leverage LSP autocomplete

## Common Tasks

### Adding a Toolbar Button
1. Import icon from lucide-react
2. Add command logic using `editor.chain().focus()...run()`
3. Check button state with `editor.isActive('formatting')`
4. Use `ToolbarButtonComponent` wrapper for consistent styling

### Adding a Document Template
1. Add entry to `constants/templates.ts`
2. Add corresponding SVG to `public/templates/`
3. Template gallery auto-renders from array (in `template-gallery.tsx`)

### Syncing Editor State Across Components
Do NOT use props drilling — read directly from `useEditorStore()` in any component that needs editor access.

## Important Notes

- **Tiptap version**: 3.10.x — check `package.json` for exact version; major updates may require extension compatibility review
- **Document model**: Currently no persistence layer visible — documents are ephemeral (template → editor view)
- **Responsive**: Toolbar/gallery use Tailwind breakpoints and Embla carousel for mobile adaptation
- **Extensions conflict risk**: Some extensions (TextAlign, TextStyle) may have conflicts with StarterKit — if adding new extensions, test in toolbar for command interference
- **Editor dimensions**: Fixed to `min-h-[1054px] w-[816px]` (A4-like) — modify carefully if changing print layout

## Debugging Tips
- Check Zustand store: `useEditorStore.getState()` in browser console
- Verify editor initialization: Look for `onCreate` callback in `editor.tsx`
- Toolbar commands not working: Ensure `editor.isActive()` and chain syntax match Tiptap docs
- URL state not persisting: Confirm `NuqsAdapter` wraps app and component uses `useSearchParam` hook
