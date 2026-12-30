import ReactMarkdown from "react-markdown";
import { getSections } from "../../lib/sections";
import { getEntries, formatDate } from "../../lib/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSections().map((s) => ({ type: s.name }));
}

export default async function SectionPage({ params }) {
  const { type } = await params;
  const section = getSections().find((s) => s.name === type);

  return (
    <main>
      <h1>{section.label}</h1>
      {getEntries(type).map((e) => (
        <article key={e.slug}>
          <h2>{e.title}</h2>
          <p>{formatDate(e.date)}</p>
          <ReactMarkdown>{e.content}</ReactMarkdown>
        </article>
      ))}
    </main>
  );
}