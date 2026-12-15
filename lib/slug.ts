// Readable story URLs: /story/<headline-words>-<id>. The id at the end is what
// identifies the story, so links keep working if the headline changes. The words
// are fixed when a story is first filed (`slug`), so its address never changes:
// Google drops an indexed page each time its address moves.

export function slugify(text: string, maxLen = 80): string {
  const s = text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’‘`]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  return cut.slice(0, cut.lastIndexOf("-") > 20 ? cut.lastIndexOf("-") : maxLen).replace(/-+$/, "");
}

type Sluggable = { id: string; headline: string; slug?: string };

export const storySlug = (s: Sluggable) => `${s.slug || slugify(s.headline) || "story"}-${s.id}`;

export const storyPath = (s: Sluggable) => `/story/${storySlug(s)}`;

/** The story id from a URL segment: "headline-words-<id>" or a bare "<id>". */
export const idFromSlug = (param: string) => param.slice(param.lastIndexOf("-") + 1);
