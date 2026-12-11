import sanitizeHtml from "sanitize-html";

/**
 * Allow-list sanitizer for rich text produced by the post editor.
 * Used on write (API) and again on render (defense in depth for legacy posts).
 *
 * Uses sanitize-html (pure JS, no jsdom): isomorphic-dompurify pulled in jsdom,
 * which crashes on Vercel's runtime with ERR_REQUIRE_ESM.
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

/** Any value is allowed for these properties, except url()/expression(). */
const SAFE_CSS_VALUE = [/^(?!.*(?:url\(|expression)).*$/i];
const ALLOWED_STYLES = Object.fromEntries(
  [
    "color", "background-color", "font-size", "text-align", "font-weight", "font-style",
    "text-decoration", "min-width", "width",
  ].map((prop) => [prop, SAFE_CSS_VALUE]),
);

/** Only keep classes the editor itself emits. */
const EDITOR_CLASSES = ["tableWrapper", "selectedCell", "column-resize-handle", "table-wrap"];

const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ALLOWED_TAGS,
  allowedAttributes: { "*": ALLOWED_ATTR },
  allowedClasses: { "*": EDITOR_CLASSES },
  allowedStyles: { "*": ALLOWED_STYLES },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesAppliedToAttributes: ["href", "src"],
  allowProtocolRelative: false,
  transformTags: {
    a: (tagName, attribs) => {
      if (/^https?:\/\//i.test(attribs.href || "")) {
        return { tagName, attribs: { ...attribs, target: "_blank", rel: "noopener noreferrer" } };
      }
      return { tagName, attribs };
    },
    img: (tagName, attribs) => ({
      tagName,
      attribs: { ...attribs, loading: "lazy", decoding: "async", alt: attribs.alt ?? "" },
    }),
  },
};

export function sanitizeRichText(html: string | null | undefined): string {
  if (!html) return "";
  return sanitizeHtml(html, OPTIONS);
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

export { escapeHtml } from "@/lib/escape";
