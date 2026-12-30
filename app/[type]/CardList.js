import Link from "next/link";
import { formatDate } from "../../lib/content";

export default function CardList({ type, entries }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map((e) => (
        <Link key={e.slug} href={`/${type}/${e.slug}`}
          className="overflow-hidden rounded-lg border border-neutral-200 shadow-md transition duration-200 hover:scale-[1.03] hover:border-vert hover:shadow-lg">
          {e.image ? (
            <img src={e.image} alt="" className="aspect-[3/2] w-full object-cover" />
          ) : (
            <div className="aspect-[3/2] bg-vert-pale" />
          )}
          <div className="p-4">
            <h2 className="text-lg font-bold text-vert-fonce">{e.title}</h2>
            {e.date && <p className="mt-1 text-sm text-neutral-500">{formatDate(e.date)}</p>}
          </div>
        </Link>
      ))}
    </div>
  );
}
