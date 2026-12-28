'use client';

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const OFFERS = [
    {
        title: "Labor",
        description:
            "Trained, supervised crews that integrate with your schedule and your standards.",
        points: [
            "Crews sized to your project",
            "Experienced foremen on site",
            "Flexible, on-demand capacity",
        ],
        icon: <CrewIcon />,
    },
    {
        title: "Materials",
        description:
            "Manufacturer-backed materials sourced and delivered on time, so jobs never stall.",
        points: [
            "Reliable supplier network",
            "Quality-checked before install",
            "Delivered to the job site",
        ],
        icon: <BoxIcon />,
    },
    {
        title: "Equipment",
        description:
            "Our own tools, lifts and safety gear, ready to go from day one.",
        points: [
            "Fully equipped crews",
            "Safe access & fall protection",
            "No equipment cost to you",
        ],
        icon: <ToolIcon />,
    },
];

// Entrada de cada card: izquierda, abajo, derecha (con retrasos escalonados)
const CARD_ANIMATIONS = [
    {
        delay: "delay-200",
        hidden: "opacity-0 -translate-x-12 translate-y-4",
    },
    {
        delay: "delay-400",
        hidden: "opacity-0 translate-y-10",
    },
    {
        delay: "delay-600",
        hidden: "opacity-0 translate-x-12 translate-y-4",
    },
];

export default function Marketplace() {
    const sectionRef = useRef<HTMLElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [hasAnimated]);

    return (
        <section
            ref={sectionRef}
            id="what-we-bring"
            className="relative w-full overflow-hidden bg-[#011C2D] py-20 lg:py-28"
        >
            {/* Foto de fondo, desenfocada + oscurecida (overlay navy) */}
            <div className="absolute inset-0">
                <Image
                    src="/assets/features/home/marketplace/marketplace-background.webp"
                    alt=""
                    fill
                    className="object-cover blur-sm"
                />
                <div className="absolute inset-0 bg-[#011C2D]/60" />
            </div>

            <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">

                {/* 1. Encabezado principal (Entrada desde abajo - 0ms) */}
                <div
                    style={{ willChange: 'transform, opacity' }}
                    className={`transition-all duration-1000 ease-out ${
                        hasAnimated
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-10'
                    }`}
                >
                    <p className="text-md font-semibold tracking-[0.15em] text-[#F2733A]">
                        WHAT WE BRING TO YOUR JOBS
                    </p>
                    <h2 className="mt-3 font-jost text-4xl font-medium leading-tight text-white lg:text-6xl">
                        Labor, Materials
                        <br />
                        &amp; Equipment.
                    </h2>
                    <p className="mt-3 max-w-xl text-lg text-white">
                        Everything needed to complete the work, so you can take on
                        more projects without stretching your team.
                    </p>
                </div>

                {/* 2. Cards de vidrio */}
                <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
                    {OFFERS.map((offer, i) => (
                        <div
                            key={offer.title}
                            style={{ willChange: 'transform, opacity' }}
                            className={`overflow-hidden rounded-3xl transition-all duration-1000 ease-out ${CARD_ANIMATIONS[i].delay} ${
                                hasAnimated
                                    ? 'opacity-100 translate-x-0 translate-y-0'
                                    : CARD_ANIMATIONS[i].hidden
                            }`}
                        >
                            <div
                                className="flex h-full flex-col gap-6 px-8 py-8"
                                style={{
                                    background:
                                        "linear-gradient(160deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))",
                                    backdropFilter: "blur(16px)",
                                    WebkitBackdropFilter: "blur(16px)",
                                    border: "1px solid rgba(255, 255, 255, 0.2)",
                                    borderRadius: "1.5rem",
                                    transform: "translateZ(0)",
                                }}
                            >
                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF6E1F] text-white">
                                    {offer.icon}
                                </span>

                                <div>
                                    <h3 className="font-jost text-4xl font-extrabold text-[#F2733A] lg:text-5xl">
                                        {offer.title}
                                    </h3>
                                    <p className="mt-2 text-lg font-medium leading-snug text-white/85">
                                        {offer.description}
                                    </p>
                                </div>

                                <div className="flex flex-col gap-4">
                                    {offer.points.map((point) => (
                                        <div key={point} className="flex items-center gap-3">
                                            <CheckCircleIcon />
                                            <span className="text-base font-medium text-white">
                                                {point}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 3. Botón inferior (Entrada desde abajo con retraso) */}
                <div
                    style={{ willChange: 'transform, opacity' }}
                    className={`mt-10 flex justify-center transition-all duration-1000 delay-1000 ease-out ${
                        hasAnimated
                            ? 'opacity-100 translate-y-0 scale-100'
                            : 'opacity-0 translate-y-8 scale-95'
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
                        className="group inline-flex items-center gap-4 rounded-md bg-[#FF6E1F] px-8 py-4 text-base font-bold tracking-wider text-white shadow-xl transition-all hover:bg-[#F2733A]"
                    >
                        PARTNER WITH US
                        <span className="transition-transform group-hover:translate-x-1">
                            <ArrowIcon />
                        </span>
                    </a>
                </div>
            </div>

            {/* Franja naranja ondulada — pegada al borde INFERIOR de la sección */}
            <div className="absolute inset-x-0 bottom-0 z-20 leading-none">
                <svg
                    viewBox="0 0 1921 55"
                    fill="#FF6E1F"
                    preserveAspectRatio="none"
                    className="h-6 w-full lg:h-10"
                >
                    <path
                        d="M0.500005 0.519852L0.5 58.5199L1920.5 58.52L1920.5 6.82437L960.5 37.5199L0.500005 0.519852Z"
                        fill="#FF6E1F"
                        stroke="#FF6E1F"
                    />
                </svg>
            </div>
        </section>
    );
}

function ArrowIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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

function CheckCircleIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0">
            <circle cx="12" cy="12" r="9.5" stroke="#F2733A" strokeWidth="1.6" />
            <path
                d="M8 12.5l2.5 2.5L16 9.5"
                stroke="#F2733A"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function CrewIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" />
            <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="17" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.8" />
            <path d="M16 14.2c2.9.2 5 2.4 5 5.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
    );
}

function BoxIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
    );
}

function ToolIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
                d="M14.5 6.5a4 4 0 0 0 4.9 4.9L20.5 12.5l-8 8a2.1 2.1 0 0 1-3-3l8-8-1.1-1.1a4 4 0 0 0-1.9-1.9Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
        </svg>
    );
}