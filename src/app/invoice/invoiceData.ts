export interface InvoiceItem {
  serialNumber: number;
  productName: string;
  productCode: string;
  quantity: number;
  mrp: number; // Gross Amount / MRP
  discountPercent: number; // Discount % (e.g. 10, 0, 30)
  gst: number; // GST Amount (₹)
  totalAmount: number; // Net total after discount
  weightInGrams?: number;
}

export interface InvoiceOrderInfo {
  orderId: string;
  orderDate: string; // e.g. "18-04-2025, 11:37 PM"
  invoiceNumber: string; // e.g. "IN-1650305367-38784"
  invoiceDate: string; // e.g. "19-04-2025, 05:49 AM"
  gstin: string; // e.g. "10DCZPK2172R1ZW"
  paymentStatus: "Paid" | "Pending" | "Refunded" | string;
  paymentMode: string; // e.g. "Online / UPI"
  shippingMode: string; // e.g. "India Post / Courier"
}

export interface InvoiceAddress {
  name: string;
  line1: string; // e.g. "103 Vraj Complex, Vadodara, Gujarat, India"
  line2: string; // e.g. "Post Office: Bajwada - 390022"
  line3: string; // e.g. "Landmark: KhatriPole | Mobile: 9426848810"
}

export interface InvoiceSummary {
  subtotal: number;
  shippingCharge: number;
  handlingCharge: number;
  gst: number;
  discount: number;
  totalPrice: number;
  totalWeight: string; // e.g. "413 Gram"
  currency: string;
}

export interface InvoiceShipping {
  deliveryPartner: string; // "India Post / Courier"
  trackingUrl: string; // "https://www.indiapost.gov.in/"
  trackingNumber?: string;
  weightNote?: string;
}

export interface InvoiceSeller {
  name: string;
  tagline: string;
  registeredAddress: string[];
  contactAddress: string[];
  mobile: string[];
  email: string;
  website: string;
}

export interface InvoiceData {
  orderInfo: InvoiceOrderInfo;
  billingAddress: InvoiceAddress;
  shippingAddress: InvoiceAddress;
  items: InvoiceItem[];
  shipping: InvoiceShipping;
  summary: InvoiceSummary;
  seller: InvoiceSeller;
}

// Default Reference Tax Invoice Data matching Saraswatam specification exactly
export const REFERENCE_INVOICE_DATA: InvoiceData = {
  orderInfo: {
    orderId: "OD-1650343032-82586",
    orderDate: "18-04-2025, 11:37 PM",
    invoiceNumber: "IN-1650305367-38784",
    invoiceDate: "19-04-2025, 05:49 AM",
    gstin: "10DCZPK2172R1ZW",
    paymentStatus: "Paid",
    paymentMode: "Online / UPI",
    shippingMode: "India Post / Courier",
  },
  billingAddress: {
    name: "Bhatt Hardik",
    line1: "103 Vraj Complex, Vadodara, Gujarat, India",
    line2: "Post Office: Bajwada - 390022",
    line3: "Landmark: KhatriPole | Mobile: 9426848810",
  },
  shippingAddress: {
    name: "Bhatt Hardik",
    line1: "103 Vraj Complex, Vadodara, Gujarat, India",
    line2: "Post Office: Bajwada - 390022",
    line3: "Landmark: KhatriPole | Mobile: 9426848810",
  },
  items: [
    {
      serialNumber: 1,
      productName: "Rasamanjari",
      productCode: "007-SVP-0006-KS",
      quantity: 1,
      mrp: 35,
      discountPercent: 10,
      gst: 0,
      totalAmount: 32,
      weightInGrams: 85,
    },
    {
      serialNumber: 2,
      productName: "Chanda",
      productCode: "022-JSP-0002-CS",
      quantity: 1,
      mrp: 10,
      discountPercent: 0,
      gst: 0,
      totalAmount: 10,
      weightInGrams: 48,
    },
    {
      serialNumber: 3,
      productName: "ALANKAR BHUSHAN",
      productCode: "007-SRM-0038-KS",
      quantity: 1,
      mrp: 225,
      discountPercent: 30,
      gst: 0,
      totalAmount: 158,
      weightInGrams: 280,
    },
  ],
  shipping: {
    deliveryPartner: "India Post / Courier",
    trackingUrl: "https://www.indiapost.gov.in / Courier tracking URL",
    trackingNumber: "EP1650343032IN",
    weightNote: "Packing Weight Extra",
  },
  summary: {
    subtotal: 200,
    shippingCharge: 100,
    handlingCharge: 30,
    gst: 0,
    discount: 90,
    totalPrice: 240,
    totalWeight: "413 Gram",
    currency: "INR",
  },
  seller: {
    name: "Saraswatam Publication",
    tagline: "An Authentic Gateway to Heritage and Knowledge",
    registeredAddress: [
      "Bankipur Gorakh, P.O. - Fatuha",
      "Patna, Bihar - 803201",
    ],
    contactAddress: [
      "Saraswatam Publication",
      "H.No-15A, Street No-9,",
      "Kh. No - 418, Block-C, Laxmi Vihar,",
      "P.O.- Burari,",
      "Delhi - 110084",
    ],
    mobile: ["7669695222", "7669697444"],
    email: "info@saraswatam.com",
    website: "www.saraswatam.com",
  },
};

// Known system orders map for seamless integration with existing my-orders data
export const KNOWN_SYSTEM_ORDERS: Record<string, Partial<InvoiceData>> = {
  "SW12345678": {
    orderInfo: {
      orderId: "#SW12345678",
      orderDate: "02 May 2024, 02:15 PM",
      invoiceNumber: "IN-SW12345678-01",
      invoiceDate: "02 May 2024, 02:30 PM",
      gstin: "10DCZPK2172R1ZW",
      paymentStatus: "Paid",
      paymentMode: "Online / UPI",
      shippingMode: "India Post / Courier",
    },
    billingAddress: {
      name: "Rahul Sharma",
      line1: "102 Saraswati Enclave, Sector 14",
      line2: "New Delhi, Delhi - 110001",
      line3: "Landmark: Near Metro Station | Mobile: +91 98765 43210",
    },
    shippingAddress: {
      name: "Rahul Sharma",
      line1: "102 Saraswati Enclave, Sector 14",
      line2: "New Delhi, Delhi - 110001",
      line3: "Landmark: Near Metro Station | Mobile: +91 98765 43210",
    },
    items: [
      {
        serialNumber: 1,
        productName: "Ramayana Sandarbha",
        productCode: "001-RSM-0012-SA",
        quantity: 1,
        mrp: 420,
        discountPercent: 24,
        gst: 0,
        totalAmount: 320,
        weightInGrams: 360,
      },
    ],
    summary: {
      subtotal: 320,
      shippingCharge: 0,
      handlingCharge: 0,
      gst: 0,
      discount: 100,
      totalPrice: 320,
      totalWeight: "360 Gram",
      currency: "INR",
    },
  },
  "SW12345677": {
    orderInfo: {
      orderId: "#SW12345677",
      orderDate: "28 Apr 2024, 11:20 AM",
      invoiceNumber: "IN-SW12345677-01",
      invoiceDate: "28 Apr 2024, 11:45 AM",
      gstin: "10DCZPK2172R1ZW",
      paymentStatus: "Paid",
      paymentMode: "Online / UPI",
      shippingMode: "India Post / Courier",
    },
    billingAddress: {
      name: "Rahul Sharma",
      line1: "102 Saraswati Enclave, Sector 14",
      line2: "New Delhi, Delhi - 110001",
      line3: "Landmark: Near Metro Station | Mobile: +91 98765 43210",
    },
    shippingAddress: {
      name: "Rahul Sharma",
      line1: "102 Saraswati Enclave, Sector 14",
      line2: "New Delhi, Delhi - 110001",
      line3: "Landmark: Near Metro Station | Mobile: +91 98765 43210",
    },
    items: [
      {
        serialNumber: 1,
        productName: "NCERT Notes Set & Vedic Reference",
        productCode: "002-NRT-0045-VR",
        quantity: 1,
        mrp: 99,
        discountPercent: 10,
        gst: 0,
        totalAmount: 89,
        weightInGrams: 150,
      },
    ],
    summary: {
      subtotal: 89,
      shippingCharge: 0,
      handlingCharge: 0,
      gst: 0,
      discount: 10,
      totalPrice: 89,
      totalWeight: "150 Gram",
      currency: "INR",
    },
  },
};

/**
 * Resolves Invoice Data dynamically for any orderId:
 * 1. Checks known system orders (e.g. from existing MyOrders).
 * 2. Checks browser localStorage for real checkout placed orders.
 * 3. Falls back gracefully to the reference demo data with orderId applied.
 */
export function getInvoiceData(orderId?: string): InvoiceData {
  const cleanId = orderId ? orderId.replace(/^#/, "").trim() : "";

  // 1. Check known system orders
  if (cleanId && KNOWN_SYSTEM_ORDERS[cleanId]) {
    const known = KNOWN_SYSTEM_ORDERS[cleanId];
    return {
      ...REFERENCE_INVOICE_DATA,
      ...known,
      orderInfo: {
        ...REFERENCE_INVOICE_DATA.orderInfo,
        ...known.orderInfo,
      },
      billingAddress: {
        ...REFERENCE_INVOICE_DATA.billingAddress,
        ...known.billingAddress,
      },
      shippingAddress: {
        ...REFERENCE_INVOICE_DATA.shippingAddress,
        ...known.shippingAddress,
      },
      items: known.items || REFERENCE_INVOICE_DATA.items,
      summary: {
        ...REFERENCE_INVOICE_DATA.summary,
        ...known.summary,
      },
      seller: REFERENCE_INVOICE_DATA.seller,
    };
  }

  // 2. Check localStorage if available in browser
  if (typeof window !== "undefined" && cleanId) {
    try {
      const storedPlacedOrders = localStorage.getItem("saraswatam_recent_orders");
      if (storedPlacedOrders) {
        const parsed = JSON.parse(storedPlacedOrders);
        const match = Array.isArray(parsed)
          ? parsed.find((o: any) => o.orderId === cleanId || o.orderId === `#${cleanId}`)
          : null;

        if (match) {
          const items: InvoiceItem[] = Array.isArray(match.items) && match.items.length > 0
            ? match.items.map((it: any, idx: number) => ({
                serialNumber: idx + 1,
                productName: it.title || it.name || "Saraswatam Publication Book",
                productCode: it.code || `00${idx + 1}-SRM-00${idx + 10}-KS`,
                quantity: it.quantity || it.qty || 1,
                mrp: it.originalPrice || it.price || 100,
                discountPercent: it.discountPercent || (it.originalPrice ? Math.round(((it.originalPrice - it.price) / it.originalPrice) * 100) : 0),
                gst: 0,
                totalAmount: (it.price || 100) * (it.quantity || it.qty || 1),
                weightInGrams: it.weight || 200,
              }))
            : REFERENCE_INVOICE_DATA.items;

          const subtotal = items.reduce((acc, curr) => acc + curr.totalAmount, 0);
          const shippingCharge = match.shippingCharge ?? (subtotal >= 1000 ? 0 : 40);
          const handlingCharge = match.handlingCharge ?? 0;
          const totalPrice = subtotal + shippingCharge + handlingCharge;

          return {
            ...REFERENCE_INVOICE_DATA,
            orderInfo: {
              ...REFERENCE_INVOICE_DATA.orderInfo,
              orderId: match.orderId || `#${cleanId}`,
              orderDate: match.date || REFERENCE_INVOICE_DATA.orderInfo.orderDate,
              invoiceNumber: `IN-${cleanId.replace(/\D/g, "").slice(0, 10) || "1650305367"}-38784`,
              paymentStatus: match.paymentStatus || "Paid",
              paymentMode: match.paymentMethod || "Online / UPI",
            },
            billingAddress: match.billingAddress || match.shippingAddress || REFERENCE_INVOICE_DATA.billingAddress,
            shippingAddress: match.shippingAddress || REFERENCE_INVOICE_DATA.shippingAddress,
            items,
            summary: {
              subtotal,
              shippingCharge,
              handlingCharge,
              gst: 0,
              discount: match.discount || 0,
              totalPrice,
              totalWeight: `${items.reduce((acc, it) => acc + (it.weightInGrams || 150), 0)} Gram`,
              currency: "INR",
            },
          };
        }
      }
    } catch {
      // Ignore localStorage errors and fallback to reference data
    }
  }

  // 3. Fallback to reference invoice data with matching order ID
  if (cleanId) {
    return {
      ...REFERENCE_INVOICE_DATA,
      orderInfo: {
        ...REFERENCE_INVOICE_DATA.orderInfo,
        orderId: cleanId.startsWith("OD-") || cleanId.startsWith("#") ? cleanId : `OD-${cleanId}`,
        invoiceNumber: `IN-${cleanId.replace(/\D/g, "").slice(0, 10) || "1650305367"}-38784`,
      },
    };
  }

  return REFERENCE_INVOICE_DATA;
}

