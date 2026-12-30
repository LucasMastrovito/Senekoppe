import Link from "next/link";
import Body from "../../Body";
import { CARDS } from "../../../lib/config";
import { getSections, getEntries, formatDate } from "../../../lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSections()
    .filter((s) => CARDS.includes(s.name))
    .flatMap((s) => getEntries(s.name).map((e) => ({ type: s.name, slug: e.slug })));
}

export default async function EntryPage({ params }) {
  const { type, slug } = await params;
  const entry = getEntries(type).find((e) => e.slug === slug);

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href={`/${type}`}
        className="inline-block rounded-full border border-vert px-4 py-2 text-sm text-vert transition hover:bg-vert hover:text-white active:scale-95"
      >
        ← Retour à la liste
      </Link>
      <h1 className="mt-4 text-4xl font-bold text-vert-fonce">{entry.title}</h1>
      {entry.date && <p className="mt-2 text-neutral-500">{formatDate(entry.date)}</p>}
      {entry.image && (
        <div className="mt-6 pl-6">
          <img src={entry.image} alt="" className="w-full rounded-lg" />
        </div>
      )}
      <div className="mt-8"><Body>{entry.content}</Body></div>
    </article>
  );
}
