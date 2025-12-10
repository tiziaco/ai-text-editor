import { marked } from 'marked';

/**
 * Convert Markdown to HTML compatible with Tiptap editor
 * Uses the 'marked' library for robust, battle-tested markdown parsing
 */
export function markdownToHTML(markdown: string): string {
  // Parse markdown to HTML with GFM (GitHub Flavored Markdown) support
  const html = marked.parse(markdown, { 
    async: false,
    breaks: true,  // Convert \n to <br>
    gfm: true,    // GitHub Flavored Markdown
  }) as string;
  
  // Decode HTML entities (&#39; -> ', &quot; -> ", etc.)
  const decoded = html
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
  
  // Remove wrapping <p> tags if the content is inline
  // Tiptap handles paragraph wrapping automatically
  const trimmed = decoded.trim();
  if (trimmed.startsWith('<p>') && trimmed.endsWith('</p>') && trimmed.split('<p>').length === 2) {
    return trimmed.slice(3, -4);
  }
  
  return trimmed;
}
