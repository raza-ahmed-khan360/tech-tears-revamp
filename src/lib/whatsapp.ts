import { Product, SITE_CONFIG, formatPrice } from "@/data/site";
import { StockStatus } from "@/data/inventory";

export function buildProductWhatsAppUrl(
  product: Product,
  quantity = 1,
  stockStatus?: StockStatus
): string {
  const closingLine =
    stockStatus === "out-of-stock"
      ? "I see this item is currently Out of Stock. Please advise on restock timeline, pre-order options, or an equivalent model in stock."
      : stockStatus === "low-stock"
        ? "Please confirm remaining stock availability and delivery details."
        : "Please confirm current availability and delivery details.";

  const lines = [
    `Hello ${SITE_CONFIG.name}, I would like to inquire about:`,
    ``,
    `• Product: ${product.name}`,
    `• SKU: ${product.sku}`,
    `• Listed Price: ${formatPrice(product.price)}`,
    `• Quantity: ${quantity}`,
    ``,
    closingLine,
  ];

  const base = SITE_CONFIG.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}`
    : "https://wa.me/";

  return `${base}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function buildGeneralWhatsAppUrl(topic?: string, customMessage?: string): string {
  const lines = [
    `Hello ${SITE_CONFIG.name},`,
    topic ? `I would like to inquire about: ${topic}.` : `I would like to inquire about your IT hardware & solutions.`,
  ];

  if (customMessage?.trim()) {
    lines.push("", customMessage.trim());
  }

  const base = SITE_CONFIG.whatsappNumber
    ? `https://wa.me/${SITE_CONFIG.whatsappNumber}`
    : "https://wa.me/";

  return `${base}?text=${encodeURIComponent(lines.join("\n"))}`;
}
