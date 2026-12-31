"use client";

import Link from "next/link";
import { useState } from "react";

export default function Nav({ links }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Menu"
        className="text-2xl md:hidden"
      >
        {open ? "✕" : "☰"}
      </button>

      <nav
        className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 md:flex md:w-auto md:flex-row md:flex-wrap md:gap-x-6`}
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="underline-offset-4 hover:underline"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </>
  );
}