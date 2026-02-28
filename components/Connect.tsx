"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, MapPin, Send, CheckCircle, Loader2, AlertCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [focused, setFocused] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formsubmit.co/ajax/kratikjain1203@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Portfolio Contact Form",
          message: formData.message,
          _subject: `Portfolio: Message from ${formData.name}`,
          _template: "table",
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "kratikjain1203@gmail.com",
      href: "mailto:kratikjain1203@gmail.com",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Udaipur, Rajasthan, India",
      href: null,
    },
  ];

  const inputFields = [
    { name: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
    { name: "email", label: "Email Address", type: "email", placeholder: "john@example.com" },
    { name: "subject", label: "Subject", type: "text", placeholder: "e.g. Job Opportunity, Collaboration" },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 bg-slate-950 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full glass-card text-cyan-400 text-sm font-semibold mb-6"
          >
            Connect With Me
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-4">
            <span className="text-white">Let&apos;s Work </span>
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-lg mx-auto">
            Have an opportunity or project in mind? Send me a message directly — I&apos;ll receive it on my email.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-5 gap-10">
            {/* Left — Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="md:col-span-2 space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Send Me a Message
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  Whether it&apos;s a job opportunity, a freelance project, or just to say
                  hello — I&apos;d love to hear from you. Your message will be delivered
                  directly to my inbox.
                </p>
              </div>

              <div className="space-y-3">
                {contactInfo.map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileHover={{ x: 5 }}
                      onClick={() => contact.href && window.open(contact.href)}
                      className={`glass-card rounded-xl p-4 flex items-center gap-4 hover:border-blue-500/20 transition-all ${contact.href ? "cursor-pointer" : ""
                        }`}
                    >
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-indigo-500/20 flex items-center justify-center">
                        <Icon size={18} className="text-blue-400" />
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-wider">
                          {contact.label}
                        </div>
                        <div className="text-sm text-white font-medium mt-0.5">
                          {contact.value}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Response Time */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
                className="glass-card rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm text-slate-300 font-medium">Usually responds within 24 hours</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right — Form */}
            <motion.form
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              onSubmit={handleSubmit}
              className="md:col-span-3 space-y-4"
            >
              {inputFields.map((field) => (
                <div key={field.name} className="relative">
                  <label
                    htmlFor={field.name}
                    className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2"
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={(e) =>
                      setFormData({ ...formData, [field.name]: e.target.value })
                    }
                    onFocus={() => setFocused(field.name)}
                    onBlur={() => setFocused(null)}
                    className={`w-full px-5 py-3.5 rounded-xl bg-white/[0.03] border text-white placeholder-slate-600 transition-all outline-none text-sm ${focused === field.name
                        ? "border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                        : "border-white/5 hover:border-white/10"
                      }`}
                    placeholder={field.placeholder}
                    required={field.name !== "subject"}
                    disabled={status === "sending"}
                  />
                </div>
              ))}

              <div className="relative">
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  className={`w-full px-5 py-3.5 rounded-xl bg-white/[0.03] border text-white placeholder-slate-600 transition-all outline-none resize-none text-sm ${focused === "message"
                      ? "border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                      : "border-white/5 hover:border-white/10"
                    }`}
                  placeholder="Hi Kratik, I have an exciting opportunity I'd like to discuss with you..."
                  required
                  disabled={status === "sending"}
                />
              </div>

              {/* Submit Button with Status */}
              <motion.button
                type="submit"
                disabled={status === "sending" || status === "success"}
                whileHover={status === "idle" ? { scale: 1.02, y: -2 } : {}}
                whileTap={status === "idle" ? { scale: 0.98 } : {}}
                className={`w-full py-4 rounded-xl font-semibold text-base shadow-lg transition-all relative overflow-hidden group ${status === "success"
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-500/20 text-white"
                    : status === "error"
                      ? "bg-gradient-to-r from-red-600 to-rose-600 shadow-red-500/20 text-white"
                      : "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-blue-500/20 hover:shadow-blue-500/40 text-white"
                  }`}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {status === "idle" && (
                    <>
                      Send Message
                      <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                  {status === "sending" && (
                    <>
                      Sending...
                      <Loader2 size={16} className="animate-spin" />
                    </>
                  )}
                  {status === "success" && (
                    <>
                      Message Sent!
                      <CheckCircle size={16} />
                    </>
                  )}
                  {status === "error" && (
                    <>
                      Failed — Try Again
                      <AlertCircle size={16} />
                    </>
                  )}
                </span>
                {status === "idle" && (
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
              </motion.button>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-sm text-emerald-400"
                >
                  ✅ Your message has been delivered to Kratik&apos;s inbox!
                </motion.p>
              )}
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
