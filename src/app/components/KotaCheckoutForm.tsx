import { useState } from "react";
import { CheckCircle2, Clock3 } from "lucide-react";
import { minCollectionDateValue } from "../lib/validation";
import { placeKotaOrder } from "../lib/orders";
import type { OrderItem } from "../types/commerce";

interface KotaCheckoutFormProps {
  items: OrderItem[];
  onOrderPlaced: () => void;
}

const collectionTimes = [
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

const initialState = {
  customerName: "",
  phone: "",
  email: "",
  collectionDate: "",
  collectionTime: "",
  notes: "",
  honeypot: "",
};

export function KotaCheckoutForm({ items, onOrderPlaced }: KotaCheckoutFormProps) {
  const [form, setForm] = useState(initialState);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [fieldErrors, setFieldErrors] = useState<Record<string, string | undefined>>({});
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: "",
  });
  const [orderNumber, setOrderNumber] = useState("");

  function updateField(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setStatus({ type: "idle", message: "" });
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = placeKotaOrder({
      ...form,
      items,
      startedAt,
    });

    setFieldErrors(result.fieldErrors ?? {});
    setStatus({
      type: result.success ? "success" : "error",
      message: result.success
        ? `${result.message} Your reference is ${result.order?.orderNumber}.`
        : result.message,
    });

    if (result.success && result.order) {
      setOrderNumber(result.order.orderNumber);
      setForm(initialState);
      setStartedAt(Date.now());
      onOrderPlaced();
    }
  }

  return (
    <div className="rounded-[1.75rem] border border-amber-600/20 bg-neutral-900 p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white">Checkout</h3>
        <p className="mt-2 text-sm text-gray-400">
          Fill in your collection details and we will prepare your order for pickup.
        </p>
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
          {[
            {
              label: "Full Name",
              name: "customerName",
              type: "text",
              placeholder: "Name for this order",
              required: true,
            },
            {
              label: "Cellphone Number",
              name: "phone",
              type: "tel",
              placeholder: "072 123 4567",
              required: true,
            },
            {
              label: "Email Address",
              name: "email",
              type: "email",
              placeholder: "Optional",
              required: false,
            },
            {
              label: "Collection Date",
              name: "collectionDate",
              type: "date",
              placeholder: "",
              required: true,
            },
          ].map((field) => (
            <label key={field.name} className={`space-y-2 ${field.name === "email" ? "md:col-span-2 lg:col-span-1" : ""}`}>
              <span className="text-sm font-medium text-white">
                {field.label} {field.required ? "" : <span className="text-gray-500">(optional)</span>}
              </span>
              <input
                type={field.type}
                min={field.name === "collectionDate" ? minCollectionDateValue() : undefined}
                value={form[field.name as keyof typeof form]}
                onChange={(event) => updateField(field.name, event.target.value)}
                placeholder={field.placeholder}
                className={`w-full rounded-xl border px-4 py-3 text-white outline-none ${
                  fieldErrors[field.name]
                    ? "border-red-500/60 bg-red-500/5"
                    : "border-white/10 bg-black/40"
                }`}
              />
              {fieldErrors[field.name] && <p className="text-sm text-red-400">{fieldErrors[field.name]}</p>}
            </label>
          ))}

          <label className="space-y-2">
            <span className="text-sm font-medium text-white">Collection Time</span>
            <select
              value={form.collectionTime}
              onChange={(event) => updateField("collectionTime", event.target.value)}
              className={`w-full rounded-xl border px-4 py-3 text-white outline-none ${
                fieldErrors.collectionTime
                  ? "border-red-500/60 bg-red-500/5"
                  : "border-white/10 bg-black/40"
              }`}
            >
              <option value="" className="bg-neutral-900">Select a time</option>
              {collectionTimes.map((time) => (
                <option key={time} value={time} className="bg-neutral-900">
                  {time}
                </option>
              ))}
            </select>
            {fieldErrors.collectionTime && <p className="text-sm text-red-400">{fieldErrors.collectionTime}</p>}
          </label>

          <label className="space-y-2 md:col-span-2">
            <span className="text-sm font-medium text-white">Notes / special instructions</span>
            <textarea
              rows={4}
              value={form.notes}
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="Optional instructions for your order"
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none"
            />
          </label>
        </div>

        {fieldErrors.items && <p className="text-sm text-red-400">{fieldErrors.items}</p>}

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 font-semibold text-black transition-colors hover:bg-amber-400"
        >
          <Clock3 className="h-4 w-4" />
          Place Kota Order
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
              <div>
                <p>{status.message}</p>
                {orderNumber && (
                  <p className="mt-2 text-emerald-100">
                    Collection instructions: bring your order reference and collect at Maphaphela Lounge on your selected date and time.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
