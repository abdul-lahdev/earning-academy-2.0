import nodemailer from "nodemailer";
import { getCourse } from "../../../components/Academy/coursesData.js";

// Emails course applications to the academy.
// Needs SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS in .env.local.
// APPLY_TO is optional and defaults to the academy address.
// Until they are set this returns 503 and the form offers WhatsApp instead.

const clean = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch {
        return Response.json({ error: "Invalid request" }, { status: 400 });
    }

    // Hidden field that only bots fill in
    if (body?.website) return Response.json({ ok: true });

    const course = getCourse(body?.course);
    const name = clean(body?.name, 100).replace(/\s+/g, " ");
    const phone = clean(body?.phone, 30);
    const email = clean(body?.email, 150);
    const message = clean(body?.message, 2000);
    // Only the full application form sends these
    const extras = [
        ["Age", clean(body?.age, 3)],
        ["Education / background", clean(body?.background, 300)],
        ["Previous experience", clean(body?.experience, 50)],
        ["Preferred batch / availability", clean(body?.availability, 200)],
    ].filter(([, value]) => value);

    const phoneOk = /^[+()\d\s-]+$/.test(phone) && phone.replace(/\D/g, "").length >= 10;
    const emailOk = !email || /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email);
    if (!course || !name || !phoneOk || !emailOk) {
        return Response.json({ error: "Please check your details" }, { status: 400 });
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, APPLY_TO } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
        return Response.json({ error: "Email is not set up" }, { status: 503 });
    }

    try {
        const port = Number(SMTP_PORT) || 587;
        const transport = nodemailer.createTransport({
            host: SMTP_HOST,
            port,
            secure: port === 465,
            auth: { user: SMTP_USER, pass: SMTP_PASS },
            connectionTimeout: 10000,
            greetingTimeout: 10000,
            socketTimeout: 15000,
        });
        await transport.sendMail({
            from: { name: "The Earning Academy website", address: SMTP_USER },
            to: APPLY_TO || "academy@jetnetix.com",
            replyTo: email || undefined,
            subject: `New application: ${course.name} - ${name}`,
            text: [
                `Course: ${course.name}`,
                `Name: ${name}`,
                `Phone: ${phone}`,
                `Email: ${email || "Not given"}`,
                ...extras.map(([label, value]) => `${label}: ${value}`),
                "",
                message || "No message",
            ].join("\n"),
        });
        return Response.json({ ok: true });
    } catch (error) {
        console.error("Application email failed:", error.message);
        return Response.json({ error: "Could not send" }, { status: 502 });
    }
}
