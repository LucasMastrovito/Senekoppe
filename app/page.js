import Link from "next/link";
import { getArticles, formatDate, getAnnonces } from "../lib/articles";
import Events from "./events/page";

export default function Home() {
  return (
    <main>
      {/* <h1>Actualités</h1>
      {getArticles().map((a) => (
        <article key={a.slug}>
          <h2><Link href={`/articles/${a.slug}`}>{a.title}</Link></h2>
          <p>{formatDate(a.date)}</p>
        </article>
      ))}
      <h1>Annonces</h1>
      {getAnnonces().map((a) => (
        <article key={a.slug}>
          <h2><Link href={`/annonces/${a.slug}`}>{a.title}</Link></h2>
          <p>{formatDate(a.date)}</p>
        </article>
      ))}
      {<Events></Events>} */}
      Sénékoppe?
      Séné pour Sénégal et Koppe pour Coopératives

      SENEKOPPE est née en janvier 2011 pour remplacer l’antenne mornantaise de Jangalekat.
      C’est une association  d’aide à la scolarisation qui intervient au Sénégal,  en créant des structures de distribution de fournitures scolaires dans lesquelles les articles sont vendus à prix coûtant.
      Sénékoppe est une œuvre d’intérêt général déclarée à la préfecture du Rhône sous le numéro W691078039
    </main>
  );
}
