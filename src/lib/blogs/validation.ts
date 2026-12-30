import { z } from "zod";
import { SLUG_PATTERN } from "./slug";
import { serializeBlogStory, parseBlogStory } from "./story";

// Empty string / null clear the field; a missing key stays undefined so PATCH leaves it untouched.
const emptyToNull = (v: string | null | undefined) => (v === undefined ? undefined : v || null);

const optionalText = (max: number) => z.string().trim().max(max).nullish().transform(emptyToNull);

const httpsImage = (label: string) =>
  z
    .string()
    .trim()
    .max(1000)
    .refine((v) => v === "" || /^https:\/\//i.test(v), `${label} must be an https:// URL`)
    .nullish()
    .transform(emptyToNull);

const storyField = z
  .unknown()
  .optional()
  .transform((v) => (v === undefined ? undefined : serializeBlogStory(parseBlogStory(v))));

const fields = {
  slug: z.string().trim().min(1, "Slug is required").max(120).regex(SLUG_PATTERN, "Use lowercase letters, numbers and dashes"),
  title: z.string().trim().min(1, "Title is required").max(300),
  description: optionalText(1000),
  meta_title: optionalText(200),
  meta_description: optionalText(500),
  image: httpsImage("Cover image"),
  card_image: httpsImage("Tile card image"),
  story: storyField,
  content: z
    .string()
    .max(500_000)
    .nullish()
    .transform((v) => (v === undefined ? undefined : v ? sanitizeBlogHtml(v) : null)),
  status: z.enum(["draft", "published"]),
  sort_order: z.coerce.number().int().min(-9999).max(9999),
};

export const blogSchema = z.object({
  ...fields,
  status: fields.status.default("published"),
  sort_order: fields.sort_order.default(0),
  story: storyField.default({}),
});

// Built from the raw fields (not `.partial()`), so omitted keys stay untouched instead of getting defaults.
export const blogPatchSchema = z.object(fields).partial();

export function firstIssue(error: z.ZodError): string {
  const issue = error.issues[0];
  return issue ? `${issue.path.join(".") || "body"}: ${issue.message}` : "Invalid input";
}

/**
 * Defense in depth for admin-authored HTML: strips executable tags, inline event handlers
 * and javascript: URLs. Content is only writable by admins, so this is not a full sanitizer.
 */
/** Old internal blog paths that 404 — map them to the live slug. */
const LEGACY_BLOG_HREFS: Record<string, string> = {
  "/blogs/shopify-in-pakistan":
    "/blogs/shopify-in-pakistan-the-complete-2026-guide-to-launching-ranking-and-scaling-your-online-store",
  "https://www.fynktech.com/blogs/shopify-in-pakistan":
    "https://www.fynktech.com/blogs/shopify-in-pakistan-the-complete-2026-guide-to-launching-ranking-and-scaling-your-online-store",
  "https://fynktech.com/blogs/shopify-in-pakistan":
    "https://www.fynktech.com/blogs/shopify-in-pakistan-the-complete-2026-guide-to-launching-ranking-and-scaling-your-online-store",
};

export function rewriteLegacyBlogHrefs(html: string): string {
  let out = html;
  // Exact href match only — a prefix replace would corrupt the real Shopify guide slug.
  for (const [from, to] of Object.entries(LEGACY_BLOG_HREFS)) {
    const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(`(href\\s*=\\s*["'])${escaped}(["'])`, "gi"), `$1${to}$2`);
  }
  return out;
}

export function sanitizeBlogHtml(html: string): string {
  return rewriteLegacyBlogHrefs(html)
    .replace(/<\s*(script|style|iframe|object|embed|form|link|meta|base)\b[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|link|meta|base)\b[^>]*\/?>/gi, "")
    .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["']?)\s*(javascript|vbscript|data):[^"'\s>]*\2/gi, '$1="#"');
}
