import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getArticles, formatDate } from "../../../lib/articles";

export function generateStaticParams() {
  return getArticles().map(({ slug }) => ({ slug }));
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticles().find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <main>
      <Link href="/">Retour aux actualités</Link>
      <h1>{article.title}</h1>
      <p>{formatDate(article.date)}</p>
      <ReactMarkdown>{article.content}</ReactMarkdown>
    </main>
  );
}
