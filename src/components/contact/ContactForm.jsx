import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

export default function ContactForm() {
  const location = useLocation();
  const initialSubject = location.state?.subject || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: initialSubject,
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (location.state?.subject) {
      setFormData((prev) => ({
        ...prev,
        subject: location.state.subject,
      }));
      setStatus("idle");
      setErrorMessage("");
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          _subject: `Tunken Elevators: ${formData.subject}`,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        const data = await response.json().catch(() => null);
        setStatus("error");
        setErrorMessage(
          data?.errors?.[0]?.message ||
            "Something went wrong sending your message. Please try again or call us directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error. Please check your connection and try again."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-md shadow-slate-900/5 flex flex-col items-center justify-center text-center space-y-4 min-h-[420px]">
        <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
          Inquiry Received
        </h3>
        <p className="text-slate-600 text-sm max-w-sm leading-relaxed">
          Thank you for reaching out to Tunken Elevators. Our engineering team
          will review your request and respond shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 inline-flex items-center justify-center bg-slate-950 hover:bg-slate-800 active:scale-[0.98] text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-md shadow-slate-900/5 space-y-6"
    >
      <div className="space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
          Send a Message
        </span>
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
          Request a Quote or Support
        </h3>
      </div>

      {status === "error" && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            disabled={status === "submitting"}
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Chinedu Okafor"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none disabled:opacity-60 transition-all"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            disabled={status === "submitting"}
            value={formData.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none disabled:opacity-60 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            disabled={status === "submitting"}
            value={formData.phone}
            onChange={handleChange}
            placeholder="+234 800 000 0000"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none disabled:opacity-60 transition-all"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="subject"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
          >
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            disabled={status === "submitting"}
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g. Quote request: Passenger Elevators"
            className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none disabled:opacity-60 transition-all"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700"
        >
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          disabled={status === "submitting"}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your building, number of floors, lift type, or maintenance needs..."
          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none disabled:opacity-60 transition-all resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed text-slate-950 font-semibold text-sm px-7 py-3.5 rounded-xl shadow-md shadow-amber-500/20 hover:shadow-lg hover:shadow-amber-500/25 transition-all"
      >
        {status === "submitting" ? (
          <>
            Sending...
            <Loader2 className="w-4 h-4 animate-spin" />
          </>
        ) : (
          <>
            Send Inquiry
            <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </>
        )}
      </button>
    </form>
  );
}