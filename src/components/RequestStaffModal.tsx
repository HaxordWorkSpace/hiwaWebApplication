import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageCircle, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/site";

interface Props {
  open: boolean;
  onClose: () => void;
  service?: string;
}

const serviceOptions = [
  "Catering Staff",
  "Hosts & Hostesses",
  "Event Captains",
  "Floor & Guest-Flow Crew",
  "Hosting Boys & Girls",
  "Full Event Manpower Package",
];

const RequestStaffModal = ({ open, onClose, service }: Props) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: service || "",
    date: "",
    location: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: service || prev.service }));
  }, [service]);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      setErrorMsg("");
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("https://hiwa-user-management-backend.onrender.com/api/v1/enquires", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          date: form.date || new Date().toISOString().slice(0, 10),
          location: form.location || "Kerala",
          message: `Service: ${form.service || "General Enquiry"}${form.message ? ` | ${form.message}` : ""}`,
        }),
      });

      if (!res.ok) {
        throw new Error("Could not submit enquiry online.");
      }

      setSubmitted(true);
      setForm({ name: "", phone: "", service: "", date: "", location: "", message: "" });
    } catch {
      setErrorMsg("Network delay — tap WhatsApp below for an instant reply.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello Hiwa Manpower Solutions, I need ${form.service || "event staff"}${
      form.date ? ` on ${form.date}` : ""
    }${form.location ? ` at ${form.location}` : ""}. Name: ${form.name || "-"}, Phone: ${form.phone || "-"}. ${form.message}`
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-teal-950/60 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="request-staff-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="surface-card w-full max-w-md p-6 sm:p-8 relative max-h-[90svh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="eyebrow-label mb-1">Quick Enquiry</p>
                <h3 id="request-staff-title" className="font-display text-2xl font-semibold text-ink-900">
                  Request Staff / Get Quote
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="min-w-[44px] min-h-[44px] rounded-xl text-ink-500 hover:text-ink-900 hover:bg-surface-soft flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-600">
                  <CheckCircle2 size={28} />
                </div>
                <h4 className="font-display text-xl font-semibold text-ink-900">Enquiry Received</h4>
                <p className="text-base text-ink-700">
                  Thank you! Our coordination team will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-primary w-full"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 placeholder:text-ink-500 text-base"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp Number *"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 placeholder:text-ink-500 text-base"
                />
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  required
                  aria-label="Select Service"
                  className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 text-base"
                >
                  <option value="">Select Required Manpower *</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="date"
                    aria-label="Event Date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 text-base"
                  />
                  <input
                    type="text"
                    placeholder="Event Location"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full min-h-[44px] px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 placeholder:text-ink-500 text-base"
                  />
                </div>
                <textarea
                  placeholder="Guest count, shift timing, or notes (optional)"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-surface-soft border border-line text-ink-900 placeholder:text-ink-500 text-base resize-none"
                />

                {errorMsg && (
                  <p className="text-sm text-ink-900 bg-teal-50 border border-teal-200 rounded-xl px-3 py-2">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-1 space-y-2.5">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary w-full"
                  >
                    <Send size={16} />
                    <span>{submitting ? "Sending Request..." : "Submit Request"}</span>
                  </button>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full"
                  >
                    <MessageCircle size={16} className="text-whatsapp-deep" />
                    <span>Send Directly via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RequestStaffModal;
