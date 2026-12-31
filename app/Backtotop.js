"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const check = () =>
      setScrollable(document.documentElement.scrollHeight > window.innerHeight);

    const observer = new ResizeObserver(check);
    observer.observe(document.body);
    window.addEventListener("resize", check);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <a
      href="#top"
      className={`${scrollable ? "" : "invisible"} mx-auto mb-8 rounded-full border border-vert px-4 py-2 text-sm text-vert transition hover:bg-vert hover:text-white active:scale-95`}
    >
      ↑ Retour en haut
    </a>
  );
}