"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isLoaded) {
                    setIsLoaded(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (heroRef.current) {
            observer.observe(heroRef.current);
        }

        return () => observer.disconnect();
    }, [isLoaded]);

    return (
        <section
            ref={heroRef}
            className="relative flex h-[100vh] w-full items-center overflow-hidden sm:h-[105vh] lg:h-[120vh]"
        >
            <div className="absolute inset-0 h-[100vh] w-full sm:h-[105vh] lg:h-[120vh]">
                <Image
                    src="/assets/features/home/hero/hero.webp"
                    alt="Roofing crew installing a roof"
                    fill
                    priority
                    className="object-cover object-[center_75%] lg:object-bottom"
                />
            </div>

            <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/75 via-[#0B2545]/35 to-transparent" />

            <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 lg:px-16">
                <div className="max-w-2xl">

                    {/* 1. Título principal (Entrada desde la IZQUIERDA - 0ms) */}
                    <div
                        style={{ willChange: "transform, opacity" }}
                        className={`transition-all duration-1000 ease-out ${
                            isLoaded
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-12"
                        }`}
                    >
                        <h1 className="text-5xl font-jost font-medium text-white lg:text-7xl lg:-mt-40">
                            Your Roofing
                            <br />
                            <span className="text-[#011C2D]">Service Partner</span>
                            <br />
                            in Chicagoland
                        </h1>
                    </div>

                    {/* 2. Párrafo descriptivo (Entrada desde la IZQUIERDA - 200ms) */}
                    <div
                        style={{ willChange: "transform, opacity" }}
                        className={`transition-all duration-1000 delay-200 ease-out ${
                            isLoaded
                                ? "opacity-100 translate-x-0"
                                : "opacity-0 -translate-x-12"
                        }`}
                    >
                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-white">
                            Overflow work, storm damage and specialized repairs,
                            delivered by our own crews with the labor, materials
                            and equipment your jobs need.
                        </p>
                    </div>

                    {/* 3. Botón CTA (Entrada desde abajo - 400ms) */}
                    <div
                        style={{ willChange: "transform, opacity" }}
                        className={`transition-all duration-1000 delay-400 ease-out ${
                            isLoaded
                                ? "opacity-100 translate-y-0"
                                : "opacity-0 translate-y-8"
                        }`}
                    >
                        <a
                            href="#contact"
                            onClick={(e) => {
                                e.preventDefault();
                                document
                                    .getElementById("contact")
                                    ?.scrollIntoView({ behavior: "smooth" });
                                history.pushState(null, "", "#contact");
                            }}
                            className="group relative z-[999] mt-8 inline-flex items-center gap-4 rounded-md bg-[#FF6E1F] px-8 py-4 text-base font-bold tracking-wider text-white shadow-lg transition-all hover:bg-[#F2733A]"
                        >
                            PARTNER WITH US
                            <span className="transition-transform group-hover:translate-x-1">
                                <ArrowIcon />
                            </span>
                        </a>
                    </div>
                </div>
            </div>

            {/* 4. Badge de credenciales (Entrada desde la DERECHA - 500ms).
                El vidrio y la animación van en el MISMO elemento: si un padre
                tiene opacity/will-change, el backdrop-filter del hijo deja de
                ver la foto de fondo y el blur "no agarra". */}
            <div
                className={`hidden lg:flex absolute bottom-4 right-6 z-20 lg:bottom-60 lg:right-20 items-center gap-5 rounded-full border border-white/40 py-3 pl-4 pr-10 shadow-2xl transition-all duration-1000 delay-500 ease-out ${
                    isLoaded
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 translate-x-16"
                }`}
                style={{
                    background: "linear-gradient(160deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    transform: "translateZ(0)",
                }}
            >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FF6E1F] shadow-lg">
                    <ShieldIcon />
                </span>
                <div className="flex flex-col leading-tight">
                    <span className="font-jost text-2xl font-extrabold tracking-tight text-white">
                        Fully Insured
                    </span>
                    <span className="text-sm font-medium text-white/80">
                        &amp; Compliant on every job site
                    </span>
                </div>
            </div>
        </section>
    );
}

function ArrowIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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

function ShieldIcon() {
    return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
                d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z"
                stroke="white"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            <path
                d="M9 12.5 11.2 15 15.5 10"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}