"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { portfolio } from "@/data/portfolio";

type FormState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    setFormState("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string };

      if (response.ok) {
        setFormState("success");
        form.reset();
      } else {
        setFormState("error");
        setErrorMessage(
          result.error ??
            (response.status === 503
              ? portfolio.contact.form.serviceUnavailableMessage
              : portfolio.contact.form.errorMessage),
        );
      }
    } catch (error) {
      if (error instanceof TypeError || error instanceof SyntaxError) {
        setFormState("error");
        setErrorMessage(portfolio.contact.form.errorMessage);
        return;
      }
      throw error;
    }
  }

  const isSending = formState === "sending";

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="contact-name">{portfolio.contact.form.nameLabel}</label>
        <input
          autoComplete="name"
          id="contact-name"
          maxLength={100}
          name="name"
          placeholder={portfolio.contact.form.namePlaceholder}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">{portfolio.contact.form.emailLabel}</label>
        <input
          autoComplete="email"
          id="contact-email"
          maxLength={254}
          name="email"
          placeholder={portfolio.contact.form.emailPlaceholder}
          required
          type="email"
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">{portfolio.contact.form.messageLabel}</label>
        <textarea
          id="contact-message"
          maxLength={5000}
          name="message"
          placeholder={portfolio.contact.form.messagePlaceholder}
          required
          rows={4}
        />
      </div>
      {formState === "success" ? (
        <p className="form-status form-status-success" role="status">
          <Check aria-hidden="true" size={17} />
          {portfolio.contact.form.successMessage}
        </p>
      ) : null}
      {formState === "error" ? (
        <p className="form-status form-status-error" role="alert">
          {errorMessage}
        </p>
      ) : null}
      <button className="button button-accent form-submit" disabled={isSending} type="submit">
        {isSending
          ? portfolio.contact.form.sendingLabel
          : portfolio.contact.form.submitLabel}
        <ArrowRight aria-hidden="true" size={17} />
      </button>
      <a
        className="mailto-link"
        href={`mailto:${portfolio.identity.email}`}
      >
        {portfolio.contact.form.mailtoLabel}
      </a>
    </form>
  );
}
