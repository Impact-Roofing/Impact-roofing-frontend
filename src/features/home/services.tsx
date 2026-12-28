"use client";

import ServiceCard, { ServiceItem } from "./ServiceCard";

const SERVICES: ServiceItem[] = [
    {
        category: "REPAIRS",
        title: "Roof Repairs",
        description:
            "Fast, precise repairs for residential and commercial roofs, so your jobs stay on schedule.",
        points: [
            "Leak detection & targeted repairs",
            "Shingle, flashing & flat-roof work",
            "Clean, documented close-outs",
        ],
        image: "/assets/features/home/services/roofing.webp",
    },
    {
        category: "STORM DAMAGE",
        title: "Storm Damage Response",
        description:
            "Extra crews when storm backlog outgrows your capacity, from emergency tarping to full repairs.",
        points: [
            "Rapid crew mobilization",
            "Board-up & temporary protection",
            "Insurance-ready documentation",
        ],
        image: "/assets/features/home/services/ladder.webp",
    },
    {
        category: "GUTTERS",
        title: "Gutter Solutions",
        description:
            "Installation, repair and replacement that protects the structure and finishes your projects right.",
        points: [
            "Installation, repair & replacement",
            "Proper drainage & water control",
            "Built for long-lasting performance",
        ],
        image: "/assets/features/home/services/gutter.webp",
    },
    {
        category: "SIDING",
        title: "Siding Services",
        description:
            "Durable siding installation and repair delivered with the same standards as your own crews.",
        points: [
            "Installation & repair",
            "Weather-resistant materials",
            "Consistent, clean finishes",
        ],
        image: "/assets/features/home/services/siding.webp",
    },
];

export default function Services() {
    return (
        <section
            id="services"
            className="relative w-full overflow-hidden bg-white py-20 lg:py-28"
        >
            {/* Figura naranja decorativa — detrás del header (z-0) */}
            <div className="pointer-events-none absolute -left-70 -top-8 z-0 w-[145%] sm:-left-160 sm:-top-32 sm:w-[150%] lg:-left-340 lg:-top-60 lg:w-[155%]">
                <svg
                    viewBox="0 0 1300 550"
                    fill="none"
                    className="h-auto w-full"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient
                            id="servicesShapeGradient"
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="0"
                        >
                            <stop offset="0%" stopColor="#F2733A" stopOpacity="1" />
                            <stop offset="45%" stopColor="#F2733A" stopOpacity="0.6" />
                            <stop offset="100%" stopColor="#F2733A" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M140 340 L665 160 L1150 330 L665 230 Z"
                        fill="url(#servicesShapeGradient)"
                    />
                </svg>
            </div>

            <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
                <div className="text-center">
                    <p className="text-sm font-bold tracking-[0.15em] text-[#F2733A]">
                        WHAT WE DELIVER
                    </p>
                    <h2 className="mt-3 font-jost text-3xl font-extrabold leading-tight text-[#0B2545] lg:text-5xl">
                        Specialized Crews for Your Roofing Jobs
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#0B2545]/70 lg:text-lg">
                        Residential and commercial work across Greater Chicagoland,
                        delivered by our own crews under our own brand, so your
                        team can stay focused on growing your business.
                    </p>
                </div>

                <div className="mt-14 flex flex-col gap-8 lg:gap-10">
                    {SERVICES.map((service) => (
                        <ServiceCard key={service.category} {...service} />
                    ))}
                </div>

                <div className="mt-12 flex justify-center">
                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            document
                                .getElementById("contact")
                                ?.scrollIntoView({ behavior: "smooth" });
                            history.pushState(null, "", "#contact");
                        }}
                        className="group inline-flex items-center gap-4 rounded-md bg-[#FF6E1F] px-8 py-4 text-base font-bold tracking-wider text-white shadow-lg transition-all hover:bg-[#F2733A]"
                    >
                        PARTNER WITH US
                        <span className="transition-transform group-hover:translate-x-1">
                            <ArrowIcon />
                        </span>
                    </a>
                </div>
            </div>
        </section>
    );
}

function ArrowIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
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