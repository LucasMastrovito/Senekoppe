import Body from "./Body";
import { getEntries } from "../lib/content";

export default function Home() {
  const blocks = getEntries("accueil").sort((a, b) => a.order - b.order);

  return (
    <div className="mx-auto max-w-3xl space-y-16">
      {blocks.map((b) => (
        <section key={b.slug}>
          <h2 className="mb-5 text-3xl font-bold text-vert-fonce">{b.title}</h2>
          {b.image && <img src={b.image} alt="" className="mb-6 w-full rounded-lg" />}
          <Body>{b.content}</Body>
        </section>
      ))}
    </div>
  );
}
