export interface ContactFormState {
  status: "idle" | "success" | "field-error" | "delivery-error" | "fallback";
  message: string;
  errors?: Partial<Record<"name" | "email" | "subject" | "message", string[]>>;
  mailtoHref?: string;
}

export const initialContactState: ContactFormState = {
  status: "idle",
  message: "",
};
