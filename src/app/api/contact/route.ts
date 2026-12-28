import { NextResponse } from "next/server";
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const ROLE_LABELS: Record<string, string> = {
    owner: "Owner",
    "project-manager": "Project manager",
    operations: "Operations lead",
    other: "Other",
};

const NEED_LABELS: Record<string, string> = {
    overflow: "Overflow work",
    specialized: "Specialized support",
    storm: "Storm damage backlog",
    joint: "Joint project",
};

// El formulario ya limpia el HTML en el cliente, pero el endpoint es público:
// se escapa de nuevo antes de meter los datos en el cuerpo del email.
const escapeHtml = (value: unknown) =>
    String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const { name, company, role, email, phone, needType, serviceArea, message } = body;

        if (!name || !company || !email || !phone) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const roleLabel = ROLE_LABELS[role] ?? ROLE_LABELS.other;
        const needLabel = NEED_LABELS[needType] ?? NEED_LABELS.overflow;

        await resend.emails.send({
            from: 'Impact Roofing Lead <info@contact.advancedteamelite.com>',
            to: process.env.NOTIFICATION_EMAIL || 'dtalledo@advancedteamelite.com',
            subject: `New partnership inquiry: ${company} (${needLabel})`,
            html: `
                <div style="font-family: sans-serif; line-height: 1.5; color: #333;">
                    <h2 style="color: #0B2545;">New Partnership Inquiry</h2>
                    <p><strong>Company:</strong> ${escapeHtml(company)}</p>
                    <p><strong>Contact:</strong> ${escapeHtml(name)} (${escapeHtml(roleLabel)})</p>
                    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                    <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
                    <p><strong>Need:</strong> ${escapeHtml(needLabel)}</p>
                    <p><strong>Project area:</strong> ${escapeHtml(serviceArea) || 'Not provided'}</p>
                    <p><strong>Project details:</strong></p>
                    <p style="background: #f4f4f4; padding: 10px;">${escapeHtml(message) || 'No additional details.'}</p>
                </div>
            `,
        });

        return NextResponse.json({ success: true }, { status: 201 });
    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}