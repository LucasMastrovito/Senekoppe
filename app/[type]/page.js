import CardList from "./CardList";
import FullList from "./FullList";
import { CARDS } from "../../lib/config";
import { getSections, getEntries } from "../../lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSections().map((s) => ({ type: s.name }));
}

export default async function SectionPage({ params }) {
  const { type } = await params;
  const { label } = getSections().find((s) => s.name === type);
  const entries = getEntries(type);
  const List = CARDS.includes(type) ? CardList : FullList;

  return (
    <>
      <h1 className="mb-10 text-4xl font-bold text-vert-fonce">{label}</h1>
      {entries.length ? (
        <List type={type} entries={entries} />
      ) : (
        <p>Rien à afficher pour le moment.</p>
      )}
    </>
  );
}
