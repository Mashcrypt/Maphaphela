import { createId, readCollection, writeCollection } from "./storage";
import { isValidEmail, isValidPhone, normalizeEmail, normalizePhone } from "./validation";
import type { Subscriber } from "../types/commerce";

export interface SubscribeInput {
  fullName?: string;
  email?: string;
  phone?: string;
  subscribeByEmail: boolean;
  subscribeByWhatsApp: boolean;
  honeypot?: string;
  startedAt?: number;
}

export interface SubscribeResult {
  success: boolean;
  message: string;
  subscriber?: Subscriber;
  fieldErrors?: Partial<Record<"email" | "phone" | "methods", string>>;
}

export function listSubscribers() {
  return readCollection<Subscriber>("subscribers", []);
}

export function subscribeToEvents(input: SubscribeInput): SubscribeResult {
  const email = normalizeEmail(input.email);
  const phone = normalizePhone(input.phone);
  const methodErrors: SubscribeResult["fieldErrors"] = {};

  if (input.honeypot) {
    return { success: false, message: "We could not process your subscription right now. Please try again." };
  }

  if (input.startedAt && Date.now() - input.startedAt < 1500) {
    return { success: false, message: "Please take a moment to review your details and try again." };
  }

  if (!input.subscribeByEmail && !input.subscribeByWhatsApp) {
    methodErrors.methods = "Choose at least one way to receive updates.";
  }

  if (input.subscribeByEmail && !email) {
    methodErrors.email = "Enter your email address to receive updates by email.";
  } else if (input.subscribeByEmail && !isValidEmail(email)) {
    methodErrors.email = "Please enter a valid email address.";
  }

  if (input.subscribeByWhatsApp && !phone) {
    methodErrors.phone = "Enter your cellphone number to receive WhatsApp updates.";
  } else if (input.subscribeByWhatsApp && !isValidPhone(phone)) {
    methodErrors.phone = "Please enter a valid cellphone number.";
  }

  if (Object.keys(methodErrors).length > 0) {
    return {
      success: false,
      message: "Please fix the highlighted fields and try again.",
      fieldErrors: methodErrors,
    };
  }

  const subscribers = listSubscribers();
  const existing = subscribers.find((subscriber) => {
    return (email && subscriber.email === email) || (phone && subscriber.phone === phone);
  });

  if (existing) {
    return {
      success: false,
      message: "You are already subscribed for event updates with these details.",
      fieldErrors: {
        email: email ? "This email is already subscribed." : undefined,
        phone: phone ? "This cellphone number is already subscribed." : undefined,
      },
    };
  }

  const subscriber: Subscriber = {
    id: createId("sub"),
    fullName: input.fullName?.trim() || undefined,
    email: email || undefined,
    phone: phone || undefined,
    subscribeByEmail: input.subscribeByEmail,
    subscribeByWhatsApp: input.subscribeByWhatsApp,
    createdAt: new Date().toISOString(),
  };

  writeCollection("subscribers", [subscriber, ...subscribers]);

  // Replace this local persistence layer with an API/database write when backend services are added.
  // This structure is already shaped for future email and WhatsApp campaign integrations.
  return {
    success: true,
    message: "You're subscribed. We will keep you posted about upcoming events and lounge experiences.",
    subscriber,
  };
}
