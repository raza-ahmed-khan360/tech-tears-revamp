export interface PolicySection {
  number: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PolicyDocumentData {
  slug: string;
  eyebrow: string;
  title: string;
  italicWord: string;
  subtitle: string;
  lastUpdated: string;
  draftNote: string;
  sections: PolicySection[];
}

/**
 * Editable policy content for /terms and /returns.
 * Replace sections verbatim once Tech Tears Ltd. provides final approved legal copy.
 */
export const TERMS_POLICY: PolicyDocumentData = {
  slug: "terms",
  eyebrow: "Legal & Commercial",
  title: "Terms &",
  italicWord: "Conditions.",
  subtitle:
    "Standard terms governing hardware quotations, corporate procurement, delivery, and warranty fulfillment with Tech Tears Ltd.",
  lastUpdated: "December 2026",
  draftNote:
    "Standard provisional policy layout — ready for final Tech Tears Ltd. legal wording.",
  sections: [
    {
      number: "01",
      heading: "Quotations, Pricing & Availability",
      paragraphs: [
        "All hardware prices published on this catalog are listed in Ghana Cedis (GH₵) and serve as current showroom reference rates. Because enterprise IT stock and exchange rates fluctuate, final pricing and unit allocation are confirmed directly by our Accra sales desk via WhatsApp or official Pro-Forma Invoice.",
      ],
      bullets: [
        "Written Pro-Forma Invoices remain valid for the duration stated on the document.",
        "Inventory badges (In Stock, Low Stock, Out of Stock) are updated regularly against our showroom ledger.",
        "Out-of-stock or custom-configured SKUs may be sourced via authorized distributor pre-order.",
      ],
    },
    {
      number: "02",
      heading: "Orders & Corporate Procurement",
      paragraphs: [
        "Orders are initiated through direct consultation with our sales team—ensuring hardware compatibility, licensing accuracy, and delivery timelines before payment is collected.",
      ],
      bullets: [
        "Corporate, institutional, and bulk orders receive official VAT-compliant invoicing where applicable.",
        "Custom procurement and special-order configurations may require an upfront commitment deposit prior to dispatch or import.",
      ],
    },
    {
      number: "03",
      heading: "Delivery & Showroom Pickup",
      paragraphs: [
        "Tech Tears Ltd. provides same-day courier dispatch across Greater Accra for confirmed in-stock orders and tracked nationwide logistics across Ghana. Clients may also inspect and collect equipment directly from our Accra showroom.",
      ],
      bullets: [
        "Recipients must inspect exterior packaging and verify serial numbers upon delivery.",
        "Any physical transit damage must be reported immediately at the time of handover.",
      ],
    },
    {
      number: "04",
      heading: "Manufacturer Warranties & Authenticity",
      paragraphs: [
        "Every unit supplied by Tech Tears Ltd. is genuine, factory-sealed hardware sourced through authorized channels and backed by the respective manufacturer's official warranty terms.",
      ],
      bullets: [
        "Warranty periods vary by brand and product category as indicated on each product sheet and invoice.",
        "Warranties exclude accidental physical damage, liquid exposure, unauthorized third-party repair, or unconditioned power surge damage without proper UPS/AVR protection.",
      ],
    },
    {
      number: "05",
      heading: "Limitation of Liability & Governing Law",
      paragraphs: [
        "Tech Tears Ltd. is not liable for indirect business interruption or data loss resulting from hardware failure. Clients are advised to maintain regular backups prior to submitting any device for warranty service. These terms are governed by the laws of the Republic of Ghana.",
      ],
    },
  ],
};

export const RETURNS_POLICY: PolicyDocumentData = {
  slug: "returns",
  eyebrow: "After-Sales Assurance",
  title: "Refund &",
  italicWord: "Return Policy.",
  subtitle:
    "Clear guidelines for returns, dead-on-arrival replacements, exchanges, and warranty claim support at Tech Tears Ltd.",
  lastUpdated: "December 2026",
  draftNote:
    "Standard provisional policy layout — ready for final Tech Tears Ltd. refund & return terms.",
  sections: [
    {
      number: "01",
      heading: "Return & Exchange Eligibility",
      paragraphs: [
        "We stand behind every piece of hardware we supply. Eligible items purchased directly from Tech Tears Ltd. may be returned for exchange or refund within the approved inspection window when accompanied by the original sales receipt or invoice.",
      ],
      bullets: [
        "Item must remain unused, undamaged, and in its original factory-sealed packaging with all manuals, cables, and accessories intact.",
        "Serial numbers on the unit and packaging must match the original Tech Tears Ltd. invoice.",
      ],
    },
    {
      number: "02",
      heading: "Dead-on-Arrival (DOA) & Factory Defects",
      paragraphs: [
        "If a hardware unit exhibits a verifiable manufacturing defect immediately upon unboxing, contact our Accra sales and technical desk on WhatsApp within 48 hours of delivery for priority inspection and replacement.",
      ],
      bullets: [
        "Our technicians verify the fault promptly at our showroom or via authorized brand service centers.",
        "Verified DOA units qualify for immediate like-for-like replacement subject to stock availability, or a full refund / credit note.",
      ],
    },
    {
      number: "03",
      heading: "Non-Returnable Items",
      paragraphs: [
        "To protect hardware integrity and licensing compliance for all customers, certain categories cannot be returned once opened or activated unless proven defective:",
      ],
      bullets: [
        "Opened ink cartridges, laser toners, printheads, and printer consumables.",
        "Activated software licenses, operating systems, or digital security keys.",
        "Bespoke / special-order enterprise hardware imported specifically to client specification.",
      ],
    },
    {
      number: "04",
      heading: "Inspection & Refund Processing",
      paragraphs: [
        "Once a returned item is received at our Accra showroom and passes technical verification, approved refunds are processed via the original payment method or corporate bank transfer, or issued as immediate store credit toward an alternate model.",
      ],
    },
    {
      number: "05",
      heading: "How to Start a Return or Warranty Claim",
      paragraphs: [
        "Message our sales desk on WhatsApp with your invoice number, product SKU, and a brief summary (or photo/video) of the issue. Our team will confirm next steps and showroom drop-off or pickup arrangements.",
      ],
    },
  ],
};
