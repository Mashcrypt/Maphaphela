import { format } from "date-fns";
import { defaultKotaProducts } from "../data/kotaProducts";
import type { KotaProduct, Order, OrderItem } from "../types/commerce";
import { createId, readCollection, writeCollection } from "./storage";
import { isValidEmail, isValidPhone, minCollectionDateValue, normalizeEmail, normalizePhone } from "./validation";

export interface OrderInput {
  customerName: string;
  phone: string;
  email?: string;
  items: OrderItem[];
  collectionDate: string;
  collectionTime: string;
  notes?: string;
  honeypot?: string;
  startedAt?: number;
}

export interface OrderResult {
  success: boolean;
  message: string;
  order?: Order;
  fieldErrors?: Partial<Record<"customerName" | "phone" | "email" | "collectionDate" | "collectionTime" | "items", string>>;
}

export function listOrders() {
  return readCollection<Order>("orders", []);
}

export function listKotaProducts() {
  const products = readCollection<KotaProduct>("kotaProducts", []);
  if (products.length > 0) {
    return products;
  }

  writeCollection("kotaProducts", defaultKotaProducts);
  return defaultKotaProducts;
}

function createOrderNumber() {
  return `ML-${format(new Date(), "yyyyMMdd")}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function placeKotaOrder(input: OrderInput): OrderResult {
  const fieldErrors: OrderResult["fieldErrors"] = {};
  const normalizedPhone = normalizePhone(input.phone);
  const normalizedEmail = normalizeEmail(input.email);
  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (input.honeypot) {
    return { success: false, message: "We could not place your order right now. Please try again." };
  }

  if (input.startedAt && Date.now() - input.startedAt < 1500) {
    return { success: false, message: "Please review your order details and try again." };
  }

  if (!input.customerName.trim()) {
    fieldErrors.customerName = "Please enter the name for this order.";
  }

  if (!normalizedPhone) {
    fieldErrors.phone = "Please enter a cellphone number for collection updates.";
  } else if (!isValidPhone(normalizedPhone)) {
    fieldErrors.phone = "Please enter a valid cellphone number.";
  }

  if (normalizedEmail && !isValidEmail(normalizedEmail)) {
    fieldErrors.email = "Please enter a valid email address or leave it blank.";
  }

  if (input.items.length === 0) {
    fieldErrors.items = "Add at least one kota to your order.";
  }

  if (!input.collectionDate) {
    fieldErrors.collectionDate = "Choose a collection date.";
  } else if (input.collectionDate < minCollectionDateValue()) {
    fieldErrors.collectionDate = "Orders are collectable from the next business day.";
  }

  if (!input.collectionTime) {
    fieldErrors.collectionTime = "Choose a collection time.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      success: false,
      message: "Please fix the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const order: Order = {
    id: createId("order"),
    orderNumber: createOrderNumber(),
    customerName: input.customerName.trim(),
    phone: normalizedPhone,
    email: normalizedEmail || undefined,
    items: input.items,
    subtotal,
    total: subtotal,
    collectionDate: input.collectionDate,
    collectionTime: input.collectionTime,
    notes: input.notes?.trim() || undefined,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  writeCollection("orders", [order, ...listOrders()]);

  // Replace this local persistence write with a backend endpoint and notification workflow later.
  // The stored order data is already shaped for future email and WhatsApp confirmation integrations.
  return {
    success: true,
    message: "Your order has been placed successfully.",
    order,
  };
}
