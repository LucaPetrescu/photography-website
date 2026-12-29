"use client";

import {
  useActionState,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { AlertCircle } from "lucide-react";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { submitContact } from "@/app/[locale]/contact/actions";
import {
  CONTACT_ERROR_KEYS,
  PROJECT_TYPES,
  contactInitialState,
  createContactSchema,
  type ContactErrorMessages,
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
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  projectType: true,
  message: true,
};

const FIELDS = Object.keys(FIELD_KEYS) as FieldName[];

const MESSAGE_SETTLE_MS = 1000;

function readForm(form: HTMLFormElement): Record<FieldName, string> {
  const data = new FormData(form);
  const read = (key: FieldName) => {
    const value = data.get(key);
    return typeof value === "string" ? value : "";
  };

  return {
    firstName: read("firstName"),
    lastName: read("lastName"),
    email: read("email"),
    phone: read("phone"),
    projectType: read("projectType"),
    message: read("message"),
  };
}

export function ContactForm() {
  const [state, formAction] = useActionState(
    submitContact,
    contactInitialState,
  );
  const t = useTranslations("contactForm");
  const e = useTranslations("contactForm.errors");
  const locale = useLocale();

  // Rebuild the schema when the language changes so field errors localize.
  const schema = useMemo(() => {
    const messages = Object.fromEntries(
      CONTACT_ERROR_KEYS.map((key) => [key, e(key)]),
    ) as ContactErrorMessages;
    return createContactSchema(messages);
  }, [e]);

  const projectTypeLabels = useMessages().contactForm.projectTypes;

  const uid = useId();
  const ids = {
    firstName: `${uid}-first-name`,
    lastName: `${uid}-last-name`,
    email: `${uid}-email`,
    phone: `${uid}-phone`,
    projectType: `${uid}-project-type`,
    message: `${uid}-message`,
    firstNameErr: `${uid}-first-name-err`,
    lastNameErr: `${uid}-last-name-err`,
    emailErr: `${uid}-email-err`,
    phoneErr: `${uid}-phone-err`,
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

  const validateField = (
    field: FieldName,
    value: string,
  ): string | undefined => {
    const result = schema.shape[field].safeParse(value);
    return result.success ? undefined : result.error.issues[0]?.message;
  };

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
      setTouched(
        Object.fromEntries(FIELDS.map((field) => [field, true])) as Record<
          FieldName,
          boolean
        >,
      );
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

  const firstNameError = fieldError("firstName");
  const lastNameError = fieldError("lastName");
  const emailError = fieldError("email");
  const phoneError = fieldError("phone");
  const projectTypeError = fieldError("projectType");
  const messageError = fieldError("message");

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      className="grid gap-5"
      noValidate
    >
      <input type="hidden" name="locale" value={locale} />

      <div>
        <h2 className="font-display text-h2 font-normal">{t("heading")}</h2>
        <p className="mt-2 text-body-sm text-muted">{t("intro")}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid content-start gap-1.5">
          <label htmlFor={ids.firstName} className="text-body-sm font-medium">
            {t("firstName")}
          </label>
          <input
            id={ids.firstName}
            name="firstName"
            type="text"
            autoComplete="given-name"
            placeholder={t("firstNamePlaceholder")}
            defaultValue={values?.firstName ?? ""}
            onBlur={(event) =>
              handleBlur("firstName", event.currentTarget.value)
            }
            onChange={(event) =>
              handleChange("firstName", event.currentTarget.value)
            }
            aria-invalid={firstNameError ? "true" : undefined}
            aria-describedby={firstNameError ? ids.firstNameErr : undefined}
            className={cn(inputBase, firstNameError && inputError)}
          />
          <FieldError id={ids.firstNameErr} message={firstNameError} />
        </div>

        <div className="grid content-start gap-1.5">
          <label htmlFor={ids.lastName} className="text-body-sm font-medium">
            {t("lastName")}
          </label>
          <input
            id={ids.lastName}
            name="lastName"
            type="text"
            autoComplete="family-name"
            placeholder={t("lastNamePlaceholder")}
            defaultValue={values?.lastName ?? ""}
            onBlur={(event) =>
              handleBlur("lastName", event.currentTarget.value)
            }
            onChange={(event) =>
              handleChange("lastName", event.currentTarget.value)
            }
            aria-invalid={lastNameError ? "true" : undefined}
            aria-describedby={lastNameError ? ids.lastNameErr : undefined}
            className={cn(inputBase, lastNameError && inputError)}
          />
          <FieldError id={ids.lastNameErr} message={lastNameError} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid content-start gap-1.5">
          <label htmlFor={ids.email} className="text-body-sm font-medium">
            {t("email")}
          </label>
          <input
            id={ids.email}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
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

        <div className="grid content-start gap-1.5">
          <label htmlFor={ids.phone} className="text-body-sm font-medium">
            {t("phone")}
          </label>
          <input
            id={ids.phone}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={t("phonePlaceholder")}
            defaultValue={values?.phone ?? ""}
            onBlur={(event) => handleBlur("phone", event.currentTarget.value)}
            onChange={(event) =>
              handleChange("phone", event.currentTarget.value)
            }
            aria-invalid={phoneError ? "true" : undefined}
            aria-describedby={phoneError ? ids.phoneErr : undefined}
            className={cn(inputBase, phoneError && inputError)}
          />
          <FieldError id={ids.phoneErr} message={phoneError} />
        </div>
      </div>

      <div className="grid content-start gap-1.5">
        <label htmlFor={ids.projectType} className="text-body-sm font-medium">
          {t("projectType")}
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
            {t("projectTypePlaceholder")}
          </option>
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type}>
              {projectTypeLabels[type]}
            </option>
          ))}
        </select>
        <FieldError id={ids.projectTypeErr} message={projectTypeError} />
      </div>

      <div className="grid content-start gap-1.5">
        <label htmlFor={ids.message} className="text-body-sm font-medium">
          {t("message")}
        </label>
        <textarea
          id={ids.message}
          name="message"
          rows={6}
          placeholder={t("messagePlaceholder")}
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
        <label htmlFor={`${uid}-company`}>{t("honeypotLabel")}</label>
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
          {t("emailAlternative")}{" "}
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
            ? t("invalidCount", { count: announcedCount })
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
