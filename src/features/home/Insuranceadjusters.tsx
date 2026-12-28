"use client";

import Image from "next/image";

const POINTS = [
    {
        title: "Fully Insured",
        description: "General liability and workers' comp coverage on every crew.",
        icon: <ShieldIcon />,
    },
    {
        title: "Certificates Fast",
        description: "Certificates of insurance delivered within 24 hours.",
        icon: <TagIcon />,
    },
    {
        title: "Safety First",
        description: "Safety-trained crews following strict job-site protocols.",
        icon: <CheckIcon />,
    },
    {
        title: "Clear Reporting",
        description: "Progress photos and close-out reports on every project.",
        icon: <CameraIcon />,
    },
];

export default function InsuranceAdjusters() {
    return (
        <section id="compliance" className="w-full bg-white py-20 lg:py-28">
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
                {/* Izquierda — copy + cards */}
                <div>
                    <h2 className="font-jost text-4xl font-extrabold leading-tight text-[#0B2545] lg:text-5xl">
                        Insured, Compliant,
                        <br />
                        Ready for Your Site.
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-[#0B2545]/70 lg:text-base">
                        Insurance and compliance aren&apos;t an afterthought. Every
                        crew is covered and documented{" "}
                        <span className="font-semibold text-[#F2733A]">
                            so your projects and your reputation stay protected.
                        </span>
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
                        {POINTS.map((point) => (
                            <div
                                key={point.title}
                                className="rounded-md border-l-4 border-[#FF6E1F] bg-[#0B2545]/5 p-4"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-sm font-bold text-[#0B2545] sm:text-base">
                                        {point.title}
                                    </h3>
                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#F2733A] text-white">
                                        {point.icon}
                                    </span>
                                </div>
                                <p className="mt-2 text-xs leading-relaxed text-[#0B2545]/60 sm:text-sm">
                                    {point.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Derecha — foto con CTA flotante */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg sm:aspect-[16/10] lg:aspect-[4/5]">
                    <Image
                        src="/assets/features/home/insurance/insurance.webp"
                        alt="Insured roofing crew working on a job site"
                        fill
                        className="object-cover"
                    />

                    <a
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            document
                                .getElementById("contact")
                                ?.scrollIntoView({ behavior: "smooth" });
                            history.pushState(null, "", "#contact");
                        }}
                        className="absolute bottom-5 right-5 flex items-center gap-2 rounded-md bg-[#0B2545] px-5 py-3 text-sm font-semibold tracking-wide text-white transition-transform hover:scale-[1.03]"
                    >
                        PARTNER WITH US
                        <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-[#F2733A] text-white">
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
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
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

function TagIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
                d="M12.5 3H5a2 2 0 0 0-2 2v7.5L12.5 22l9.5-9.5L12.5 3Z"
                stroke="white"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            <circle cx="8" cy="8" r="1.3" fill="white" />
        </svg>
    );
}

function CameraIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
                d="M4 8h3l2-2h6l2 2h3v11H4V8Z"
                stroke="white"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            <circle cx="12" cy="13.5" r="3.2" stroke="white" strokeWidth="1.8" />
        </svg>
    );
}

function PhoneIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
                d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3Z"
                stroke="white"
                strokeWidth="1.6"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function CheckIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
                d="M5 13l4 4L19 7"
                stroke="white"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function ShieldIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
    );
}