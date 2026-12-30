import Body from "./Body";
import { getEntries } from "../lib/content";

export default function Home() {
  const blocks = getEntries("accueil").sort((a, b) => a.order - b.order);

  return (
    <div className="divide-y divide-neutral-200">
      {blocks.map((b, i) => (
        <section
          key={b.slug}
          className={`flex flex-col gap-8 py-14 first:pt-0 md:items-center ${
            i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
          }`}
        >
          {b.image && (
            <img src={b.image} alt="" className="w-full rounded-lg md:w-2/5" />
          )}
          <div className="min-w-0 flex-1">
            <h2 className="mb-5 text-3xl font-bold text-vert-fonce">{b.title}</h2>
            <Body>{b.content}</Body>
          </div>
        </section>
      ))}
    </div>
  );
}