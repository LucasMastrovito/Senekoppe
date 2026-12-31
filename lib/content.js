import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { parse } from "yaml";
import { HIDDEN } from "./config";

const root = process.cwd();

export function getSections() {
  const file = fs.readFileSync(path.join(root, ".pages.yml"), "utf8");
  return parse(file)
    .content.filter((c) => c.type === "collection" && !HIDDEN.includes(c.name))
    .map(({ name, label }) => ({ name, label: label ?? name }));
}

export function getEntries(type) {
  const dir = path.join(root, "content", type);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      if (data.visible === false) return null;
      return {
        slug: file.slice(0, -3),
        title: data.title,
        image: data.image || null,
        order: data.order ?? 99,
        date: data.date ? new Date(data.date) : null,
        content,
      };
    })
    .filter((entry) => entry !== null)
    .sort((a, b) => a.order - b.order || (b.date ?? 0) - (a.date ?? 0));
}

export const formatDate = (date) =>
  date.toLocaleDateString("fr-FR", { dateStyle: "long", timeZone: "UTC" });
