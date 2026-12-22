export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

export interface InventoryEntry {
  status: StockStatus;
  note?: string;
}

export interface ResolvedStock {
  status: StockStatus;
  label: string;
  detailLabel: string;
  note?: string;
}

/**
 * Single-source daily inventory sheet map (keyed by SKU).
 * Update a SKU's status here whenever the shared showroom inventory sheet changes:
 *   - "in-stock"     → Ready for immediate dispatch
 *   - "low-stock"    → Limited units left (displays amber Low Stock badge)
 *   - "out-of-stock" → Temporarily unavailable (switches CTA to restock / pre-order inquiry)
 */
export const INVENTORY_BY_SKU: Record<string, InventoryEntry> = {
  "TT-HP-840G11": { status: "in-stock" },
  "TT-LN-X1CG12": { status: "low-stock", note: "2 units remaining" },
  "TT-AP-MBA15M3": { status: "in-stock" },
  "TT-HP-4103FDW": { status: "in-stock" },
  "TT-CN-MF656": { status: "low-stock", note: "Limited batch available" },
  "TT-LG-27UP850": { status: "in-stock" },
  "TT-CS-CBS250": {
    status: "out-of-stock",
    note: "Restocking soon · Pre-order via WhatsApp",
  },
  "TT-HK-4MPKIT": { status: "in-stock" },
  "TT-APC-SMT1500": { status: "in-stock" },
  "TT-LG-EXECKIT": { status: "in-stock" },
  "TT-DL-LAT5550": { status: "in-stock" },
  "TT-EP-L6270": { status: "in-stock" },
};

const STOCK_META: Record<StockStatus, { label: string; detailLabel: string }> = {
  "in-stock": {
    label: "In Stock",
    detailLabel: "In Stock · Accra Showroom",
  },
  "low-stock": {
    label: "Low Stock",
    detailLabel: "Low Stock · Limited Units",
  },
  "out-of-stock": {
    label: "Out of Stock",
    detailLabel: "Out of Stock · Pre-Order / Restock",
  },
};

export function getProductStock(
  sku: string,
  fallbackInStock = true
): ResolvedStock {
  const entry = INVENTORY_BY_SKU[sku];
  const status: StockStatus = entry
    ? entry.status
    : fallbackInStock
      ? "in-stock"
      : "out-of-stock";

  return {
    status,
    label: STOCK_META[status].label,
    detailLabel: STOCK_META[status].detailLabel,
    note: entry?.note,
  };
}
