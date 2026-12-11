import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, Loader2 } from "lucide-react";
import { createEnquiry } from "@/lib/server-fns";
import { NIGERIAN_STATES, SERVICE_INTERESTS } from "@/content/site";

const empty = {
  full_name: "",
  phone: "",
  email: "",
  state: "",
  service: "",
  message: "",
};

const submitErrorMessages = {
  ENQUIRY_BACKEND_NOT_CONFIGURED:
    "Our enquiry service is not set up yet. Please call or email us directly.",
  ENQUIRY_RATE_LIMITED:
    "We have received several enquiries from this connection. Please wait a while and try again.",
  ENQUIRY_RATE_LIMIT_UNAVAILABLE:
    "We could not verify your request just now. Please try again shortly.",
  ENQUIRY_BACKEND_UNAVAILABLE:
    "Our enquiry service is temporarily unavailable. Please try again shortly.",
  ENQUIRY_SUBMISSION_FAILED:
    "We could not save your enquiry. Please try again or contact us directly.",
};

export default function EnquiryForm({ defaultMessage = "", source = "contact" }) {
  const send = useServerFn(createEnquiry);
  const [values, setValues] = useState({ ...empty, message: defaultMessage });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (values.full_name.trim().length < 2 || values.phone.trim().length < 6) {
      setError("Please add your name and a phone number we can reach you on.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const result = await send({ data: { ...values, source } });
      if (!result?.id) throw new Error("ENQUIRY_SUBMISSION_FAILED");
      setStatus("sent");
    } catch (submitError) {
      setStatus("error");
      setError(
        submitErrorMessages[submitError?.message] ??
          "Please check your details and try again.",
      );
    }
  };

  if (status === "sent") {
    return (
      <div className="border border-border bg-background p-8 lg:p-10">
        <span className="flex h-11 w-11 items-center justify-center bg-primary text-primary-foreground">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-6 font-heading text-2xl font-semibold tracking-tight">
          Message received.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          An engineer will call or email you back within one working day. If it is urgent, reply to
          that message with your address and we will prioritise it.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues({ ...empty });
            setStatus("idle");
          }}
          className="mt-7 inline-flex min-h-[48px] items-center border border-border px-5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors hover:border-foreground"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldClass =
    "w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";

  return (
    <form onSubmit={handleSubmit} className="border border-border bg-background p-6 lg:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Full name *
          </span>
          <input
            className={`mt-2 ${fieldClass}`}
            value={values.full_name}
            onChange={update("full_name")}
            placeholder="Chidi Okonkwo"
            autoComplete="name"
            maxLength={120}
          />
        </label>
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Phone / WhatsApp *
          </span>
          <input
            className={`mt-2 ${fieldClass}`}
            value={values.phone}
            onChange={update("phone")}
            placeholder="0803 000 0000"
            inputMode="tel"
            autoComplete="tel"
            maxLength={40}
          />
        </label>
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Email
          </span>
          <input
            className={`mt-2 ${fieldClass}`}
            value={values.email}
            onChange={update("email")}
            placeholder="you@example.com"
            inputMode="email"
            autoComplete="email"
            maxLength={160}
          />
        </label>
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            State
          </span>
          <select className={`mt-2 ${fieldClass}`} value={values.state} onChange={update("state")}>
            <option value="">Select a state</option>
            {NIGERIAN_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            What do you need?
          </span>
          <select
            className={`mt-2 ${fieldClass}`}
            value={values.service}
            onChange={update("service")}
          >
            <option value="">Select a service</option>
            {SERVICE_INTERESTS.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Tell us about the building and what you run
          </span>
          <textarea
            className={`mt-2 min-h-[130px] ${fieldClass}`}
            value={values.message}
            onChange={update("message")}
            placeholder="Three bedrooms, fridge, freezer, two air conditioners, fans and lights. Generator runs about six hours a day."
            maxLength={2000}
          />
        </label>
      </div>

      {error && <p className="mt-4 text-sm text-destructive">{error}</p>}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-[52px] items-center justify-center gap-2 bg-accent px-7 font-heading text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 disabled:opacity-60"
        >
          {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
          {status === "sending" ? "Sending…" : "Send to an engineer"}
        </button>
        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          We only use your details to reply about this enquiry. No lists, no resale.
        </p>
      </div>
    </form>
  );
}