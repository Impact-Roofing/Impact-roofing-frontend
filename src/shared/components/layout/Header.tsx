"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

type NavLink = {
    label: string;
    href: string;
};

// href absoluto ("/#about" en vez de "#about") — así el link siempre
// apunta a la home + esa sección, sin importar en qué página estés. Con
// un href relativo tipo "#about", el navegador lo pega al path ACTUAL
// (ej. en /privacy-policy terminaba en /privacy-policy#about en vez de ir
// a la home). En la home esto sigue funcionando como scroll normal sin
// recargar la página, porque el path coincide.
const NAV_LINKS: NavLink[] = [
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "What we bring", href: "/#what-we-bring" },
    { label: "Compliance", href: "/#compliance" },
    { label: "Capacity", href: "/#our-team" },
];

// Páginas donde el header necesita fondo sólido en vez de quedar
// transparente sobre la foto del Hero — ahí el texto blanco se pierde
// sobre el fondo blanco de estas páginas legales.
const SOLID_BG_ON = ["/privacy-policy", "/terms-of-service"];

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const needsSolidBg = SOLID_BG_ON.includes(pathname);

    return (
        <header
            className={`absolute top-0 left-0 z-50 w-full ${
                needsSolidBg ? "bg-[#FF6E1F]" : ""
            }`}
        >
            <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-6 lg:px-10">
                {/* Logo — navegación real a otra ruta, se queda con next/link */}
                <Link href="/" className="relative h-20 w-44 shrink-0 lg:h-24 lg:w-52">
                    <Image
                        src="/assets/shared/logo/logo.png"
                        alt="Impact Roofing"
                        fill
                        className="object-contain object-left"
                        priority
                    />
                </Link>

                {/* Desktop nav */}
                <nav className="hidden items-center gap-10 lg:flex">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-semibold tracking-wide text-white transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* CTA — ancla a #contact, <a> nativa */}
                <a
                    href="/#contact"
                    className="group hidden items-center gap-3 rounded-md bg-[#FF6E1F] px-6 py-3 text-sm font-bold tracking-wider text-white shadow-md transition-all hover:bg-[#F2733A] lg:flex"
                >
                    PARTNER WITH US
                    <span className="transition-transform group-hover:translate-x-1">
                        <ArrowIcon />
                    </span>
                </a>

                {/* Mobile toggle */}
                <button
                    type="button"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen((open) => !open)}
                    className="flex flex-col gap-1.5 lg:hidden"
                >
                    <span className="h-0.5 w-6 bg-white" />
                    <span className="h-0.5 w-6 bg-white" />
                    <span className="h-0.5 w-4 bg-white" />
                </button>
            </div>

            {/* Mobile menu — panel navy sólido */}
            {isMenuOpen && (
                <div className="mx-4 mt-2 rounded-lg border border-white/10 bg-[#0B2545] p-6 shadow-lg lg:hidden">
                    <nav className="flex flex-col gap-1">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-md px-3 py-2.5 text-sm font-medium tracking-wide text-white transition-colors hover:bg-white/10"
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="/#contact"
                            onClick={() => setIsMenuOpen(false)}
                            className="group mt-3 flex items-center justify-between rounded-md bg-[#FF6E1F] px-6 py-3 text-sm font-bold tracking-wider text-white transition-all hover:bg-[#F2733A]"
                        >
                            PARTNER WITH US
                            <span className="transition-transform group-hover:translate-x-1">
                                <ArrowIcon />
                            </span>
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}

function ArrowIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M5 12H19M19 12L13 6M19 12L13 18"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}