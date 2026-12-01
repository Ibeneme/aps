import DOMPurify from "isomorphic-dompurify";

/**
 * Allow-list sanitizer for rich text produced by the post editor.
 * Used on write (API) and again on render (defense in depth for legacy posts).
 */
const ALLOWED_TAGS = [
  "p", "br", "h1", "h2", "h3", "h4", "h5", "h6", "strong", "b", "em", "i", "u", "s", "del",
  "strike", "mark", "span", "a", "ul", "ol", "li", "blockquote", "code", "pre", "hr", "img",
  "figure", "figcaption", "table", "colgroup", "col", "thead", "tbody", "tfoot", "tr", "th", "td",
  "sub", "sup", "div",
];

const ALLOWED_ATTR = [
  "href", "target", "rel", "src", "alt", "title", "width", "height", "style", "colspan",
  "rowspan", "data-color", "loading", "decoding", "lang", "dir", "class",
];

const ALLOWED_CSS = new Set([
  "color", "background-color", "font-size", "text-align", "font-weight", "font-style",
  "text-decoration", "min-width", "width",
]);

let hooksInstalled = false;

function installHooks() {
  if (hooksInstalled) return;
  hooksInstalled = true;

  DOMPurify.addHook("uponSanitizeAttribute", (_node, data) => {
    if (data.attrName === "style") {
      const kept = data.attrValue
        .split(";")
        .map((rule) => rule.trim())
        .filter((rule) => {
          const [prop, ...rest] = rule.split(":");
          const value = rest.join(":").toLowerCase();
          return (
            prop &&
            ALLOWED_CSS.has(prop.trim().toLowerCase()) &&
            !value.includes("url(") &&
            !value.includes("expression")
          );
        })
        .join("; ");
      if (kept) data.attrValue = kept;
      else data.keepAttr = false;
    }
    if (data.attrName === "class") {
      // Only keep classes the editor itself emits.
      const kept = data.attrValue
        .split(/\s+/)
        .filter((c) => /^(tableWrapper|selectedCell|column-resize-handle|table-wrap)$/.test(c))
        .join(" ");
      if (kept) data.attrValue = kept;
      else data.keepAttr = false;
    }
  });

  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    const el = node as Element;
    if (el.tagName === "A") {
      const href = el.getAttribute("href") || "";
      if (/^https?:\/\//i.test(href)) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    }
    if (el.tagName === "IMG") {
      el.setAttribute("loading", "lazy");
      el.setAttribute("decoding", "async");
      if (!el.hasAttribute("alt")) el.setAttribute("alt", "");
    }
  });
}

export function sanitizeRichText(html: string | null | undefined): string {
  if (!html) return "";
  installHooks();
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel):|\/|#)/i,
  });
}

/** Wrap bare <table> elements so wide tables scroll horizontally on mobile. */
export function wrapTables(html: string): string {
  return html.replace(/<table/g, '<div class="table-wrap"><table').replace(/<\/table>/g, "</table></div>");
}

export function stripHtml(html: string | null | undefined): string {
  return (html || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

export function countWords(html: string | null | undefined): number {
  const text = stripHtml(html);
  return text ? text.split(" ").length : 0;
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
