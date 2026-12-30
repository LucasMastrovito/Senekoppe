import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";

export function getSections() {
  const file = fs.readFileSync(path.join(process.cwd(), ".pages.yml"), "utf8");
  return parse(file)
    .content.filter((c) => c.type === "collection")
    .map(({ name, label }) => ({ name, label: label ?? name }));
}