import React from "react";

/**
 * Renders a raw <style> block.
 *
 * Using `<style>{css}</style>` breaks hydration when the CSS contains quotes, ampersands or
 * angle brackets: React escapes them as HTML entities (e.g. `&quot;`) in the server HTML, but
 * <style> is a raw-text element, so the browser keeps the entities and the text no longer matches
 * what React renders on the client. `dangerouslySetInnerHTML` writes the same raw text on both sides.
 */
export function RawStyle({ css }: { css: string }) {
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
