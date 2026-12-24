import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One file per language: src/content/<collection>/<fi|sv|en>.md (the id is the language).
const perLang = (dir: string) => glob({ pattern: "{fi,sv,en}.md", base: `./src/content/${dir}` });

/** The front page: the hero's lead in frontmatter, the sections (## headings) in the body. */
const home = defineCollection({
  loader: perLang("home"),
  schema: z.object({ description: z.string().min(10).max(200) }).strict(),
});

/** The privacy notice. */
const privacy = defineCollection({
  loader: perLang("privacy"),
  schema: z.object({ title: z.string(), description: z.string() }).strict(),
});

export const collections = { home, privacy };
