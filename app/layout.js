import Link from "next/link";
import { Figtree } from "next/font/google";
import "./globals.css";
import { SITE_NAME } from "../lib/config";
import { getSections } from "../lib/content";
import Nav from "./Nav";
import ScrollTop from "./Scrolltop";

const font = Figtree({ subsets: ["latin"] });

export const metadata = { title: SITE_NAME };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${font.className} flex min-h-screen flex-col bg-white text-neutral-800`}>
        <header className="border-b-4 border-rouge bg-vert-fonce text-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4">
            <Link href="/" className="flex items-center gap-3 text-xl font-bold">
              <img src="/images/logo.jpg" alt="" className="h-12 w-auto" />
              {SITE_NAME}
            </Link>
            <Nav
              links={[
                ...getSections().map((s) => ({ href: `/${s.name}`, label: s.label })),
                { href: "/adhesion", label: "Adhésion" },
              ]}
            />
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12">{children}</main>
        <a
          href="#top"
          className="mx-auto mb-8 rounded-full border border-vert px-4 py-2 text-sm text-vert hover:bg-vert hover:text-white active:scale-95"
        >
          ↑ Retour en haut
        </a>
        <footer className="border-t-4 border-rouge bg-vert-fonce text-white">
          <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-5 py-8 text-left leading-relaxed sm:flex-row sm:justify-center sm:gap-16">
            <address className="not-italic">
              <p className="font-bold">Association Sénékoppe:</p>
              <p>520 chemin de Germany 69440 Mornant</p>
            </address>
            <div>
              <p className="font-bold">Email:</p>
              <a href="mailto:senekoppe@gmail.com" className="underline underline-offset-4">
                senekoppe@gmail.com
              </a>
            </div>
            <div>
              <p className="font-bold">Participer:</p>
              <Link href="/adhesion" className="hover:underline underline-offset-4">Adhésion</Link>
            </div>
          </div>
        </footer>
        <ScrollTop />
      </body>
    </html>
  );
}
