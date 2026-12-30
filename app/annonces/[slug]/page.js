import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getAnnonces, formatDate } from "../../../lib/articles";

export function generateStaticParams() {
  return getAnnonces().map(({ slug }) => ({ slug }));
}

export default async function AnnoncePage({ params }) {
  const { slug } = await params;
  const annonce = getAnnonces().find((a) => a.slug === slug);
  if (!annonce) notFound();

  return (
    <main>
      <Link href="/">Retour aux actualités</Link>
      <h1>{annonce.title}</h1>
      <p>{formatDate(annonce.date)}</p>
      <ReactMarkdown>{annonce.content}</ReactMarkdown>
    </main>
  );
}
