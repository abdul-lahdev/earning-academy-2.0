"use client";
import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  Zap,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Shield,
  Headphones,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";
import Link from "next/link";
import { courses } from "@/components/Academy/coursesData";
import CourseSelect from "@/components/GlobalComponents/CourseSelect";

const contactMethods = [
  {
    icon: Phone,
    label: "Phone Support",
    value: "+92 343 2881398",
    href: "tel:+923432881398",
    desc: "Mon – Sat, 10 AM – 7 PM",
    color: "#f41f11",
    bgColor: "rgba(244,31,17,0.06)",
    borderColor: "rgba(244,31,17,0.12)",
  },
  {
    icon: Mail,
    label: "Email Address",
    value: "academy@jetnetix.com",
    href: "mailto:academy@jetnetix.com",
    desc: "We respond within 12 hours",
    color: "#f41f11",
    bgColor: "rgba(244,31,17,0.06)",
    borderColor: "rgba(244,31,17,0.12)",
  },
  {
    icon: MapPin,
    label: "Visit Our Campus",
    value: "A-31, Block 5, Gulshan e Iqbal",
    href: "https://maps.app.goo.gl/59XzW29NTfxrMdrb9",
    desc: "Karachi, Pakistan",
    color: "#f41f11",
    bgColor: "rgba(244,31,17,0.06)",
    borderColor: "rgba(244,31,17,0.12)",
  },
];

const trustSignals = [
  { icon: Clock, text: "Response within 12 hours" },
  { icon: Shield, text: "Your data is never shared" },
  { icon: Headphones, text: "Dedicated student support" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  // Pre-select the course when arriving from an "Apply" link, e.g. /contact?course=code-ai
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("course");
    const match = courses.find((c) => c.slug === slug);
    // One-time read of the URL after mount; using useSearchParams would force the page to render client-only.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (match) setFormData((f) => ({ ...f, course: match.name }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast.success(
        "Application submitted successfully! Our team will contact you within 24 hours.",
      );
      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 16 },
    },
  };

  const inputBaseClass =
    "w-full px-4 py-3.5 rounded-2xl bg-[#fafaf9] border border-slate-200/80 text-[#120402] placeholder-slate-400 outline-none transition-all duration-300 text-[14px] font-medium";
  const inputFocusClass =
    "focus:border-[#f41f11]/40 focus:bg-white focus:shadow-[0_0_0_3px_rgba(244,31,17,0.06)]";

  return (
    <div className="bg-gradient-to-b from-[#fafaf9] via-[#f5f5f4] to-[#e7e5e4] min-h-screen text-[#120402] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-[5%] right-[10%] w-[35%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.03)_0%,transparent_60%)] blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[15%] left-[5%] w-[30%] aspect-square bg-[radial-gradient(circle_at_center,rgba(244,31,17,0.03)_0%,transparent_60%)] blur-[80px] pointer-events-none" />

      {/* ─── Hero Header ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="pt-36 pb-6 relative z-10"
      >
        <div className="w-[92%] md:w-[88%] mx-auto text-center max-w-3xl">
          {/* <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.4 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f41f11]/8 border border-[#f41f11]/15 text-[11px] font-extrabold text-[#f41f11] tracking-[0.15em] uppercase mb-5 shadow-sm"
                    >
                        <Zap className="w-3 h-3 text-[#f41f11]" />
                        GET IN TOUCH
                    </motion.div> */}

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-[#120402] tracking-tight leading-[1.1]"
          >
            Ready to Begin Your <span className="text-[#f41f11]">Journey?</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="text-[15px] sm:text-[16px] text-slate-500 mt-4 leading-[1.65] max-w-lg mx-auto font-medium"
          >
            Have questions about batches, fees, or course structures? Submit a
            registration query or reach us directly.
          </motion.p>
        </div>
      </motion.div>

      {/* ─── Contact Method Cards ─── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-[92%] md:w-[88%] mx-auto relative z-10 mb-14"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {contactMethods.map((method, idx) => {
            const MethodIcon = method.icon;
            return (
              <motion.a
                key={idx}
                variants={itemVariants}
                href={method.href}
                aria-label={`${method.label}: ${method.value}`}
                target={method.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  method.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group flex flex-col items-center text-center bg-white/80 backdrop-blur-sm border border-slate-200/60 hover:border-transparent rounded-[24px] p-6 py-8 transition-all duration-500 hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 cursor-pointer"
                style={{
                  "--card-color": method.color,
                }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg"
                  style={{
                    backgroundColor: method.bgColor,
                    border: `1px solid ${method.borderColor}`,
                    color: method.color,
                  }}
                >
                  <MethodIcon className="w-5 h-5" />
                </div>
                <span className="text-[15px] font-bold text-[#120402] mb-1 group-hover:text-[#f41f11] transition-colors duration-300">
                  {method.value}
                </span>
                <span className="text-[12px] text-slate-400 font-medium">
                  {method.desc}
                </span>
              </motion.a>
            );
          })}
        </div>
      </motion.div>

      {/* ─── Main Content: Form + Side Info ─── */}
      <div className="w-[92%] md:w-[88%] mx-auto relative z-10 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto items-start">
          {/* ─── Form Card ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="lg:col-span-7 order-1"
          >
            <div className="bg-white border border-slate-200/60 rounded-[28px] p-6 sm:p-8 md:p-10 shadow-xl shadow-black/[0.03]">
              {/* Form Header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-1.5 h-6 rounded-full bg-[#f41f11]" />
                  <h2 className="text-xl sm:text-2xl font-black text-[#120402] tracking-tight">
                    Course Registration Query
                  </h2>
                </div>
                <p className="text-[13px] text-slate-400 font-medium pl-[18px]">
                  Fill in your details and our student relations officer will
                  reach out within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row 1: Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider mb-2.5 block">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="Enter your full name"
                      className={`${inputBaseClass} ${inputFocusClass}`}
                    />
                  </div>
                  <div>
                    <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider mb-2.5 block">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => setFocusedField(null)}
                      placeholder="e.g. +92 300 1234567"
                      className={`${inputBaseClass} ${inputFocusClass}`}
                    />
                  </div>
                </div>

                {/* Row 2: Email */}
                <div>
                  <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider mb-2.5 block">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Enter your email address"
                    className={`${inputBaseClass} ${inputFocusClass}`}
                  />
                </div>

                {/* Row 3: Program Selection */}
                <div>
                  <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider mb-2.5 block">
                    Select Program
                  </label>
                  <CourseSelect
                    required
                    placeholder="Select your preferred course"
                    value={formData.course}
                    onChange={(course) =>
                      setFormData((f) => ({ ...f, course }))
                    }
                    onFocus={() => setFocusedField("course")}
                    onBlur={() => setFocusedField(null)}
                    options={[
                      ...courses.map((c) => ({
                        value: c.name,
                        label: c.name,
                        hint: c.subtitle,
                      })),
                      {
                        value: "Not sure yet",
                        label: "Not sure yet",
                        hint: "I need guidance choosing a course",
                      },
                    ]}
                  />
                </div>

                {/* Row 4: Message */}
                <div>
                  <label className="text-[12px] font-extrabold text-slate-500 uppercase tracking-wider mb-2.5 block">
                    Message / Background Info
                    <span className="text-slate-300 font-bold ml-1.5 normal-case tracking-normal">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Tell us briefly about your experience and goals"
                    className={`${inputBaseClass} ${inputFocusClass} resize-none`}
                  />
                </div>

                {/* Submit Button */}
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-[#120402] text-white py-4 rounded-2xl text-[15px] font-extrabold flex items-center justify-center gap-2.5 group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:bg-[#f41f11] shadow-lg shadow-[#120402]/10 hover:shadow-[#f41f11]/20 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>
                    {isSubmitting
                      ? "Submitting..."
                      : "Submit Registration Query"}
                  </span>
                  <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                {/* Trust Signals */}
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2">
                  {trustSignals.map((signal, idx) => {
                    const SignalIcon = signal.icon;
                    return (
                      <div
                        key={idx}
                        className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold"
                      >
                        <SignalIcon className="w-3 h-3 text-slate-300" />
                        <span>{signal.text}</span>
                      </div>
                    );
                  })}
                </div>
              </form>
            </div>
          </motion.div>

          {/* ─── Side Panel ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="lg:col-span-5 order-2 space-y-5"
          >
            {/* WhatsApp Quick Contact */}
            <a
              href="https://wa.me/923432881398?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Jetnetix%20Academy%20courses."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-white border border-slate-200/60 rounded-[22px] p-5 transition-all duration-500 hover:shadow-[0_15px_40px_-12px_rgba(37,211,102,0.15)] hover:border-[#25d366]/25 hover:-translate-y-1 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#25d366]/8 border border-[#25d366]/15 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="w-5 h-5 text-[#25d366]" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider block">
                  Prefer WhatsApp?
                </span>
                <span className="text-[15px] font-bold text-[#120402] block mt-0.5 group-hover:text-[#25d366] transition-colors duration-300">
                  Chat with us instantly
                </span>
                <span className="text-[12px] text-slate-400 font-medium">
                  Typically replies in minutes
                </span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#25d366] group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
            </a>

            {/* Operating Hours */}
            <div className="bg-white border border-slate-200/60 rounded-[22px] p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1.5 h-5 rounded-full bg-[#f41f11]" />
                <h3 className="text-[15px] font-black text-[#120402] tracking-tight">
                  Operating Hours
                </h3>
              </div>
              <div className="space-y-3">
                {[
                  {
                    day: "Monday – Friday",
                    time: "10:00 AM – 7:00 PM",
                    active: true,
                  },
                  { day: "Saturday", time: "11:00 AM – 5:00 PM", active: true },
                  { day: "Sunday", time: "Closed", active: false },
                ].map((schedule, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2.5 px-3.5 rounded-xl bg-[#fafaf9] border border-slate-100"
                  >
                    <span className="text-[13px] font-bold text-[#120402]">
                      {schedule.day}
                    </span>
                    <span
                      className={`text-[12px] font-extrabold flex items-center gap-1.5 ${schedule.active ? "text-[#120402]" : "text-slate-400"}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${schedule.active ? "bg-green-500" : "bg-slate-300"}`}
                      />
                      {schedule.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* What Happens Next */}
            <div className="bg-white border border-slate-200/60 rounded-[22px] p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1.5 h-5 rounded-full bg-[#f41f11]" />
                <h3 className="text-[15px] font-black text-[#120402] tracking-tight">
                  What Happens Next?
                </h3>
              </div>
              <div className="space-y-4">
                {[
                  {
                    step: "01",
                    title: "SRO Review",
                    desc: "Our Student Relations Officer reviews your query.",
                  },
                  {
                    step: "02",
                    title: "Personalized Call",
                    desc: "We reach out via call or WhatsApp within 24 hours.",
                  },
                  {
                    step: "03",
                    title: "Get Enrolled",
                    desc: "Choose your batch, finalize fees, and start learning.",
                  },
                ].map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-xl bg-[#f41f11]/6 border border-[#f41f11]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[11px] font-black text-[#f41f11]">
                        {step.step}
                      </span>
                    </div>
                    <div>
                      <span className="text-[13px] font-bold text-[#120402] block">
                        {step.title}
                      </span>
                      <span className="text-[12px] text-slate-400 font-medium leading-relaxed">
                        {step.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick CTA */}
            <Link
              href="/upcoming-batches"
              className="group flex items-center justify-between bg-[#120402] text-white rounded-[22px] p-5 transition-all duration-300 hover:bg-[#f41f11] shadow-lg shadow-[#120402]/10 hover:shadow-[#f41f11]/20 hover:-translate-y-0.5"
            >
              <div>
                <span className="text-[11px] font-extrabold text-white/50 uppercase tracking-wider block">
                  Not sure which course?
                </span>
                <span className="text-[15px] font-extrabold block mt-1">
                  Browse Upcoming Batches
                </span>
              </div>
              <ArrowRight className="w-5 h-5 text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ─── Embedded Map Section ─── */}
      <motion.div
        id="location"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-[92%] md:w-[88%] mx-auto relative z-10 pb-24 scroll-mt-28"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-6 rounded-full bg-[#f41f11]" />
            <h3 className="text-xl font-black text-[#120402] tracking-tight">
              Find Us on the Map
            </h3>
          </div>
          <div className="rounded-[24px] overflow-hidden border border-slate-200/60 shadow-xl shadow-black/[0.03] h-[320px] sm:h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d904.85!2d67.0939801!3d24.9205786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f20b58299bb%3A0x4a3657ac39dbfa47!2sJetnetix%20Solutions!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Jetnetix Academy Location - Gulshan-e-Iqbal, Karachi"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
