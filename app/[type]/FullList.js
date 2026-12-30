import Body from "../Body";
import { formatDate } from "../../lib/content";

export default function FullList({ entries }) {
  return (
    <div className="divide-y divide-neutral-200">
      {entries.map((e) => (
        <article key={e.slug} className="flex flex-col gap-8 py-10 first:pt-0 md:flex-row md:items-center">
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-bold text-vert-fonce">{e.title}</h2>
            {e.date && <p className="mb-4 mt-1 text-sm text-neutral-500">{formatDate(e.date)}</p>}
            <Body>{e.content}</Body>
          </div>
          {e.image && <img src={e.image} alt="" className="w-full rounded-lg md:w-2/5" />}
        </article>
      ))}
    </div>
  );
}