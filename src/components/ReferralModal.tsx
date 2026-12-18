"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, LoaderCircle, X } from "lucide-react";
import type { ContactId } from "@/config/contacts";

const referralSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80, "Name must be 80 characters or fewer."),
  referralCode: z
    .string()
    .trim()
    .regex(/^[A-Z0-9-]{4,24}$/i, "Use 4–24 letters, numbers, or hyphens.")
    .max(24),
  website: z.string().max(0).optional(),
});

type ReferralForm = z.infer<typeof referralSchema>;

interface ReferralModalProps {
  open: boolean;
  contactId: ContactId | null;
  destination: string | null;
  onClose: () => void;
}

export function ReferralModal({ open, contactId, destination, onClose }: ReferralModalProps) {
  const [step, setStep] = useState<"question" | "no" | "yes" | "success" | "error">("question");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  const form = useForm<ReferralForm>({
    resolver: zodResolver(referralSchema),
    defaultValues: { name: "", referralCode: "", website: "" },
  });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 20);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose, form]);

  const continueToContact = () => {
    if (destination) window.location.assign(destination);
  };

  const submitReferral = async (values: ReferralForm) => {
    if (!contactId || submitting) return;
    setSubmitting(true);
    setErrorMessage("");
    try {
      const response = await fetch("/api/referrals/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          referralCode: values.referralCode,
          contactPlatform: contactId,
          website: values.website,
        }),
      });
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          response.status === 404
            ? "The referral endpoint is unavailable. Please restart the local server and try again."
            : "The referral server returned an unexpected response.",
        );
      }
      const result = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) throw new Error(result.message || "We could not save your referral. Please try again.");
      setStep("success");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "We could not save your referral. Please try again.");
      setStep("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-md"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="referral-title"
            className="relative w-full max-w-md rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_rgba(7,20,39,0.24)] sm:p-8"
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
              aria-label="Close referral form"
            >
              <X size={18} />
            </button>

            {step === "question" && (
              <div>
                <p className="mb-3 text-3xl" aria-hidden="true">👋</p>
                <h2 id="referral-title" className="pr-8 text-2xl font-semibold text-slate-950">Hey! Quick question</h2>
                <p className="mt-3 text-slate-600">Do you have a referral code?</p>
                <div className="mt-7 grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setStep("yes")} className="rounded-xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-blue-700">YES</button>
                  <button type="button" onClick={() => setStep("no")} className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-semibold text-slate-900 transition hover:border-blue-300 hover:bg-blue-50">NO</button>
                </div>
              </div>
            )}

            {step === "no" && (
              <div>
                <h2 id="referral-title" className="pr-8 text-2xl font-semibold text-slate-950">No problem</h2>
                <p className="mt-3 text-slate-600">You can continue without entering a referral code.</p>
                <button type="button" onClick={continueToContact} className="mt-7 w-full rounded-xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-blue-700">Continue to Contact</button>
              </div>
            )}

            {step === "yes" && (
              <form onSubmit={form.handleSubmit(submitReferral)} noValidate>
                <h2 id="referral-title" className="pr-8 text-2xl font-semibold text-slate-950">Enter referral details</h2>
                <div className="mt-5 space-y-4">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-slate-700">Your Name</span>
                    <input {...form.register("name")} autoComplete="name" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
                    {form.formState.errors.name && <span className="mt-1 block text-sm text-red-600">{form.formState.errors.name.message}</span>}
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-slate-700">Referral Code</span>
                    <input {...form.register("referralCode")} autoCapitalize="characters" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 uppercase outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" />
                    {form.formState.errors.referralCode && <span className="mt-1 block text-sm text-red-600">{form.formState.errors.referralCode.message}</span>}
                  </label>
                  <input {...form.register("website")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                </div>
                <button type="submit" disabled={submitting} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
                  {submitting && <LoaderCircle className="animate-spin" size={18} />}
                  {submitting ? "Submitting..." : "Submit & Continue"}
                </button>
              </form>
            )}

            {(step === "success" || step === "error") && (
              <div>
                {step === "success" ? (
                  <>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><Check size={24} /></div>
                    <h2 id="referral-title" className="text-2xl font-semibold text-slate-950">Referral saved</h2>
                    <p className="mt-3 text-slate-600">Thank you. Your referral information was submitted successfully.</p>
                    <button type="button" onClick={continueToContact} className="mt-7 w-full rounded-xl bg-slate-950 px-4 py-3 font-semibold text-white transition hover:bg-blue-700">Continue to Contact</button>
                  </>
                ) : (
                  <>
                    <h2 id="referral-title" className="text-2xl font-semibold text-slate-950">Submission not completed</h2>
                    <p className="mt-3 text-red-600">{errorMessage}</p>
                    <div className="mt-7 grid grid-cols-2 gap-3">
                      <button type="button" onClick={() => setStep("yes")} className="rounded-xl bg-slate-950 px-4 py-3 font-semibold text-white">Try Again</button>
                      <button type="button" onClick={continueToContact} className="rounded-xl border border-slate-200 px-4 py-3 font-semibold">Continue Anyway</button>
                    </div>
                  </>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
