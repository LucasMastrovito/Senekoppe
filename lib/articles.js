import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export function getEntries(type) {
  const dir = path.join(process.cwd(), "content", type);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return { slug: file.slice(0, -3), title: data.title, date: new Date(data.date), content };
    })
    .sort((a, b) => b.date - a.date);
}

export const getArticles = () => getEntries("articles");

export const getAnnonces = () => getEntries("annonces");

export const formatDate = (date) =>
  date.toLocaleDateString("fr-FR", { dateStyle: "long", timeZone: "UTC" });