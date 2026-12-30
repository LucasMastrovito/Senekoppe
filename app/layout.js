import "./globals.css";

export const metadata = { title: "Site de l’asso (test)" };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
