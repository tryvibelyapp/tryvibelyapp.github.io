import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

// One template on the site, read from its folder in public/templates/<slug>/.
export type Template = {
  slug: string;
  // The `title` inside template.json, so a project imported from the file has
  // the same name as the page.
  name: string;
  line: string;
  date: string;
  minVersion?: string;
  // The size of preview.png, which is the preview's shape.
  width: number;
  height: number;
  href: string;
  files: { json: string; mp4: string; webm: string; png: string };
};

// The approved intro under the "Templates" heading, on /templates (also its
// description) and in the home page's templates section.
export const templatesIntro = "Templates for Vibely. Watch one, download it and open it in the app.";

const root = path.join(process.cwd(), "public", "templates");
const media = ["preview.mp4", "preview.webm", "preview.png"];

// "Folded Card Player" -> "folded-card-player": lowercase letters and digits,
// spaces to hyphens. The folder must be named this.
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-12-01" -> "1 Dec 2026", as a template's page shows its date. Spelled
// out by hand: the locale's short months vary by runtime ("Sep" or "Sept").
export function formatTemplateDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}

class TemplateFolderError extends Error {
  constructor(folder: string, problem: string) {
    super(`Template folder public/templates/${folder}/: ${problem}`);
    this.name = "TemplateFolderError";
  }
}

async function readJSON(folder: string, file: string): Promise<Record<string, unknown>> {
  let text: string;
  try {
    text = await readFile(path.join(root, folder, file), "utf8");
  } catch {
    throw new TemplateFolderError(folder, `${file} is missing.`);
  }
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch (error) {
    throw new TemplateFolderError(folder, `${file} isn't valid JSON (${(error as Error).message}).`);
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new TemplateFolderError(folder, `${file} should hold a JSON object.`);
  }
  return value as Record<string, unknown>;
}

// A PNG's width and height sit in its header, bytes 16 to 23.
async function pngSize(folder: string): Promise<{ width: number; height: number }> {
  const bytes = await readFile(path.join(root, folder, "preview.png"));
  const signature = "89504e470d0a1a0a";
  if (
    bytes.length < 24 ||
    bytes.subarray(0, 8).toString("hex") !== signature ||
    bytes.subarray(12, 16).toString("ascii") !== "IHDR"
  ) {
    throw new TemplateFolderError(folder, "preview.png isn't a PNG file.");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0) {
    throw new TemplateFolderError(folder, "preview.png has no width or height.");
  }
  return { width, height };
}

async function readTemplate(folder: string): Promise<Template> {
  const files = await readdir(path.join(root, folder));
  for (const file of media) {
    if (!files.includes(file)) {
      throw new TemplateFolderError(folder, `${file} is missing.`);
    }
  }

  const info = await readJSON(folder, "info.json");
  const { line, date, minVersion } = info;
  if (typeof line !== "string" || line.trim() === "") {
    throw new TemplateFolderError(folder, `info.json needs a "line" (one sentence on what it draws).`);
  }
  if (typeof date !== "string" || !/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(date)) {
    throw new TemplateFolderError(folder, `info.json needs a "date" like "2026-12-01".`);
  }
  if (minVersion !== undefined && (typeof minVersion !== "string" || minVersion.trim() === "")) {
    throw new TemplateFolderError(folder, `info.json's "minVersion" should be a version like "4.0.4", or left out.`);
  }

  const { title } = await readJSON(folder, "template.json");
  if (typeof title !== "string" || title.trim() === "") {
    throw new TemplateFolderError(folder, `template.json needs a top-level "title": the template's name.`);
  }
  const expected = slugify(title);
  if (folder !== expected) {
    throw new TemplateFolderError(
      folder,
      `the folder should be named "${expected}", the slug of template.json's title "${title}".`,
    );
  }

  const { width, height } = await pngSize(folder);
  const base = `/templates/${folder}`;
  return {
    slug: folder,
    name: title,
    line,
    date,
    minVersion,
    width,
    height,
    href: base,
    files: {
      json: `${base}/template.json`,
      mp4: `${base}/preview.mp4`,
      webm: `${base}/preview.webm`,
      png: `${base}/preview.png`,
    },
  };
}

// Every template, newest first, ties by name. Built from the folders, so
// adding a template is adding one folder. A broken folder stops the build, and
// so does having none: a static export can't build /templates/[slug] empty.
export const getTemplates = cache(async (): Promise<Template[]> => {
  const entries = await readdir(root, { withFileTypes: true }).catch(() => []);
  const folders = entries.filter((e) => e.isDirectory()).map((e) => e.name);
  if (folders.length === 0) {
    throw new Error(
      "No template folders in public/templates/. The site needs at least one: the static export can't build /templates/[slug] with none.",
    );
  }
  const templates = await Promise.all(folders.map(readTemplate));
  return templates.sort((a, b) => b.date.localeCompare(a.date) || a.name.localeCompare(b.name));
});

export async function getTemplate(slug: string): Promise<Template> {
  const template = (await getTemplates()).find((t) => t.slug === slug);
  if (!template) throw new Error(`No template folder public/templates/${slug}/.`);
  return template;
}
