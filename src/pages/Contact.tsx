import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2 } from "lucide-react";
import PageSEO from "@/components/PageSEO";
import AnimatedSection from "@/components/AnimatedSection";
import { siteConfig } from "@/data/site";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", date: "", location: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.location.trim() || !form.message.trim()) {
      setStatus({ type: "error", text: "Please fill in all required fields before sending." });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const message = [
      "Hello Hiwa Events Manpower Solution Team,",
      "",
      "I would like to enquire about your event manpower and hospitality services.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Event Date: ${form.date}`,
      `Venue / Town: ${form.location}`,
      "",
      "Requirements:",
      form.message,
      "",
      "Please contact me regarding my enquiry.",
      "",
      "Thank you!",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setStatus({
      type: "success",
      text: "Opening WhatsApp with your enquiry details. Send the message to reach our coordination team.",
    });
    setForm({ name: "", phone: "", date: "", location: "", message: "" });
    setSubmitting(false);
  };

  return (
    <div className="pt-28 sm:pt-32 bg-background">
      <PageSEO
        title="Contact Us | Hiwa – Manpower Solutions"
        description="Request event manpower or get a quote from Hiwa Events Manpower Solution in Vengara, Malappuram, Kerala. Call +91 81297 94377 or message on WhatsApp."
      />

      <section className="section-padding pt-6">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection>
            <div className="text-center mb-10">
              <span className="eyebrow-label mb-3">Get in Touch</span>
              <h1 className="font-display font-medium text-ink-900 mb-4">
                Let&apos;s <span className="text-teal-600">Connect</span>
              </h1>
              <p className="text-ink-700 max-w-xl mx-auto text-base">
                Ready to plan your event with zero tension? Reach out via WhatsApp, phone, or the
                enquiry form below.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <AnimatedSection delay={0.06} className="lg:col-span-5">
              <div className="flex flex-col gap-4 h-full">
                <span className="text-xs text-ink-500 uppercase tracking-wider font-semibold">
                  Contact Information
                </span>

                <a
                  href={siteConfig.contact.phoneHref}
                  className="surface-card p-5 flex items-center gap-4 hover:border-teal-400 transition-colors min-h-[72px]"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-teal-600" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-500 uppercase tracking-wider font-semibold">Phone</p>
                    <p className="text-ink-900 font-semibold text-base">{siteConfig.contact.phoneDisplay}</p>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card p-5 flex items-center gap-4 hover:border-whatsapp-deep transition-colors min-h-[72px]"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={18} className="text-whatsapp-deep" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-500 uppercase tracking-wider font-semibold">WhatsApp</p>
                    <p className="text-ink-900 font-semibold text-base">Instant Event Enquiry</p>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.emailHref}
                  className="surface-card p-5 flex items-center gap-4 hover:border-teal-400 transition-colors min-h-[72px]"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-teal-600" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-500 uppercase tracking-wider font-semibold">Email</p>
                    <p className="text-ink-900 font-semibold text-base break-all">{siteConfig.contact.email}</p>
                  </div>
                </a>

                <div className="surface-card p-5 flex items-center gap-4 min-h-[72px]">
                  <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-teal-600" />
                  </div>
                  <div>
                    <p className="text-xs text-ink-500 uppercase tracking-wider font-semibold">Location</p>
                    <p className="text-ink-900 font-semibold text-base">{siteConfig.contact.location}</p>
                  </div>
                </div>

                <div className="surface-card overflow-hidden rounded-2xl flex-1 min-h-[220px]">
                  <iframe
                    src={siteConfig.contact.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, display: "block" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Hiwa Manpower Solutions — Vengara, Malappuram"
                  />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.12} className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="surface-card p-6 sm:p-8 h-full flex flex-col gap-5">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-ink-900 mb-1.5">
                    Request Manpower
                  </h2>
                  <p className="text-base text-ink-700">
                    Share your event date and venue—we will reply with a tailored crew plan.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-ink-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 placeholder:text-ink-500 text-base"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-ink-700 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 ..."
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 placeholder:text-ink-500 text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-date" className="block text-sm font-medium text-ink-700 mb-1.5">
                      Event Date *
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 text-base"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-location" className="block text-sm font-medium text-ink-700 mb-1.5">
                      Venue / Town *
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      placeholder="e.g. Vengara, Malappuram"
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 placeholder:text-ink-500 text-base"
                    />
                  </div>
                </div>

                <div className="flex-1 flex flex-col min-h-[120px]">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-ink-700 mb-1.5">
                    Event Details *
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Guest count, type of event (wedding, corporate, reception), and required roles..."
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full flex-1 min-h-[120px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 placeholder:text-ink-500 text-base resize-none"
                  />
                </div>

                {status && (
                  <div
                    role="status"
                    className={`p-4 rounded-xl border text-base flex items-start gap-2.5 ${
                      status.type === "success"
                        ? "bg-teal-50 border-teal-300 text-ink-900"
                        : "bg-surface-soft border-line text-ink-900"
                    }`}
                  >
                    {status.type === "success" && (
                      <CheckCircle2 size={18} className="text-teal-600 flex-shrink-0 mt-0.5" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full"
                >
                  <MessageCircle size={17} />
                  <span>{submitting ? "Opening WhatsApp..." : "Send via WhatsApp"}</span>
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
