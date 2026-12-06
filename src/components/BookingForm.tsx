"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { DURATIONS, enquirySchema, type EnquiryInput } from "@/lib/enquiry";
import { availableCharacters } from "@/data/characters";
import { experiences } from "@/data/experiences";
import { btnPrimary } from "@/components/ui/styles";

// Boxed fields: a soft panel that lifts on hover and takes a red ring on focus.
const inputClass =
  "mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-base text-white [color-scheme:dark] placeholder:text-chrome/30 transition-[border-color,background-color,box-shadow] duration-300 hover:border-white/25 focus:border-mash-red focus:bg-white/[0.05] focus:outline-none focus:ring-4 focus:ring-mash-red/15 aria-[invalid=true]:border-mash-red/70";
const labelClass = "block font-mono text-[11px] uppercase tracking-[0.18em] text-chrome/60";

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
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-mash-red">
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

type Option = { value: string; label: string; hint?: string };

type ChoiceGroupProps = {
  id: keyof EnquiryInput;
  label: string;
  options: Option[];
  error?: string;
  registration: UseFormRegisterReturn;
};

// Tap-to-pick chips instead of dropdowns: every option is visible, one tap selects.
function ChoiceGroup({ id, label, options, error, registration }: ChoiceGroupProps) {
  return (
    <fieldset
      className="sm:col-span-2"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <legend className={labelClass}>{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o.value} className="relative cursor-pointer">
            <input type="radio" value={o.value} className="peer sr-only" {...registration} />
            <span
              className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97] ${
                error ? "border-mash-red/60" : "border-white/15"
              } text-chrome/75 hover:border-white/40 hover:text-white peer-checked:border-mash-red peer-checked:bg-mash-red peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white [&>svg]:hidden peer-checked:[&>svg]:block`}
            >
              <Check size={14} aria-hidden="true" />
              {o.label}
              {o.hint && <span className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">{o.hint}</span>}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-mash-red">
          {error}
        </p>
      )}
    </fieldset>
  );
}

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
    defaultValues: { character: defaultCharacter, experience: defaultExperience, duration: "" },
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
      className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
      aria-label="Booking request form"
    >
      <Field id="name" label="Your name *" error={errors.name?.message}>
        <input
          id="name"
          autoComplete="name"
          className={inputClass}
          placeholder="Your full name"
          {...a11y("name", errors.name?.message)}
          {...register("name")}
        />
      </Field>

      <Field id="company" label="Company or brand" error={errors.company?.message}>
        <input
          id="company"
          autoComplete="organization"
          className={inputClass}
          placeholder="Optional"
          {...register("company")}
        />
      </Field>

      <Field id="phone" label="WhatsApp number *" error={errors.phone?.message}>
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

      <Field id="email" label="Email *" error={errors.email?.message}>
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

      <Field id="location" label="Event location *" error={errors.location?.message}>
        <input
          id="location"
          className={inputClass}
          placeholder="Venue and city"
          {...a11y("location", errors.location?.message)}
          {...register("location")}
        />
      </Field>

      <Field id="date" label="Event date *" error={errors.date?.message}>
        <input
          id="date"
          type="date"
          min={minDate}
          className={inputClass}
          {...a11y("date", errors.date?.message)}
          {...register("date")}
        />
      </Field>

      <ChoiceGroup
        id="experience"
        label="Service *"
        error={errors.experience?.message}
        registration={register("experience")}
        options={[
          ...experiences.map((e) => ({ value: e.title, label: e.title })),
          { value: "Custom Deployment", label: "Something else" },
        ]}
      />

      <ChoiceGroup
        id="character"
        label="Robot *"
        error={errors.character?.message}
        registration={register("character")}
        options={[
          ...availableCharacters.map((c) => ({ value: c.name, label: c.name, hint: "Live" })),
          { value: "Custom Requirement", label: "Not sure yet" },
        ]}
      />

      <ChoiceGroup
        id="duration"
        label="How long * (4 hours minimum)"
        error={errors.duration?.message}
        registration={register("duration")}
        options={DURATIONS.map((d) => ({ value: d, label: d }))}
      />

      <Field
        id="requirements"
        label="Anything else"
        error={errors.requirements?.message}
        className="sm:col-span-2"
      >
        <textarea
          id="requirements"
          rows={3}
          className={inputClass}
          placeholder="Crowd size, timings, branding"
          {...a11y("requirements", errors.requirements?.message)}
          {...register("requirements")}
        />
      </Field>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <p className="order-2 text-xs text-chrome/45 sm:order-1">We reply within a working day.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className={`${btnPrimary} order-1 w-full disabled:cursor-not-allowed disabled:opacity-60 sm:order-2 sm:w-auto`}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="animate-spin" size={16} aria-hidden="true" />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <Send size={15} aria-hidden="true" />
              <span>Send booking request</span>
            </>
          )}
        </button>

        {status === "error" && (
          <p role="alert" className="order-3 text-sm text-mash-red sm:basis-full">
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
