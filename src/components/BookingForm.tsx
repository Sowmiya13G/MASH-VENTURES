"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { DURATIONS, enquirySchema, type EnquiryInput } from "@/lib/enquiry";
import { availableCharacters } from "@/data/characters";
import { experiences } from "@/data/experiences";
import { btnPrimary } from "@/components/ui/styles";

const inputClass =
  "w-full rounded-lg border border-white/15 bg-black/40 px-3.5 sm:px-4 py-3 sm:py-3.5 text-base text-white placeholder:text-chrome/40 transition focus:border-mash-red focus:outline-none aria-[invalid=true]:border-mash-red [&>option]:bg-zinc-900 [&>option]:text-white";
const labelClass = "mb-1.5 sm:mb-2 block text-xs font-semibold uppercase tracking-widest text-chrome/70 font-tech";

type FieldProps = {
  id: keyof EnquiryInput;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

function Field({ id, label, error, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-mash-red font-tech">
          {error}
        </p>
      )}
    </div>
  );
}

const a11y = (id: string, error?: string) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

type BookingFormProps = {
  defaultCharacter?: string;
  defaultExperience?: string;
  whatsappHref?: string;
};

type Status = "idle" | "sending" | "error";

export default function BookingForm({
  defaultCharacter = "",
  defaultExperience = "",
  whatsappHref = "",
}: BookingFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [minDate, setMinDate] = useState<string | undefined>();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { character: defaultCharacter, experience: defaultExperience },
  });

  useEffect(() => {
    // Computed on the client so the statically generated page never has a stale "today".
    queueMicrotask(() => {
      setMinDate(new Date().toISOString().split("T")[0]);
    });

    const params = new URLSearchParams(window.location.search);
    const character = availableCharacters.find((c) => c.slug === params.get("character"));
    const experience = experiences.find((e) => e.title === params.get("type"));
    if (character) setValue("character", character.name);
    if (experience) setValue("experience", experience.title);
  }, [setValue]);

  async function onSubmit(values: EnquiryInput) {
    if (status === "sending") return;

    setStatus("sending");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data: { ok?: boolean; error?: string } = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Transmission failed. Please try again.");
      }

      reset({
        name: "",
        company: "",
        phone: "",
        email: "",
        location: "",
        date: "",
        experience: "",
        character: "",
        duration: "",
        requirements: "",
        website: "",
      });

      setStatus("idle");

      toast.success("Transmission Received", {
        description: "Mission request logged. Our team will contact you shortly.",
        duration: 6000,
      });

      (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.("event", "generate_lead", {
        event_category: "booking",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Transmission failed. Please try again.";

      setServerError(errorMessage);
      setStatus("error");

      toast.error("Transmission Failed", {
        description: errorMessage,
        duration: 6000,
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      aria-label="Mission booking request form"
    >
      <Field id="name" label="Contact Name *" error={errors.name?.message}>
        <input
          id="name"
          autoComplete="name"
          className={inputClass}
          placeholder="Your full name"
          {...a11y("name", errors.name?.message)}
          {...register("name")}
        />
      </Field>

      <Field id="company" label="Organisation / Brand" error={errors.company?.message}>
        <input
          id="company"
          autoComplete="organization"
          className={inputClass}
          placeholder="Optional"
          {...register("company")}
        />
      </Field>

      <Field id="phone" label="WhatsApp Number *" error={errors.phone?.message}>
        <input
          id="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          className={inputClass}
          placeholder="+91 98765 43210"
          {...a11y("phone", errors.phone?.message)}
          {...register("phone")}
        />
      </Field>

      <Field id="email" label="Email Transmission *" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className={inputClass}
          placeholder="you@company.com"
          {...a11y("email", errors.email?.message)}
          {...register("email")}
        />
      </Field>

      <Field id="location" label="Deployment Location *" error={errors.location?.message}>
        <input
          id="location"
          className={inputClass}
          placeholder="Venue and City"
          {...a11y("location", errors.location?.message)}
          {...register("location")}
        />
      </Field>

      <Field id="date" label="Deployment Date *" error={errors.date?.message}>
        <input
          id="date"
          type="date"
          min={minDate}
          className={inputClass}
          {...a11y("date", errors.date?.message)}
          {...register("date")}
        />
      </Field>

      <Field id="experience" label="Select Mission Protocol *" error={errors.experience?.message}>
        <select
          id="experience"
          className={inputClass}
          {...a11y("experience", errors.experience?.message)}
          {...register("experience")}
        >
          <option value="">Select a protocol</option>
          {experiences.map((e) => (
            <option key={e.slug} value={e.title}>
              {e.title}
            </option>
          ))}
          <option value="Custom Deployment">Custom Deployment</option>
        </select>
      </Field>

      <Field id="character" label="Select Robotic Unit *" error={errors.character?.message}>
        <select
          id="character"
          className={inputClass}
          {...a11y("character", errors.character?.message)}
          {...register("character")}
        >
          <option value="">Select a unit</option>
          {availableCharacters.map((c) => (
            <option key={c.slug} value={c.name}>
              {c.name}
            </option>
          ))}
          <option value="Custom Requirement">Custom Requirement</option>
        </select>
      </Field>

      <Field id="duration" label="Deployment Duration *" error={errors.duration?.message} className="sm:col-span-2">
        <select
          id="duration"
          className={inputClass}
          {...a11y("duration", errors.duration?.message)}
          {...register("duration")}
        >
          <option value="">Select duration</option>
          {DURATIONS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="requirements"
        label="Mission Specifications"
        error={errors.requirements?.message}
        className="sm:col-span-2"
      >
        <textarea
          id="requirements"
          rows={3}
          className={inputClass}
          placeholder="Venue, crowd size, or branding notes"
          {...a11y("requirements", errors.requirements?.message)}
          {...register("requirements")}
        />
      </Field>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className={`${btnPrimary} min-h-11 w-full disabled:opacity-60 disabled:cursor-not-allowed sm:w-auto text-xs`}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="animate-spin" size={16} aria-hidden="true" />
              <span>TRANSMITTING...</span>
            </>
          ) : (
            <>
              <Send size={15} aria-hidden="true" />
              <span>TRANSMIT MISSION REQUEST</span>
            </>
          )}
        </button>

        {status === "error" && (
          <p role="alert" className="mt-4 text-sm text-mash-red font-tech">
            {serverError}{" "}
            {whatsappHref && (
              <a href={whatsappHref} className="underline hover:text-white" target="_blank" rel="noopener noreferrer">
                Message us on WhatsApp instead.
              </a>
            )}
          </p>
        )}
      </div>
    </form>
  );
}
