"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { EditorContent, useEditor, useEditorState, type Editor, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Color, FontSize, TextStyle } from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import { CharacterCount, Placeholder } from "@tiptap/extensions";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Eraser,
  FileText,
  Highlighter,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Palette,
  Quote,
  Redo,
  Strikethrough,
  Table,
  Trash2,
  Underline,
  Undo,
  Unlink,
  Upload,
} from "lucide-react";
import { ALLOWED_IMAGE_TYPES } from "@/lib/uploads";

export interface EditorChange {
  html: string;
  json: JSONContent;
  words: number;
  characters: number;
}

interface WordEditorProps {
  /** Tiptap JSON (preferred, lossless) or legacy HTML. */
  initialContent: JSONContent | string | null;
  onChange: (change: EditorChange) => void;
  /** Uploads a file and resolves with its URL. */
  onUploadImage: (file: File, onProgress: (fraction: number) => void) => Promise<string>;
  placeholder?: string;
  /** Distance from the viewport top for the sticky ribbon. */
  stickyOffset?: number;
}

type Tab = "home" | "insert" | "layout" | "view";

const FONT_SIZES = ["12px", "14px", "16px", "18px", "20px", "24px", "28px", "32px", "40px"];
const TEXT_COLORS = ["#0d1a1b", "#4f5b5d", "#006d77", "#1d4ed8", "#7c3aed", "#b42318", "#c2410c", "#067647"];
const HIGHLIGHTS = ["#fef08a", "#d7f36b", "#bae6fd", "#fbcfe8", "#fed7aa", "#e2f0f0"];

/* ----------------------------- small UI atoms ----------------------------- */

function ToolButton({
  label,
  onClick,
  active,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className="grid h-9 min-w-9 place-items-center rounded-lg px-2 text-fg transition-colors hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-35 aria-pressed:bg-fg aria-pressed:text-bg"
    >
      {children}
    </button>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col items-center gap-1 border-r border-line px-2 last:border-r-0">
      <div className="flex flex-wrap items-center gap-0.5">{children}</div>
      <span className="hidden text-[0.6875rem] text-subtle md:block">{label}</span>
    </div>
  );
}

function Swatches({
  label,
  colors,
  onPick,
  onClear,
  icon,
}: {
  label: string;
  colors: string[];
  onPick: (c: string) => void;
  onClear: () => void;
  icon: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        title={label}
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setOpen((v) => !v)}
        className="grid h-9 min-w-9 place-items-center rounded-lg px-2 text-fg hover:bg-surface-2"
      >
        {icon}
      </button>
      <div id={id} hidden={!open} className="absolute left-0 top-full z-30 mt-1 w-48 rounded-xl border border-line bg-surface p-2">
        <div className="grid grid-cols-4 gap-1.5">
          {colors.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={c}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onPick(c);
                setOpen(false);
              }}
              className="h-8 rounded-md border border-line"
              style={{ background: c }}
            />
          ))}
        </div>
        <label className="mt-2 flex items-center justify-between gap-2 rounded-lg px-1 text-xs text-muted">
          Custom
          <input type="color" onChange={(e) => onPick(e.target.value)} className="h-7 w-10 cursor-pointer rounded border border-line bg-transparent" />
        </label>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            onClear();
            setOpen(false);
          }}
          className="mt-2 w-full rounded-lg border border-line py-1.5 text-xs text-fg hover:bg-surface-2"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- editor --------------------------------- */

export function WordEditor({ initialContent, onChange, onUploadImage, placeholder = "Start writing…", stickyOffset = 72 }: WordEditorProps) {
  const [tab, setTab] = useState<Tab>("home");
  const [pageView, setPageView] = useState(true);
  const [upload, setUpload] = useState<{ name: string; progress: number } | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  const uploadRef = useRef(onUploadImage);
  const onChangeRef = useRef(onChange);
  const editorRef = useRef<Editor | null>(null);
  const tabsId = useId();

  useEffect(() => {
    uploadRef.current = onUploadImage;
    onChangeRef.current = onChange;
  });

  const insertFiles = useCallback(async (editor: Editor, files: File[], pos?: number) => {
    for (const file of files) {
      if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) continue;
      setUploadError("");
      setUpload({ name: file.name, progress: 0 });
      try {
        const url = await uploadRef.current(file, (p) => setUpload({ name: file.name, progress: p }));
        const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        const chain = editor.chain().focus();
        if (typeof pos === "number") chain.insertContentAt(pos, { type: "image", attrs: { src: url, alt } }).run();
        else chain.setImage({ src: url, alt }).run();
      } catch (err) {
        setUploadError(err instanceof Error ? err.message : "Upload failed.");
      } finally {
        setUpload(null);
      }
    }
  }, []);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3, 4] },
        link: {
          openOnClick: false,
          autolink: true,
          defaultProtocol: "https",
          HTMLAttributes: { rel: "noopener noreferrer" },
        },
      }),
      TextStyle,
      Color,
      FontSize,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Image.configure({ inline: false, allowBase64: false }),
      TableKit.configure({ table: { resizable: true } }),
      CharacterCount,
      Placeholder.configure({ placeholder }),
    ],
    content: initialContent || "",
    editorProps: {
      attributes: {
        class: "article-body",
        "aria-label": "Post content",
        "aria-multiline": "true",
        role: "textbox",
        spellcheck: "true",
      },
      handlePaste: (view, event) => {
        const files = Array.from(event.clipboardData?.files ?? []).filter((f) => f.type.startsWith("image/"));
        if (!files.length || !editorRef.current) return false;
        event.preventDefault();
        void insertFiles(editorRef.current, files);
        return true;
      },
      handleDrop: (view, event, _slice, moved) => {
        if (moved || !editorRef.current) return false;
        const files = Array.from(event.dataTransfer?.files ?? []).filter((f) => f.type.startsWith("image/"));
        if (!files.length) return false;
        event.preventDefault();
        const coords = view.posAtCoords({ left: event.clientX, top: event.clientY });
        void insertFiles(editorRef.current, files, coords?.pos);
        return true;
      },
    },
    onUpdate: ({ editor: e }) => {
      onChangeRef.current({
        html: e.getHTML(),
        json: e.getJSON(),
        words: e.storage.characterCount.words(),
        characters: e.storage.characterCount.characters(),
      });
    },
  });

  // Emit the initial state once so the parent has HTML/JSON/word count.
  useEffect(() => {
    editorRef.current = editor;
    if (!editor) return;
    onChangeRef.current({
      html: editor.getHTML(),
      json: editor.getJSON(),
      words: editor.storage.characterCount.words(),
      characters: editor.storage.characterCount.characters(),
    });
  }, [editor]);

  const s = useEditorState({
    editor,
    selector: ({ editor: e }) => {
      if (!e) return null;
      const heading = ([1, 2, 3, 4] as const).find((level) => e.isActive("heading", { level })) ?? 0;
      return {
        bold: e.isActive("bold"),
        italic: e.isActive("italic"),
        underline: e.isActive("underline"),
        strike: e.isActive("strike"),
        code: e.isActive("code"),
        link: e.isActive("link"),
        bullet: e.isActive("bulletList"),
        ordered: e.isActive("orderedList"),
        quote: e.isActive("blockquote"),
        codeBlock: e.isActive("codeBlock"),
        heading,
        align: (["left", "center", "right", "justify"] as const).find((a) => e.isActive({ textAlign: a })) ?? "left",
        fontSize: (e.getAttributes("textStyle").fontSize as string | undefined) ?? "",
        inTable: e.isActive("table"),
        canUndo: e.can().undo(),
        canRedo: e.can().redo(),
        canMerge: e.can().mergeCells(),
        canSplit: e.can().splitCell(),
        words: e.storage.characterCount.words(),
        characters: e.storage.characterCount.characters(),
      };
    },
  });

  if (!editor || !s) {
    return <div className="min-h-[560px] rounded-3xl border border-line bg-surface" aria-busy="true" />;
  }

  const chain = () => editor.chain().focus();

  const openLink = () => {
    setLinkUrl((editor.getAttributes("link").href as string | undefined) ?? "https://");
    setLinkOpen(true);
  };
  const applyLink = () => {
    const url = linkUrl.trim();
    if (!url || url === "https://") chain().extendMarkRange("link").unsetLink().run();
    else chain().extendMarkRange("link").setLink({ href: url }).run();
    setLinkOpen(false);
  };

  const insertImageFromUrl = () => {
    const url = window.prompt("Image URL (https://…)");
    if (!url || !/^https?:\/\//i.test(url)) return;
    const alt = window.prompt("Alt text (describe the image for screen readers)") ?? "";
    chain().setImage({ src: url, alt }).run();
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "home", label: "Home" },
    { id: "insert", label: "Insert" },
    { id: "layout", label: "Layout" },
    { id: "view", label: "View" },
  ];

  const reading = Math.max(1, Math.round(s.words / 220));

  return (
    <div className="word-editor overflow-clip rounded-3xl border border-line bg-surface">
      {/* Ribbon */}
      <div className="sticky z-20 border-b border-line bg-surface" style={{ top: stickyOffset }}>
        <div role="tablist" aria-label="Editor ribbon" className="flex items-center gap-1 border-b border-line px-3 pt-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`${tabsId}-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`${tabsId}-${t.id}-panel`}
              onClick={() => setTab(t.id)}
              className="-mb-px rounded-t-lg border border-transparent px-4 py-2 text-sm font-medium text-muted hover:text-fg aria-selected:border-line aria-selected:border-b-surface aria-selected:bg-surface aria-selected:text-fg"
            >
              {t.label}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-1 pb-1">
            <ToolButton label="Undo (Ctrl+Z)" onClick={() => chain().undo().run()} disabled={!s.canUndo}>
              <Undo className="h-4 w-4" />
            </ToolButton>
            <ToolButton label="Redo (Ctrl+Shift+Z)" onClick={() => chain().redo().run()} disabled={!s.canRedo}>
              <Redo className="h-4 w-4" />
            </ToolButton>
          </div>
        </div>

        <div
          role="tabpanel"
          id={`${tabsId}-${tab}-panel`}
          aria-labelledby={`${tabsId}-${tab}`}
          className="flex min-h-[64px] flex-wrap items-stretch gap-y-2 px-1 py-2"
        >
          {tab === "home" && (
            <>
              <Group label="Styles">
                <select
                  aria-label="Paragraph style"
                  value={s.codeBlock ? "code" : String(s.heading)}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "0") chain().setParagraph().run();
                    else chain().setHeading({ level: Number(v) as 1 | 2 | 3 | 4 }).run();
                  }}
                  className="h-9 rounded-lg border border-line bg-surface px-2 text-sm text-fg"
                >
                  <option value="0">Paragraph</option>
                  <option value="1">Heading 1</option>
                  <option value="2">Heading 2</option>
                  <option value="3">Heading 3</option>
                  <option value="4">Heading 4</option>
                  {s.codeBlock && <option value="code">Code block</option>}
                </select>
                <select
                  aria-label="Font size"
                  value={s.fontSize}
                  onChange={(e) =>
                    e.target.value ? chain().setFontSize(e.target.value).run() : chain().unsetFontSize().run()
                  }
                  className="h-9 rounded-lg border border-line bg-surface px-2 text-sm text-fg"
                >
                  <option value="">Size</option>
                  {FONT_SIZES.map((f) => (
                    <option key={f} value={f}>
                      {parseInt(f, 10)}
                    </option>
                  ))}
                </select>
              </Group>
              <Group label="Font">
                <ToolButton label="Bold (Ctrl+B)" onClick={() => chain().toggleBold().run()} active={s.bold}>
                  <Bold className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Italic (Ctrl+I)" onClick={() => chain().toggleItalic().run()} active={s.italic}>
                  <Italic className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Underline (Ctrl+U)" onClick={() => chain().toggleUnderline().run()} active={s.underline}>
                  <Underline className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Strikethrough" onClick={() => chain().toggleStrike().run()} active={s.strike}>
                  <Strikethrough className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Inline code" onClick={() => chain().toggleCode().run()} active={s.code}>
                  <Code className="h-4 w-4" />
                </ToolButton>
                <Swatches
                  label="Text color"
                  colors={TEXT_COLORS}
                  icon={<Palette className="h-4 w-4" />}
                  onPick={(c) => chain().setColor(c).run()}
                  onClear={() => chain().unsetColor().run()}
                />
                <Swatches
                  label="Highlight color"
                  colors={HIGHLIGHTS}
                  icon={<Highlighter className="h-4 w-4" />}
                  onPick={(c) => chain().setHighlight({ color: c }).run()}
                  onClear={() => chain().unsetHighlight().run()}
                />
                <ToolButton label="Clear formatting" onClick={() => chain().unsetAllMarks().clearNodes().run()}>
                  <Eraser className="h-4 w-4" />
                </ToolButton>
              </Group>
              <Group label="Paragraph">
                <ToolButton label="Bulleted list" onClick={() => chain().toggleBulletList().run()} active={s.bullet}>
                  <List className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Numbered list" onClick={() => chain().toggleOrderedList().run()} active={s.ordered}>
                  <ListOrdered className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Quote" onClick={() => chain().toggleBlockquote().run()} active={s.quote}>
                  <Quote className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Align left" onClick={() => chain().setTextAlign("left").run()} active={s.align === "left"}>
                  <AlignLeft className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Center" onClick={() => chain().setTextAlign("center").run()} active={s.align === "center"}>
                  <AlignCenter className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Align right" onClick={() => chain().setTextAlign("right").run()} active={s.align === "right"}>
                  <AlignRight className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Justify" onClick={() => chain().setTextAlign("justify").run()} active={s.align === "justify"}>
                  <AlignJustify className="h-4 w-4" />
                </ToolButton>
              </Group>
            </>
          )}

          {tab === "insert" && (
            <>
              <Group label="Links">
                <ToolButton label="Insert / edit link (Ctrl+K)" onClick={openLink} active={s.link}>
                  <Link2 className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Remove link" onClick={() => chain().extendMarkRange("link").unsetLink().run()} disabled={!s.link}>
                  <Unlink className="h-4 w-4" />
                </ToolButton>
              </Group>
              <Group label="Media">
                <ToolButton label="Upload image" onClick={() => fileRef.current?.click()} disabled={!!upload}>
                  {upload ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                </ToolButton>
                <ToolButton label="Image from URL" onClick={insertImageFromUrl}>
                  <ImageIcon className="h-4 w-4" />
                </ToolButton>
              </Group>
              <Group label="Blocks">
                <ToolButton
                  label="Insert table (3×3)"
                  onClick={() => chain().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
                >
                  <Table className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Horizontal rule" onClick={() => chain().setHorizontalRule().run()}>
                  <Minus className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Code block" onClick={() => chain().toggleCodeBlock().run()} active={s.codeBlock}>
                  <Code className="h-4 w-4" />
                </ToolButton>
              </Group>
            </>
          )}

          {tab === "layout" && (
            <>
              <Group label="Alignment">
                <ToolButton label="Align left" onClick={() => chain().setTextAlign("left").run()} active={s.align === "left"}>
                  <AlignLeft className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Center" onClick={() => chain().setTextAlign("center").run()} active={s.align === "center"}>
                  <AlignCenter className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Align right" onClick={() => chain().setTextAlign("right").run()} active={s.align === "right"}>
                  <AlignRight className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Justify" onClick={() => chain().setTextAlign("justify").run()} active={s.align === "justify"}>
                  <AlignJustify className="h-4 w-4" />
                </ToolButton>
              </Group>
              <Group label={s.inTable ? "Table" : "Table (place cursor in a table)"}>
                {[
                  { label: "Row above", run: () => chain().addRowBefore().run() },
                  { label: "Row below", run: () => chain().addRowAfter().run() },
                  { label: "Column left", run: () => chain().addColumnBefore().run() },
                  { label: "Column right", run: () => chain().addColumnAfter().run() },
                  { label: "Header row", run: () => chain().toggleHeaderRow().run() },
                ].map((b) => (
                  <button
                    key={b.label}
                    type="button"
                    disabled={!s.inTable}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={b.run}
                    className="h-9 rounded-lg px-2.5 text-xs font-medium text-fg hover:bg-surface-2 disabled:opacity-35"
                  >
                    {b.label}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={!s.canMerge}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => chain().mergeCells().run()}
                  className="h-9 rounded-lg px-2.5 text-xs font-medium text-fg hover:bg-surface-2 disabled:opacity-35"
                >
                  Merge
                </button>
                <button
                  type="button"
                  disabled={!s.canSplit}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => chain().splitCell().run()}
                  className="h-9 rounded-lg px-2.5 text-xs font-medium text-fg hover:bg-surface-2 disabled:opacity-35"
                >
                  Split
                </button>
                <ToolButton label="Delete row" onClick={() => chain().deleteRow().run()} disabled={!s.inTable}>
                  <Minus className="h-4 w-4" />
                </ToolButton>
                <ToolButton label="Delete column" onClick={() => chain().deleteColumn().run()} disabled={!s.inTable}>
                  <Minus className="h-4 w-4 rotate-90" />
                </ToolButton>
                <ToolButton label="Delete table" onClick={() => chain().deleteTable().run()} disabled={!s.inTable}>
                  <Trash2 className="h-4 w-4" />
                </ToolButton>
              </Group>
            </>
          )}

          {tab === "view" && (
            <Group label="Document">
              <ToolButton label="Page view" onClick={() => setPageView(true)} active={pageView}>
                <FileText className="h-4 w-4" />
              </ToolButton>
              <button
                type="button"
                aria-pressed={!pageView}
                onClick={() => setPageView(false)}
                className="h-9 rounded-lg px-3 text-xs font-medium text-fg hover:bg-surface-2 aria-pressed:bg-fg aria-pressed:text-bg"
              >
                Web layout
              </button>
            </Group>
          )}
        </div>

        {linkOpen && (
          <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface-2 px-3 py-2">
            <label className="flex flex-1 items-center gap-2 text-sm text-muted">
              Link URL
              <input
                autoFocus
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    applyLink();
                  }
                  if (e.key === "Escape") setLinkOpen(false);
                }}
                className="h-9 min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 text-fg"
              />
            </label>
            <button type="button" onClick={applyLink} className="h-9 rounded-lg bg-fg px-4 text-sm font-medium text-bg">
              Apply
            </button>
            <button type="button" onClick={() => setLinkOpen(false)} className="h-9 rounded-lg border border-line px-4 text-sm text-fg">
              Cancel
            </button>
          </div>
        )}

        {(upload || uploadError) && (
          <div className="border-t border-line px-4 py-2 text-sm" aria-live="polite">
            {upload ? (
              <div className="flex items-center gap-3">
                <span className="truncate text-muted">Uploading {upload.name}…</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-3">
                  <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${Math.round(upload.progress * 100)}%` }} />
                </div>
                <span className="tabular w-10 text-right text-fg">{Math.round(upload.progress * 100)}%</span>
              </div>
            ) : (
              <p role="alert" className="text-danger">
                {uploadError}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Canvas */}
      <div className={pageView ? "bg-surface-2 px-3 py-8 sm:px-8 sm:py-12" : "bg-surface"}>
        <div
          className={
            pageView
              ? "mx-auto min-h-[1000px] w-full max-w-[816px] rounded-md border border-line bg-surface px-6 py-10 sm:px-[72px] sm:py-[72px]"
              : "mx-auto max-w-[72ch] px-6 py-10"
          }
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
              e.preventDefault();
              openLink();
            }
          }}
        >
          <EditorContent editor={editor} />
        </div>
      </div>

      {/* Status bar */}
      <div className="tabular flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line px-4 py-2 text-xs text-muted" aria-live="polite">
        <span>{s.words.toLocaleString()} words</span>
        <span>{s.characters.toLocaleString()} characters</span>
        <span>~{reading} min read</span>
        <span className="ml-auto hidden sm:inline">Paste or drop images to upload · Ctrl+K for links</span>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(",")}
        hidden
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = "";
          if (files.length) void insertFiles(editor, files);
        }}
      />
    </div>
  );
}
