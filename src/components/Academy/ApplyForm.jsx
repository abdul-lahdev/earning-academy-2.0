"use client";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";

const WHATSAPP = "923432881398";
const EMPTY = {
    name: "",
    phone: "",
    email: "",
    age: "",
    background: "",
    experience: "",
    message: "",
    availability: "",
    website: "",
};
const EXPERIENCE = ["No experience", "Basic knowledge", "Some experience"];

const labelClass = "block mb-1.5 text-[14px] font-bold text-[#0f1424]";
const inputClass =
    "w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-[16px] text-[#0f1424] placeholder:text-slate-500 outline-none transition-colors duration-200 focus:border-[#dc1a0e] focus:ring-2 focus:ring-[#dc1a0e]/20";

const Optional = () => <span className="font-medium text-slate-500"> (optional)</span>;

// `id` must be different for each form on the same page.
// `full` shows the complete application form; without it, only the short version.
export default function ApplyForm({
    slug,
    courseName,
    id = "apply",
    title = "Apply Now",
    note = "Our admissions team will get in touch with you.",
    messageLabel = "Message",
    full = false,
}) {
    const [data, setData] = useState(EMPTY);
    const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

    const field = (name) => ({
        id: `${id}-${name}`,
        name,
        value: data[name],
        onChange: (e) => setData((d) => ({ ...d, [name]: e.target.value })),
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");
        try {
            const res = await fetch("/api/apply", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...data, course: slug }),
            });
            setStatus(res.ok ? "sent" : "failed");
        } catch {
            setStatus("failed");
        }
    };

    const whatsappText = [
        `Hi, I want to apply for ${courseName} training.`,
        `Name: ${data.name}`,
        `${full ? "WhatsApp" : "Phone"}: ${data.phone}`,
        data.email && `Email: ${data.email}`,
        data.age && `Age: ${data.age}`,
        data.background && `Education / background: ${data.background}`,
        data.experience && `Previous experience: ${data.experience}`,
        data.message && `${messageLabel.replace(/\?$/, "")}: ${data.message}`,
        data.availability && `Preferred batch / availability: ${data.availability}`,
    ]
        .filter(Boolean)
        .join("\n");

    if (status === "sent") {
        return (
            <div role="status" className="rounded-3xl bg-white p-8 sm:p-10 text-[#0f1424]">
                <CheckCircle2 className="w-12 h-12 text-[#dc1a0e]" />
                <h2 className="mt-5 text-[28px] font-black tracking-[-0.03em] leading-tight">
                    Thank you, {data.name.trim()}.
                </h2>
                <p className="mt-3 text-[16px] text-slate-600 leading-relaxed">
                    We have your application for {courseName}. Our admissions team will contact you on {data.phone}.
                </p>
            </div>
        );
    }

    return (
        <form id={id} onSubmit={handleSubmit} className="scroll-mt-28 rounded-3xl bg-white p-6 sm:p-8 text-[#0f1424]">
            <h2 className="text-[26px] sm:text-[28px] font-black tracking-[-0.03em] leading-tight">{title}</h2>
            {note && <p className="mt-1.5 text-[15px] text-slate-600">{note}</p>}

            <div className={`mt-6 grid gap-4 ${full ? "sm:grid-cols-2" : ""}`}>
                <div>
                    <label htmlFor={`${id}-name`} className={labelClass}>Full Name</label>
                    <input {...field("name")} required maxLength={100} autoComplete="name" className={inputClass} />
                </div>
                <div>
                    <label htmlFor={`${id}-phone`} className={labelClass}>{full ? "WhatsApp Number" : "Phone Number"}</label>
                    <input
                        {...field("phone")}
                        required
                        type="tel"
                        minLength={10}
                        maxLength={30}
                        pattern="[+0-9 \(\)\-]{10,}"
                        title="Enter a phone number, for example 0300 1234567"
                        placeholder="0300 1234567"
                        autoComplete="tel"
                        className={inputClass}
                    />
                </div>
                <div>
                    <label htmlFor={`${id}-email`} className={labelClass}>Email Address{!full && <Optional />}</label>
                    <input {...field("email")} required={full} type="email" maxLength={150} autoComplete="email" className={inputClass} />
                </div>
                {full && (
                    <>
                        <div>
                            <label htmlFor={`${id}-age`} className={labelClass}>Age</label>
                            <input
                                {...field("age")}
                                required
                                inputMode="numeric"
                                maxLength={2}
                                pattern="[1-9][0-9]"
                                title="Enter your age in years, for example 21"
                                className={inputClass}
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor={`${id}-background`} className={labelClass}>
                                Current Education / Professional Background
                            </label>
                            <input {...field("background")} required maxLength={300} className={inputClass} />
                        </div>
                        <fieldset className="sm:col-span-2">
                            <legend className={labelClass}>Previous experience in this field?</legend>
                            <div className="flex flex-wrap gap-2">
                                {EXPERIENCE.map((option) => (
                                    <label
                                        key={option}
                                        className="relative px-4 py-2.5 rounded-xl border border-slate-300 text-[15px] font-semibold text-slate-600 cursor-pointer transition-colors duration-200 hover:border-slate-500 has-checked:border-[#dc1a0e] has-checked:bg-[#dc1a0e] has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-[#dc1a0e]/40 has-focus-visible:ring-offset-2"
                                    >
                                        <input
                                            {...field("experience")}
                                            id={undefined}
                                            type="radio"
                                            required
                                            value={option}
                                            checked={data.experience === option}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />
                                        {option}
                                    </label>
                                ))}
                            </div>
                        </fieldset>
                    </>
                )}
                <div className={full ? "sm:col-span-2" : ""}>
                    <label htmlFor={`${id}-message`} className={labelClass}>{messageLabel}{!full && <Optional />}</label>
                    <textarea {...field("message")} required={full} rows={full ? 3 : 2} maxLength={2000} className={`${inputClass} resize-none`} />
                </div>
                {full && (
                    <div className="sm:col-span-2">
                        <label htmlFor={`${id}-availability`} className={labelClass}>Preferred batch / availability</label>
                        <input
                            {...field("availability")}
                            required
                            maxLength={200}
                            placeholder="Days and times that suit you"
                            className={inputClass}
                        />
                    </div>
                )}
                {/* Trap for spam bots, hidden from people */}
                <input {...field("website")} type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            </div>

            {status === "failed" ? (
                <div role="alert" className="mt-5">
                    <p className="text-[15px] font-semibold text-[#0f1424] leading-snug">
                        We couldn&apos;t send your form. Send the same details on WhatsApp instead:
                    </p>
                    <a
                        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(whatsappText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 flex items-center justify-center gap-2 w-full px-6 py-4 rounded-2xl bg-[#0b7a3b] text-white text-[16px] font-bold hover:bg-[#096230] transition-colors duration-200"
                    >
                        <MessageCircle className="w-5 h-5" />
                        Send on WhatsApp
                    </a>
                    <button type="submit" className="mt-3 w-full py-2 text-[15px] font-bold text-slate-600 hover:text-[#dc1a0e] cursor-pointer">
                        Try again
                    </button>
                </div>
            ) : (
                <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-6 flex items-center justify-center gap-2 w-full px-5 py-4 rounded-2xl bg-[#dc1a0e] text-white text-[16px] font-bold hover:bg-[#b9140a] disabled:opacity-70 transition-colors duration-200 cursor-pointer disabled:cursor-wait"
                >
                    {status === "sending" ? "Sending..." : `Apply for ${courseName} Training`}
                    {status !== "sending" && <ArrowUpRight className="w-[18px] h-[18px] shrink-0" strokeWidth={2.5} />}
                </button>
            )}
        </form>
    );
}
