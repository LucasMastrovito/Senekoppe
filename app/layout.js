import "./globals.css";
import Link from "next/link";
import { getSections } from "../lib/sections";

export const metadata = { title: "Site de l’asso (test)" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link href="/">Accueil</Link>
          {getSections().map((s) => (
            <Link key={s.name} href={`/${s.name}`}>{s.label}</Link>
          ))}
        </nav>
        {children}
      </body>
    </html>
  );
}
