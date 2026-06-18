import { useState } from "react";
import { BellRing, CheckCircle2, Mail, MessageCircle, UserRound } from "lucide-react";
import { subscribeToEvents } from "../lib/subscribers";

const initialState = {
  fullName: "",
  email: "",
  phone: "",
  subscribeByEmail: true,
  subscribeByWhatsApp: false,
  honeypot: "",
};

export function EventSubscriptionSection() {
  const [form, setForm] = useState(initialState);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string | undefined>>({});

  function updateField(name: string, value: string | boolean) {
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setStatus({ type: "idle", message: "" });
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const result = subscribeToEvents({
      ...form,
      startedAt,
    });

    setLoading(false);
    setStatus({
      type: result.success ? "success" : "error",
      message: result.message,
    });
    setFieldErrors(result.fieldErrors ?? {});

    if (result.success) {
      setForm(initialState);
      setStartedAt(Date.now());
    }
  }

  return (
    <section className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-amber-600/20 bg-neutral-900 p-8 shadow-[0_0_50px_rgba(0,0,0,0.25)] md:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-400">
                <BellRing className="h-7 w-7" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white md:text-4xl">Never Miss an Event</h2>
                <p className="mt-2 max-w-2xl text-gray-400">
                  Subscribe to get updates about upcoming artists, weekend events, and special lounge experiences by email or WhatsApp.
                </p>
              </div>
            </div>

            <form className="space-y-5" onSubmit={onSubmit} noValidate>
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                value={form.honeypot}
                onChange={(event) => updateField("honeypot", event.target.value)}
                aria-hidden="true"
              />

              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2 md:col-span-2">
                  <span className="text-sm font-medium text-white">Full Name <span className="text-gray-500">(optional)</span></span>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                    <UserRound className="h-5 w-5 text-amber-400" />
                    <input
                      value={form.fullName}
                      onChange={(event) => updateField("fullName", event.target.value)}
                      placeholder="Your name"
                      className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
                    />
                  </div>
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-white">Email Address</span>
                  <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${fieldErrors.email ? "border-red-500/60 bg-red-500/5" : "border-white/10 bg-black/40"}`}>
                    <Mail className="h-5 w-5 text-amber-400" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
                    />
                  </div>
                  {fieldErrors.email && <p className="text-sm text-red-400">{fieldErrors.email}</p>}
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-white">Cellphone Number</span>
                  <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${fieldErrors.phone ? "border-red-500/60 bg-red-500/5" : "border-white/10 bg-black/40"}`}>
                    <MessageCircle className="h-5 w-5 text-amber-400" />
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(event) => updateField("phone", event.target.value)}
                      placeholder="072 123 4567"
                      className="w-full bg-transparent text-white outline-none placeholder:text-gray-500"
                    />
                  </div>
                  {fieldErrors.phone && <p className="text-sm text-red-400">{fieldErrors.phone}</p>}
                </label>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-black/30 p-5">
                <p className="text-sm font-medium text-white">How should we contact you?</p>
                <label className="flex items-center gap-3 text-sm text-gray-300">
                  <input
                    type="checkbox"
                    checked={form.subscribeByEmail}
                    onChange={(event) => updateField("subscribeByEmail", event.target.checked)}
                    className="h-4 w-4 accent-amber-500"
                  />
                  Receive updates by Email
                </label>
                <label className="flex items-center gap-3 text-sm text-gray-300">
                  <input
                    type="checkbox"
                    checked={form.subscribeByWhatsApp}
                    onChange={(event) => updateField("subscribeByWhatsApp", event.target.checked)}
                    className="h-4 w-4 accent-amber-500"
                  />
                  Receive updates by WhatsApp
                </label>
                {fieldErrors.methods && <p className="text-sm text-red-400">{fieldErrors.methods}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center rounded-xl bg-amber-500 px-6 py-4 font-semibold text-black transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-amber-500/60"
              >
                {loading ? "Subscribing..." : "Subscribe"}
              </button>

              {status.type !== "idle" && (
                <div
                  className={`rounded-2xl border px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                      : "border-red-500/40 bg-red-500/10 text-red-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {status.type === "success" && <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0" />}
                    <p>{status.message}</p>
                  </div>
                </div>
              )}

              <p className="text-xs leading-6 text-gray-500">
                By subscribing, you agree to receive upcoming event updates from Maphaphela Lounge by email and/or WhatsApp.
              </p>
            </form>
          </div>

          <div className="rounded-[2rem] border border-amber-600/20 bg-neutral-900/70 p-8 md:p-10">
            <div className="mb-6 inline-flex rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-amber-300">
              Subscription Benefits
            </div>
            <div className="space-y-5">
              {[
                "Be first to hear about headline artists and weekend event drops.",
                "Get notified when new posters and special lounge experiences go live.",
                "Capture WhatsApp-ready subscriber data now for future campaign automation.",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/30 p-5">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <p className="text-gray-300">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
