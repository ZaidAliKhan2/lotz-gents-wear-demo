import { siteConfig } from "./site-config";

export type BagItem = { id: string; name: string; size: string; color: string; quantity: number };
export type Customer = { name: string; area: string; fulfilment: string };

export function getWhatsAppLink(message?: string) {
  const base = `https://wa.me/${siteConfig.business.orderWhatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildEnquiryMessage(bag: BagItem[], customer: Customer) {
  const { ui } = siteConfig;
  return [
    ui.messageIntro,
    "",
    ...bag.map((item) => `• ${item.name} — ${ui.size}: ${item.size} | ${ui.color}: ${item.color} | ${ui.quantity}: ${item.quantity}`),
    "",
    `${ui.name}: ${customer.name.trim()}`,
    `${ui.area}: ${customer.area.trim()}`,
    `${ui.fulfilment}: ${customer.fulfilment}`,
    "",
    ui.messageQuestion,
  ].join("\n");
}
