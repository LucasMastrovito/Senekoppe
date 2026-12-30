import Link from "next/link";
import { getArticles, formatDate, getAnnonces } from "../lib/articles";
import Events from "./events/page";

export default function Home() {
  return (
    <main>
      <h1>Actualités</h1>
      {getArticles().map((a) => (
        <article key={a.slug}>
          <h2><Link href={`/articles/${a.slug}`}>{a.title}</Link></h2>
          <p>{formatDate(a.date)}</p>
        </article>
      ))}
      <h1>Annonces</h1>
      {getAnnonces().map((a) => (
        <annonce key={a.slug}>
          <h2><Link href={`/annonces/${a.slug}`}>{a.title}</Link></h2>
          <p>{formatDate(a.date)}</p>
        </annonce>
      ))}
      {<Events></Events>}
    </main>
  );
}
