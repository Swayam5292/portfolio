import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { PageLayout } from "../components/layout/page-layout";
import { ScrollReveal, StaggerContainer, StaggerItem, TextReveal } from "../components/ui/scroll-reveal";
import { motion } from "framer-motion";
import { Send, Loader2, Mail, MapPin, Github, Linkedin, MessageSquare, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Subject is required").max(200),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
  {
    icon: <Mail size={20} />,
    label: "Email",
    value: "swayamkerekar@gmail.com",
    href: "mailto:swayamkerekar@gmail.com",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: <MapPin size={20} />,
    label: "Location",
    value: "India · Open to Remote",
    href: null,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: <Github size={20} />,
    label: "GitHub",
    value: "github.com/Swayam5292",
    href: "https://github.com/Swayam5292",
    color: "text-white",
    bg: "bg-white/5",
  },
  {
    icon: <Linkedin size={20} />,
    label: "LinkedIn",
    value: "Swayam Kerekar",
    href: "https://www.linkedin.com/in/swayam-kerekar-8063a334a/",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
];

export default function ContactPage() {
  const { toast } = useToast();
  const [sent, setSent] = useState(false);

  const { mutate, isPending } = useSubmitContact({
    mutation: {
      onSuccess: () => {
        setSent(true);
        reset();
        toast({
          title: "Message sent!",
          description: "Thanks for reaching out — I'll reply as soon as I can.",
        });
        setTimeout(() => setSent(false), 6000);
      },
      onError: (error: Error) => {
        toast({
          title: "Couldn't send message",
          description: error.message || "Please try again or email me directly.",
          variant: "destructive",
        });
      },
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = (data: ContactFormData) => mutate({ data });

  return (
    <PageLayout>
      <div className="pt-24 pb-20 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <ScrollReveal>
            <div className="text-center mb-10 md:mb-14">
              <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
              <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-4">
                <TextReveal text="Let's Connect" className="text-white" />
              </h1>
              <motion.div
                className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-600 mx-auto rounded-full mb-5"
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
              />
              <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
                Interested in collaborating, have a project idea, or just want to talk AI? I read every message.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid lg:grid-cols-5 gap-5 lg:gap-8">

            {/* ── LEFT: Info ── */}
            <div className="lg:col-span-2 space-y-3">
              <StaggerContainer staggerDelay={0.08}>
                {contactInfo.map((info) => (
                  <StaggerItem key={info.label} direction="right">
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="glass-card rounded-2xl p-4 flex items-center gap-3 group hover:-translate-y-0.5 active:scale-95 transition-transform"
                      >
                        <div className={`w-10 h-10 rounded-xl ${info.bg} flex items-center justify-center ${info.color} shrink-0 group-hover:scale-110 transition-transform`}>
                          {info.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] text-muted-foreground mb-0.5 uppercase tracking-wide">{info.label}</p>
                          <p className={`text-sm font-semibold truncate ${info.color}`}>{info.value}</p>
                        </div>
                      </a>
                    ) : (
                      <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${info.bg} flex items-center justify-center ${info.color} shrink-0`}>
                          {info.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] text-muted-foreground mb-0.5 uppercase tracking-wide">{info.label}</p>
                          <p className="text-sm font-semibold text-white">{info.value}</p>
                        </div>
                      </div>
                    )}
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {/* Availability */}
              <ScrollReveal delay={0.3}>
                <div className="glass-card rounded-2xl p-4 border border-emerald-500/20">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 text-sm font-semibold">Available for Internships</span>
                  </div>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    Currently seeking opportunities in AI/ML, Data Analytics & Software Development.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* ── RIGHT: Form ── */}
            <div className="lg:col-span-3">
              <ScrollReveal direction="left">
                <div className="glass-card rounded-2xl p-5 sm:p-7 relative overflow-hidden">
                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-t-2xl" />

                  {/* Success state */}
                  {sent ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-14 text-center gap-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                        className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center"
                      >
                        <CheckCircle2 size={32} className="text-emerald-400" />
                      </motion.div>
                      <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                      <p className="text-muted-foreground text-sm max-w-xs">
                        Thanks for reaching out. I'll get back to you as soon as possible.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                      <div className="flex items-center gap-2 mb-5">
                        <MessageSquare size={17} className="text-cyan-400" />
                        <h2 className="text-base font-bold text-white">Send a Message</h2>
                      </div>

                      {/* Name + Email — stack on mobile */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field label="Name" error={errors.name?.message}>
                          <input
                            {...register("name")}
                            id="name"
                            autoComplete="name"
                            className="input-field"
                            placeholder="Your name"
                          />
                        </Field>
                        <Field label="Email" error={errors.email?.message}>
                          <input
                            {...register("email")}
                            id="email"
                            type="email"
                            autoComplete="email"
                            inputMode="email"
                            className="input-field"
                            placeholder="you@example.com"
                          />
                        </Field>
                      </div>

                      <Field label="Subject" error={errors.subject?.message}>
                        <input
                          {...register("subject")}
                          id="subject"
                          className="input-field"
                          placeholder="What's this about?"
                        />
                      </Field>

                      <Field label="Message" error={errors.message?.message}>
                        <textarea
                          {...register("message")}
                          id="message"
                          rows={5}
                          className="input-field resize-none"
                          placeholder="Tell me about your project, idea, or just say hi…"
                        />
                      </Field>

                      <motion.button
                        type="submit"
                        disabled={isPending}
                        whileHover={!isPending ? { scale: 1.015 } : {}}
                        whileTap={!isPending ? { scale: 0.975 } : {}}
                        className="w-full py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.25)] hover:shadow-[0_0_28px_rgba(6,182,212,0.45)] transition-shadow flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                      >
                        {isPending ? (
                          <><Loader2 size={18} className="animate-spin" /> Sending…</>
                        ) : (
                          <><Send size={18} /> Send Message</>
                        )}
                      </motion.button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

/* Reusable field wrapper */
function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
        {label} <span className="text-cyan-400">*</span>
      </label>
      {children}
      {error && (
        <p className="text-red-400 text-xs flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-red-400 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
