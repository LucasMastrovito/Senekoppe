"use client";

import { useEffect, useState } from "react";

export default function ScrollTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            const restant = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
            setVisible(window.scrollY > 300 && restant > 250);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (!visible) return null;

    return (
        <a
            href="#top"
            aria-label="Retour en haut"
            className="fixed bottom-5 left-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-vert bg-white text-vert shadow-md transition hover:bg-vert hover:text-white active:scale-95"
        >
            ↑
        </a>
    );
}