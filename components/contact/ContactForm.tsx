"use client";

import {
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { submitContact } from "@/app/contact/actions";
import {
  contactInitialState,
  contactSchema,
  PROJECT_TYPES,
  type ContactInput,
} from "@/lib/validation";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/cn";
import { SubmitButton } from "@/components/contact/SubmitButton";

const inputBase =
  "w-full min-h-11 rounded-sm border border-border bg-surface-muted px-4 py-3 text-base text-text transition-[border-color,box-shadow] duration-[var(--dur-fast)] placeholder:text-subtle focus:outline-none focus:border-muted focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-accent)_18%,transparent)]";

const inputError =
  "border-error focus:border-error focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--color-error)_18%,transparent)]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span
      id={id}
      className="flex items-center gap-1.5 text-[0.8125rem] text-error"
    >
      <AlertCircle size={14} strokeWidth={2} aria-hidden="true" />
      {message}
    </span>
  );
}

type FieldName = keyof ContactInput;
type ClientErrors = Partial<Record<FieldName, string>>;

const FIELD_KEYS: Record<FieldName, true> = {
  name: true,
  email: true,
  projectType: true,
  message: true,
};

const FIELDS = Object.keys(FIELD_KEYS) as FieldName[];

const MESSAGE_SETTLE_MS = 1000;

function validateField(field: FieldName, value: string): string | undefined {
  const result = contactSchema.shape[field].safeParse(value);
  return result.success ? undefined : result.error.issues[0]?.message;
}

function readForm(form: HTMLFormElement): Record<FieldName, string> {
  const data = new FormData(form);
  const read = (key: FieldName) => {
    const value = data.get(key);
    return typeof value === "string" ? value : "";
  };

  return {
    name: read("name"),
    email: read("email"),
    projectType: read("projectType"),
    message: read("message"),
  };
}

export function ContactForm() {
  const [state, formAction] = useActionState(
    submitContact,
    contactInitialState,
  );
  const uid = useId();
  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    projectType: `${uid}-project-type`,
    message: `${uid}-message`,
    nameErr: `${uid}-name-err`,
    emailErr: `${uid}-email-err`,
    projectTypeErr: `${uid}-project-type-err`,
    messageErr: `${uid}-message-err`,
    status: `${uid}-status`,
  };

  const [clientErrors, setClientErrors] = useState<ClientErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {},
  );

  const [announcedCount, setAnnouncedCount] = useState<number | null>(null);

  const messageTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearMessageTimer = () => {
    if (messageTimer.current) {
      clearTimeout(messageTimer.current);
      messageTimer.current = null;
    }
  };

  useEffect(() => clearMessageTimer, []);

  const formError = state.ok ? undefined : state.formError;
  const values = state.ok ? undefined : state.values;
  const serverErrors = state.ok ? {} : state.errors;

  const fieldError = (field: FieldName): string | undefined => {
    if (clientErrors[field]) return clientErrors[field];
    if (touched[field]) return undefined;
    return serverErrors[field]?.[0];
  };

  const revalidate = (field: FieldName, value: string) => {
    setClientErrors((prev) => ({
      ...prev,
      [field]: validateField(field, value),
    }));
  };

  const handleBlur = (field: FieldName, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    revalidate(field, value);
  };

  const handleChange = (field: FieldName, value: string) => {
    // Only re-check after the field has been touched, so typing a first name
    // does not flash an error before the visitor is done.
    if (!touched[field]) return;
    revalidate(field, value);
  };

  const handleMessageChange = (value: string) => {
    clearMessageTimer();

    if (!validateField("message", value)) {
      setClientErrors((prev) => {
        const next = { ...prev };
        delete next.message;
        return next;
      });
      return;
    }

    messageTimer.current = setTimeout(() => {
      setTouched((prev) => ({ ...prev, message: true }));
      revalidate("message", value);
    }, MESSAGE_SETTLE_MS);
  };

  const handleMessageBlur = (value: string) => {
    clearMessageTimer();
    handleBlur("message", value);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    clearMessageTimer();
    const data = readForm(event.currentTarget);
    const next: ClientErrors = {};

    for (const field of FIELDS) {
      next[field] = validateField(field, data[field]);
    }

    if (Object.values(next).some(Boolean)) {
      event.preventDefault();
      setTouched({ name: true, email: true, projectType: true, message: true });
      setClientErrors(next);
      setAnnouncedCount(Object.values(next).filter(Boolean).length);
      return;
    }

    // Valid here: let the action run and clear local state, so the server's
    // verdict (and any send error) is what the next render shows.
    setTouched({});
    setClientErrors({});
    setAnnouncedCount(null);
  };

  const nameError = fieldError("name");
  const emailError = fieldError("email");
  const projectTypeError = fieldError("projectType");
  const messageError = fieldError("message");

  if (state.ok) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-start gap-4 rounded-sm border border-[color-mix(in_srgb,var(--color-success)_30%,transparent)] bg-accent-subtle p-8"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--color-success)_18%,transparent)] text-success">
          <CheckCircle2 size={26} strokeWidth={2.2} aria-hidden="true" />
        </span>
        <h2 className="font-display text-h2 font-normal">
          Thanks — your message is on its way.
        </h2>
        <p className="max-w-[48ch] text-muted">
          I read every note personally and usually reply within two days. If
          it&rsquo;s urgent, you can always reach me directly at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-accent underline underline-offset-2"
          >
            {siteConfig.email}
          </a>
          .
        </p>
        <Link
          href="/gallery"
          className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border-subtle px-6 py-3 text-body-sm font-medium transition-colors hover:border-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus)]"
        >
          Back to the gallery
        </Link>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      className="grid gap-5"
      noValidate
    >
      <div>
        <h2 className="font-display text-h2 font-normal">Send a Message</h2>
        <p className="mt-2 text-body-sm text-muted">
          Fill out the form below and I&rsquo;ll get back to you within a couple
          of days.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid content-start gap-1.5">
          <label htmlFor={ids.name} className="text-body-sm font-medium">
            Name
          </label>
          <input
            id={ids.name}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            defaultValue={values?.name ?? ""}
            onBlur={(event) => handleBlur("name", event.currentTarget.value)}
            onChange={(event) =>
              handleChange("name", event.currentTarget.value)
            }
            aria-invalid={nameError ? "true" : undefined}
            aria-describedby={nameError ? ids.nameErr : undefined}
            className={cn(inputBase, nameError && inputError)}
          />
          <FieldError id={ids.nameErr} message={nameError} />
        </div>

        <div className="grid content-start gap-1.5">
          <label htmlFor={ids.email} className="text-body-sm font-medium">
            Email
          </label>
          <input
            id={ids.email}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            defaultValue={values?.email ?? ""}
            onBlur={(event) => handleBlur("email", event.currentTarget.value)}
            onChange={(event) =>
              handleChange("email", event.currentTarget.value)
            }
            aria-invalid={emailError ? "true" : undefined}
            aria-describedby={emailError ? ids.emailErr : undefined}
            className={cn(inputBase, emailError && inputError)}
          />
          <FieldError id={ids.emailErr} message={emailError} />
        </div>
      </div>

      <div className="grid content-start gap-1.5">
        <label htmlFor={ids.projectType} className="text-body-sm font-medium">
          What&rsquo;s this about?
        </label>
        <select
          id={ids.projectType}
          name="projectType"
          // A <select> only applies defaultValue on mount, so remount when the
          // echoed value changes to restore the choice after a failed submit.
          key={values?.projectType ?? ""}
          defaultValue={values?.projectType ?? ""}
          onChange={(event) =>
            handleBlur("projectType", event.currentTarget.value)
          }
          aria-invalid={projectTypeError ? "true" : undefined}
          aria-describedby={projectTypeError ? ids.projectTypeErr : undefined}
          className={cn(inputBase, projectTypeError && inputError)}
        >
          <option value="" disabled>
            Select one
          </option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <FieldError id={ids.projectTypeErr} message={projectTypeError} />
      </div>

      <div className="grid content-start gap-1.5">
        <label htmlFor={ids.message} className="text-body-sm font-medium">
          Message
        </label>
        <textarea
          id={ids.message}
          name="message"
          rows={6}
          placeholder="Tell me about the project, dates, and location."
          defaultValue={values?.message ?? ""}
          onBlur={(event) => handleMessageBlur(event.currentTarget.value)}
          onChange={(event) => handleMessageChange(event.currentTarget.value)}
          aria-invalid={messageError ? "true" : undefined}
          aria-describedby={messageError ? ids.messageErr : undefined}
          className={cn(
            inputBase,
            "min-h-[140px] resize-y leading-[1.6]",
            messageError && inputError,
          )}
        />
        <FieldError id={ids.messageErr} message={messageError} />
      </div>

      {/* Honeypot — visually hidden, off the tab order; bots tend to fill it. */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor={`${uid}-company`}>Company</label>
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SubmitButton />
        <span className="text-[0.8125rem] text-muted">
          Prefer email?{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-accent underline underline-offset-2"
          >
            {siteConfig.email}
          </a>
        </span>
      </div>

      <p id={ids.status} aria-live="polite" className="sr-only">
        {formError
          ? formError
          : announcedCount !== null && announcedCount > 0
            ? `There ${announcedCount === 1 ? "is 1 problem" : `are ${announcedCount} problems`} with the form.`
            : ""}
      </p>

      {formError ? (
        <p className="flex items-center gap-1.5 text-[0.8125rem] text-error">
          <AlertCircle size={14} strokeWidth={2} aria-hidden="true" />
          {formError}
        </p>
      ) : null}
    </form>
  );
}
