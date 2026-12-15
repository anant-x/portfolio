"use client";

import { ArrowUpRight, Check, Loader2, Send } from "lucide-react";
import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";

import { sendContactMessage } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  initialContactState,
  type ContactFormState,
} from "@/lib/contact-form-state";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} aria-disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="animate-spin" /> Sending…
        </>
      ) : (
        <>
          Send message <Send />
        </>
      )}
    </Button>
  );
}

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors?.length) return null;
  return (
    <p id={id} className="field-error" role="alert">
      {errors[0]}
    </p>
  );
}

export function ContactForm() {
  const formStartedAtRef = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [state, formAction] = useActionState(
    async (previousState: ContactFormState, formData: FormData) => {
      const nextState = await sendContactMessage(previousState, formData);
      if (nextState.status === "success") {
        setValues({ name: "", email: "", subject: "", message: "" });
        if (formStartedAtRef.current)
          formStartedAtRef.current.value = String(Date.now());
      }
      return nextState;
    },
    initialContactState,
  );

  function updateValue(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  useEffect(() => {
    const input = formStartedAtRef.current;
    if (input?.value === "0") input.value = String(Date.now());
  });
  return (
    <form action={formAction} className="contact-form" noValidate>
      <input
        ref={formStartedAtRef}
        type="hidden"
        name="formStartedAt"
        defaultValue="0"
      />
      <input type="hidden" name="origin" value="" readOnly />
      <div className="contact-honeypot" aria-hidden="true">
        <Label htmlFor="website">Website</Label>
        <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="contact-form-row">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            value={values.name}
            onChange={(event) => updateValue("name", event.target.value)}
            minLength={2}
            maxLength={80}
            required
            autoComplete="name"
            aria-invalid={Boolean(state.errors?.name)}
            aria-describedby={state.errors?.name ? "name-error" : undefined}
            placeholder="Your name"
          />
          <FieldError id="name-error" errors={state.errors?.name} />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            value={values.email}
            onChange={(event) => updateValue("email", event.target.value)}
            type="email"
            maxLength={160}
            required
            autoComplete="email"
            aria-invalid={Boolean(state.errors?.email)}
            aria-describedby={state.errors?.email ? "email-error" : undefined}
            placeholder="you@example.com"
          />
          <FieldError id="email-error" errors={state.errors?.email} />
        </div>
      </div>
      <div>
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          name="subject"
          value={values.subject}
          onChange={(event) => updateValue("subject", event.target.value)}
          minLength={3}
          maxLength={120}
          required
          aria-invalid={Boolean(state.errors?.subject)}
          aria-describedby={state.errors?.subject ? "subject-error" : undefined}
          placeholder="What would you like to discuss?"
        />
        <FieldError id="subject-error" errors={state.errors?.subject} />
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          value={values.message}
          onChange={(event) => updateValue("message", event.target.value)}
          minLength={20}
          maxLength={3000}
          required
          aria-invalid={Boolean(state.errors?.message)}
          aria-describedby={
            state.errors?.message ? "message-error" : "message-help"
          }
          placeholder="Share the context, constraint, or outcome you have in mind…"
        />
        <p id="message-help" className="field-help">
          20–3,000 characters. Please do not include sensitive information.
        </p>
        <FieldError id="message-error" errors={state.errors?.message} />
      </div>
      <div
        className="contact-form-result"
        data-status={state.status}
        aria-live="polite"
        role="status"
      >
        {state.status === "success" ? <Check aria-hidden="true" /> : null}
        <div>
          <strong>
            {state.status === "success"
              ? "Message delivered"
              : state.status !== "idle"
                ? "Delivery update"
                : ""}
          </strong>
          {state.status !== "idle" ? <p>{state.message}</p> : null}
          {state.mailtoHref ? (
            <a href={state.mailtoHref}>
              Continue in email app <ArrowUpRight />
            </a>
          ) : null}
        </div>
      </div>
      <div className="contact-form-footer">
        <SubmitButton />
        <p>Validated on the server. No sensitive details are stored.</p>
      </div>
    </form>
  );
}
