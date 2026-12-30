import ReactMarkdown from "react-markdown";

export default function Body({ children }) {
  return (
    <div className="prose prose-lg max-w-none prose-headings:text-vert-fonce prose-a:text-vert prose-img:rounded-lg">
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  );
}
