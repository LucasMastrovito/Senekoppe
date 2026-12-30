import Body from "../Body";
import { formatDate } from "../../lib/content";

export default function FullList({ entries }) {
  return (
    <div className="max-w-3xl divide-y divide-neutral-200">
      {entries.map((e) => (
        <article key={e.slug} className="py-10 first:pt-0">
          <h2 className="text-2xl font-bold text-vert-fonce">{e.title}</h2>
          {e.date && <p className="mb-4 mt-1 text-sm text-neutral-500">{formatDate(e.date)}</p>}
          {e.image && <img src={e.image} alt="" className="mb-4 w-full rounded-lg" />}
          <Body>{e.content}</Body>
        </article>
      ))}
    </div>
  );
}
