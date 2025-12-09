# Custom Tiptap Extensions

This folder is for your custom Tiptap extensions.

## Creating a Custom Extension

1. Create a new folder for your extension (e.g., `slash-command/`)
2. Create the extension file (e.g., `slash-command.ts`)
3. If your extension has UI, create component files (e.g., `slash-menu.tsx`)
4. Export your extension from `index.ts` if needed

## Example Structure

```
extensions/
├── slash-command/
│   ├── slash-command.ts      # Extension logic
│   ├── slash-menu.tsx         # UI component
│   └── index.ts               # Exports
├── mentions/
│   ├── mention.ts
│   ├── mention-list.tsx
│   └── index.ts
└── README.md
```

## Resources

- [Tiptap Extension Guide](https://tiptap.dev/guide/custom-extensions)
- [Tiptap API Reference](https://tiptap.dev/api/extensions)
