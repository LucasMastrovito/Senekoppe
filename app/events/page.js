import ReactMarkdown from "react-markdown";
import { getEntries } from "../../lib/articles";

export default function Events() {
  return (
    <main>
      <h1>Evénements</h1>
      {getEntries("events").map((a) => (
        <article key={a.slug}>
          <h2>{a.title}</h2>
          <ReactMarkdown>{a.content}</ReactMarkdown>
        </article>
      ))}
    </main>
  );
}