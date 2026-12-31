'use client';

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const ROLES = [
    { value: "owner", label: "Owner" },
    { value: "project-manager", label: "Project manager" },
    { value: "operations", label: "Operations lead" },
    { value: "other", label: "Other" },
] as const;

const NEEDS = [
    { value: "overflow", label: "Overflow work" },
    { value: "specialized", label: "Specialized support" },
    { value: "storm", label: "Storm damage backlog" },
    { value: "joint", label: "Joint project" },
] as const;

type FormData = {
    fullName: string;
    company: string;
    role: (typeof ROLES)[number]["value"];
    phone: string;
    email: string;
    needType: (typeof NEEDS)[number]["value"];
    serviceArea: string;
    notes: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialFormData: FormData = {
    fullName: "",
    company: "",
    role: "owner",
    phone: "",
    email: "",
    needType: "overflow",
    serviceArea: "",
    notes: "",
};

export default function ContactUs() {
    const sectionRef = useRef<HTMLElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [errors, setErrors] = useState<FormErrors>({});
    const [isLoading, setIsLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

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

    const handleInputChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
    };

    const validateForm = (): FormData | null => {
        const clean = (v: string) => v.trim().replace(/<[^>]*>?/gm, "");
        const sanitized: FormData = {
            fullName: clean(formData.fullName),
            company: clean(formData.company),
            role: formData.role,
            phone: formData.phone.trim(),
            email: formData.email.trim(),
            needType: formData.needType,
            serviceArea: clean(formData.serviceArea),
            notes: clean(formData.notes),
        };

        const newErrors: FormErrors = {};

        if (!sanitized.fullName || sanitized.fullName.length < 2) {
            newErrors.fullName = "Please enter a valid name.";
        } else if (!/^[a-zA-ZÀ-ÿ\s'-]+$/.test(sanitized.fullName)) {
            newErrors.fullName = "Name must contain only letters.";
        } else if (sanitized.fullName.length > 60) {
            newErrors.fullName = "Name is too long (max 60 characters).";
        }

        const rawPhone = sanitized.phone.replace(/\D/g, "");
        if (!rawPhone) {
            newErrors.phone = "Phone number is required.";
        } else if (rawPhone.length < 10) {
            newErrors.phone = "Phone number must be at least 10 digits.";
        } else if (rawPhone.length > 15) {
            newErrors.phone = "Phone number is too long.";
        }

        if (!sanitized.email) {
            newErrors.email = "Email address is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sanitized.email)) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (!sanitized.company || sanitized.company.length < 2) {
            newErrors.company = "Please enter your company name.";
        } else if (sanitized.company.length > 80) {
            newErrors.company = "Company name is too long (max 80 characters).";
        }

        if (sanitized.serviceArea.length > 120) {
            newErrors.serviceArea = "Service area is too long (max 120 characters).";
        }

        if (sanitized.notes.length > 500) {
            newErrors.notes = "Notes are too long (max 500 characters).";
        }

        setErrors(newErrors);
        return Object.values(newErrors).some(Boolean) ? null : sanitized;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitError(null);

        const cleanData = validateForm();
        if (!cleanData) return;

        setIsLoading(true);
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: cleanData.fullName,
                    company: cleanData.company,
                    role: cleanData.role,
                    email: cleanData.email,
                    phone: cleanData.phone,
                    needType: cleanData.needType,
                    serviceArea: cleanData.serviceArea,
                    message: cleanData.notes,
                }),
            });

            if (!response.ok) throw new Error("Error en el envío");
            setSubmitted(true);
        } catch (error) {
            console.error(error);
            setSubmitError(
                "There was an error sending the form. Please try again later."
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section ref={sectionRef} id="contact" className="w-full bg-white py-20 lg:py-28">
            <div className="mx-auto max-w-6xl px-6 lg:px-10">

                {/* 1. Fila 1 — Cabecera de texto (Entrada desde arriba - Tiempo 0ms) */}
                <div
                    style={{ willChange: 'transform, opacity' }}
                    className={`max-w-2xl transition-all duration-1000 ease-out ${
                        hasAnimated
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 -translate-y-10'
                    }`}
                >
                    <p className="text-sm font-bold tracking-[0.15em] text-[#F2733A]">
                        READY TO PARTNER?
                    </p>
                    <h2 className="mt-3 font-jost text-4xl font-extrabold leading-tight text-[#0B2545] lg:text-5xl">
                        Let&apos;s Talk About
                        <br />
                        Your Next Project
                    </h2>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-[#0B2545]/70">
                        Tell us about your company and the work you need covered. Our
                        team will reach out to schedule a partnership call.
                    </p>
                </div>

                {/* Fila 2 — foto | form, dos columnas */}
                <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">

                    {/* 2. Izquierda — Foto (Entrada desde la IZQUIERDA - Retraso de 300ms) */}
                    <div
                        style={{ willChange: 'transform, opacity' }}
                        className={`relative aspect-[4/3] w-full overflow-hidden rounded-lg lg:aspect-auto lg:h-full transition-all duration-1000 delay-300 ease-out ${
                            hasAnimated
                                ? 'opacity-100 translate-x-0'
                                : 'opacity-0 -translate-x-12'
                        }`}
                    >
                        <Image
                            src="/assets/features/home/contact/contact-roof-alt.webp"
                            alt="Roofing crew working on a roof under a clear blue sky"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* 3. Derecha — Formulario (Entrada desde la DERECHA - Retraso de 600ms) */}
                    <div
                        style={{ willChange: 'transform, opacity' }}
                        className={`transition-all duration-1000 delay-600 ease-out ${
                            hasAnimated
                                ? 'opacity-100 translate-x-0'
                                : 'opacity-0 translate-x-12'
                        }`}
                    >
                        {submitted ? (
                            <div className="flex h-full flex-col items-center justify-center rounded-lg border border-[#0B2545]/10 bg-[#EEF2F6] px-8 py-16 text-center">
                                <h3 className="font-jost text-2xl font-bold text-[#0B2545]">
                                    Thank you!
                                </h3>
                                <p className="mt-2 max-w-sm text-sm text-[#0B2545]/70">
                                    We received your request. Our team will reach out
                                    shortly to schedule your partnership call.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <FormField id="fullName" label="Full name" required error={errors.fullName}>
                                        <input
                                            id="fullName"
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleInputChange}
                                            className={inputClasses(!!errors.fullName)}
                                        />
                                    </FormField>
                                    <FormField id="company" label="Company" required error={errors.company}>
                                        <input
                                            id="company"
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleInputChange}
                                            className={inputClasses(!!errors.company)}
                                        />
                                    </FormField>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <FormField id="phone" label="Phone number" required error={errors.phone}>
                                        <input
                                            id="phone"
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className={inputClasses(!!errors.phone)}
                                        />
                                    </FormField>
                                    <FormField id="email" label="Email" required error={errors.email}>
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            className={inputClasses(!!errors.email)}
                                        />
                                    </FormField>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <FormField id="role" label="Your role">
                                        <select
                                            id="role"
                                            name="role"
                                            value={formData.role}
                                            onChange={handleInputChange}
                                            className={`${inputClasses(false)} cursor-pointer`}
                                        >
                                            {ROLES.map((r) => (
                                                <option key={r.value} value={r.value}>
                                                    {r.label}
                                                </option>
                                            ))}
                                        </select>
                                    </FormField>
                                    <FormField id="needType" label="What do you need?">
                                        <select
                                            id="needType"
                                            name="needType"
                                            value={formData.needType}
                                            onChange={handleInputChange}
                                            className={`${inputClasses(false)} cursor-pointer`}
                                        >
                                            {NEEDS.map((n) => (
                                                <option key={n.value} value={n.value}>
                                                    {n.label}
                                                </option>
                                            ))}
                                        </select>
                                    </FormField>
                                </div>

                                <FormField
                                    id="serviceArea"
                                    label="Project area (city or county)"
                                    error={errors.serviceArea}
                                >
                                    <input
                                        id="serviceArea"
                                        type="text"
                                        name="serviceArea"
                                        value={formData.serviceArea}
                                        onChange={handleInputChange}
                                        className={inputClasses(!!errors.serviceArea)}
                                    />
                                </FormField>

                                <FormField id="notes" label="Project details" error={errors.notes}>
                                    <textarea
                                        id="notes"
                                        name="notes"
                                        value={formData.notes}
                                        onChange={handleInputChange}
                                        rows={4}
                                        className={`${inputClasses(!!errors.notes)} resize-none`}
                                    />
                                </FormField>

                                {submitError && (
                                    <p className="text-sm text-[#C2410C]">{submitError}</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="mt-2 cursor-pointer flex w-full items-center justify-center gap-2 rounded-md bg-[#F2733A] py-4 text-sm font-bold tracking-wide text-white transition-transform hover:scale-[1.01] disabled:opacity-70"
                                >
                                    {isLoading ? (
                                        <svg
                                            className="h-5 w-5 animate-spin text-white"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                            />
                                        </svg>
                                    ) : (
                                        "REQUEST A PARTNERSHIP CALL"
                                    )}
                                </button>

                                <a
                                    href="tel:+18156662286"
                                    className="mx-auto mt-1 flex items-center gap-2 rounded-md border border-[#0B2545]/30 px-6 py-2.5 text-sm text-[#0B2545]"
                                >
                                    Or call us{" "}
                                    <span className="font-bold">(815) 666-2286</span>
                                </a>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

const inputClasses = (hasError: boolean) =>
    `w-full rounded-md border ${
        hasError ? "border-[#C2410C]" : "border-[#0B2545]/20"
    } bg-white px-4 py-3 text-sm text-[#0B2545] outline-none transition-colors focus:border-[#F2733A]`;

function FormField({
                       id,
                       label,
                       required,
                       error,
                       children,
                   }: {
    id: string;
    label: string;
    required?: boolean;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label
                htmlFor={id}
                className="mb-1.5 block text-xs font-medium text-[#0B2545]/60"
            >
                {label}
                {required && <span className="ml-0.5 text-[#F2733A]">*</span>}
            </label>
            {children}
            {error && <p className="mt-1 text-xs text-[#C2410C]">{error}</p>}
        </div>
    );
}