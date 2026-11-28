import assert from "node:assert/strict";
import test from "node:test";
import { buildEnquiryMessage, getWhatsAppLink } from "../lib/enquiry";
import { siteConfig } from "../lib/site-config";

test("formats two variants and preserves the message in the WhatsApp URL", () => {
  const message = buildEnquiryMessage([
    { id: "tee", name: "Graphic Tee", size: "M", color: "Green", quantity: 2 },
    { id: "polo", name: "Polo Shirt", size: "XL", color: "Beige", quantity: 1 },
  ], { name: "  Zaid  ", area: "International City, D-06 & nearby", fulfilment: "Delivery" });
  assert.match(message, /• Graphic Tee — Size: M \| Colour: Green \| Quantity: 2\n• Polo Shirt — Size: XL \| Colour: Beige \| Quantity: 1/);
  assert.match(message, /Your name: Zaid\nArea or delivery address: International City, D-06 & nearby\nPickup or delivery: Delivery/);
  const url = new URL(getWhatsAppLink(message));
  assert.equal(url.hostname, "wa.me");
  assert.equal(url.pathname, "/" + siteConfig.business.orderWhatsappNumber);
  assert.match(url.search, /%0A/);
  assert.match(url.search, /%26/);
  assert.equal(url.searchParams.get("text"), message);
});
