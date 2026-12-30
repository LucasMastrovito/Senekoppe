import Link from "next/link";
import { getEntries, formatDate } from "../../lib/articles";

export default function Annonces() {
  return (
    <main>
      <h1>Annonces</h1>
      {getEntries("annonces").map((a) => (
        <article key={a.slug}>
          <h2><Link href={`/annonces/${a.slug}`}>{a.title}</Link></h2>
          <p>{formatDate(a.date)}</p>
        </article>
      ))}
    </main>
  );
}