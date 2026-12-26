export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarInitials: string;
}

export interface AddressItem {
  id: string;
  userId: string;
  name: string;
  phone: string;
  flatBuilding: string;
  streetArea: string;
  city: string;
  state: string;
  pincode: string;
  type: "Home" | "Work" | "Other";
  isDefault: boolean;
}

export interface OrderProductItem {
  id: string;
  title: string;
  productType: "Book" | "MCQ Test" | "E-Book" | "PDF";
  subject?: string;
  numberOfTests?: string;
  coverImage?: string;
  fileSize?: string;
  fileUrl?: string;
  startTestUrl?: string;
}

export interface UserOrder {
  orderId: string;
  userId: string;
  orderDate: string;
  status: "Delivered" | "Shipped" | "Processing" | "Cancelled" | "Completed";
  paymentStatus: "Paid" | "Pending" | "Refunded" | "Failed";
  items: OrderProductItem[];
}

export interface PurchasedMCQTest {
  id: string;
  orderId: string;
  title: string;
  subject: string;
  numberOfTests: string;
  purchaseDate: string;
  validityStatus: string;
  startTestUrl: string;
}

export interface PurchasedDownload {
  id: string;
  orderId: string;
  title: string;
  coverImage: string;
  purchaseDate: string;
  fileType: string;
  fileSize: string;
  downloadUrl: string;
}

// ----------------------------------------------------
// DEFAULT MOCK USERS & DATA
// ----------------------------------------------------

export const LOGGED_IN_USER: UserProfile = {
  id: "usr_bhawna_101",
  name: "Bhawna Sharma",
  email: "bhawna.sharma@saraswatam.in",
  phone: "+91 98765 43210",
  avatarInitials: "BS",
};

export const INITIAL_ADDRESSES: AddressItem[] = [
  {
    id: "addr_1",
    userId: "usr_bhawna_101",
    name: "Bhawna Sharma",
    phone: "+91 98765 43210",
    flatBuilding: "102, Saraswati Enclave, Flat 4B",
    streetArea: "Sector 14, Near Kendriya Vidyalaya",
    city: "Agra",
    state: "Uttar Pradesh",
    pincode: "282002",
    type: "Home",
    isDefault: true,
  },
  {
    id: "addr_2",
    userId: "usr_bhawna_101",
    name: "Bhawna Sharma",
    phone: "+91 98765 43210",
    flatBuilding: "Plot 45, Saraswatam Academic Hub",
    streetArea: "MG Road, Civil Lines",
    city: "Agra",
    state: "Uttar Pradesh",
    pincode: "282001",
    type: "Work",
    isDefault: false,
  },
];

export const MOCK_USER_ORDERS: UserOrder[] = [
  {
    orderId: "#SW12345678",
    userId: "usr_bhawna_101",
    orderDate: "12 Apr 2025",
    status: "Delivered",
    paymentStatus: "Paid",
    items: [
      {
        id: "prod_mcq_1",
        title: "CTET Sanskrit MCQ Test Series 2025",
        productType: "MCQ Test",
        subject: "CTET & Pedagogy",
        numberOfTests: "15 Full Length Tests",
        startTestUrl: "/mcqbooks",
      },
      {
        id: "prod_pdf_1",
        title: "Sanskrit Vyakaran Praveshika E-Book",
        productType: "E-Book",
        coverImage: "/img/book/01.png",
        fileSize: "5.2 MB",
        fileUrl: "/pdf/book.pdf",
      },
    ],
  },
  {
    orderId: "#SW12345677",
    userId: "usr_bhawna_101",
    orderDate: "10 Apr 2025",
    status: "Shipped",
    paymentStatus: "Paid",
    items: [
      {
        id: "prod_mcq_2",
        title: "UP TGT/PGT Sanskrit MCQ Master Series",
        productType: "MCQ Test",
        subject: "TGT / PGT Sanskrit",
        numberOfTests: "20 Topic-wise Mock Tests",
        startTestUrl: "/mcqbooks",
      },
      {
        id: "prod_pdf_2",
        title: "Shri Ramcharitmanas Sampurna Commentary PDF",
        productType: "PDF",
        coverImage: "/img/book/finalbook.png",
        fileSize: "15.6 MB",
        fileUrl: "/pdf/book.pdf",
      },
    ],
  },
  {
    orderId: "#SW12345676",
    userId: "usr_bhawna_101",
    orderDate: "08 Apr 2025",
    status: "Processing",
    paymentStatus: "Paid",
    items: [
      {
        id: "prod_pdf_3",
        title: "NCERT Class 10 Physics Notes & MCQ Bank",
        productType: "PDF",
        coverImage: "/img/book/02.png",
        fileSize: "8.4 MB",
        fileUrl: "/pdf/book.pdf",
      },
    ],
  },
  {
    orderId: "#SW12345675",
    userId: "usr_bhawna_101",
    orderDate: "05 Apr 2025",
    status: "Cancelled",
    paymentStatus: "Refunded",
    items: [
      {
        id: "prod_mcq_cancelled",
        title: "General Knowledge MCQ Pack",
        productType: "MCQ Test",
        subject: "General Knowledge",
        numberOfTests: "10 Tests",
      },
      {
        id: "prod_pdf_cancelled",
        title: "Basic Sanskrit Primer PDF",
        productType: "PDF",
        fileUrl: "/pdf/book.pdf",
      },
    ],
  },
];

// ----------------------------------------------------
// LOCALSTORAGE ADDRESS BOOK HELPER FUNCTIONS
// ----------------------------------------------------

const STORAGE_KEY_ADDRESSES = "saraswatam_user_addresses";

export function getStoredAddresses(userId: string): AddressItem[] {
  if (typeof window === "undefined") {
    return INITIAL_ADDRESSES.filter((a) => a.userId === userId);
  }
  try {
    const data = localStorage.getItem(STORAGE_KEY_ADDRESSES);
    if (data) {
      const parsed: AddressItem[] = JSON.parse(data);
      const userAddrs = parsed.filter((a) => a.userId === userId);
      if (userAddrs.length > 0) return userAddrs;
    }
  } catch (e) {
    console.error("Failed to load addresses from localStorage", e);
  }
  // Fallback initial addresses
  return INITIAL_ADDRESSES.filter((a) => a.userId === userId);
}

export function saveStoredAddresses(addresses: AddressItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY_ADDRESSES, JSON.stringify(addresses));
  } catch (e) {
    console.error("Failed to save addresses to localStorage", e);
  }
}

export function addAddress(userId: string, newAddr: Omit<AddressItem, "id" | "userId">): AddressItem[] {
  const current = getStoredAddresses(userId);
  const id = "addr_" + Date.now();
  
  let isDefault = newAddr.isDefault;
  // If first address, make default automatically
  if (current.length === 0) {
    isDefault = true;
  }

  const updated = current.map((a) => (isDefault ? { ...a, isDefault: false } : a));
  
  const createdItem: AddressItem = {
    ...newAddr,
    id,
    userId,
    isDefault,
  };

  updated.push(createdItem);
  saveStoredAddresses(updated);
  return updated;
}

export function updateAddress(userId: string, updatedAddr: AddressItem): AddressItem[] {
  const current = getStoredAddresses(userId);
  const updated = current.map((a) => {
    if (a.id === updatedAddr.id) {
      return updatedAddr;
    }
    if (updatedAddr.isDefault) {
      return { ...a, isDefault: false };
    }
    return a;
  });

  saveStoredAddresses(updated);
  return updated;
}

export function deleteAddress(userId: string, addressId: string): AddressItem[] {
  const current = getStoredAddresses(userId);
  const filtered = current.filter((a) => a.id !== addressId);

  // If deleted address was default and remaining addresses exist, set first as default
  if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
    filtered[0].isDefault = true;
  }

  saveStoredAddresses(filtered);
  return filtered;
}

export function setDefaultAddress(userId: string, addressId: string): AddressItem[] {
  const current = getStoredAddresses(userId);
  const updated = current.map((a) => ({
    ...a,
    isDefault: a.id === addressId,
  }));

  saveStoredAddresses(updated);
  return updated;
}

// ----------------------------------------------------
// USER PURCHASED MCQ TESTS & DOWNLOADS DERIVATION
// ----------------------------------------------------

export function getUserPurchasedMCQTests(userId: string): PurchasedMCQTest[] {
  const userOrders = MOCK_USER_ORDERS.filter(
    (o) =>
      o.userId === userId &&
      o.paymentStatus === "Paid" &&
      (o.status === "Delivered" || o.status === "Shipped" || o.status === "Processing" || o.status === "Completed")
  );

  const results: PurchasedMCQTest[] = [];

  userOrders.forEach((order) => {
    order.items.forEach((item) => {
      if (item.productType === "MCQ Test") {
        results.push({
          id: `mcq_${order.orderId}_${item.id}`,
          orderId: order.orderId,
          title: item.title,
          subject: item.subject || "Competitive Exam",
          numberOfTests: item.numberOfTests || "10 Practice Tests",
          purchaseDate: order.orderDate,
          validityStatus: "Active • Lifetime Access",
          startTestUrl: item.startTestUrl || "/mcqbooks",
        });
      }
    });
  });

  return results;
}

export function getUserPurchasedDownloads(userId: string): PurchasedDownload[] {
  const userOrders = MOCK_USER_ORDERS.filter(
    (o) =>
      o.userId === userId &&
      o.paymentStatus === "Paid" &&
      (o.status === "Delivered" || o.status === "Shipped" || o.status === "Processing" || o.status === "Completed")
  );

  const results: PurchasedDownload[] = [];

  userOrders.forEach((order) => {
    order.items.forEach((item) => {
      if (item.productType === "E-Book" || item.productType === "PDF") {
        results.push({
          id: `dl_${order.orderId}_${item.id}`,
          orderId: order.orderId,
          title: item.title,
          coverImage: item.coverImage || "/img/book/01.png",
          purchaseDate: order.orderDate,
          fileType: "PDF Document",
          fileSize: item.fileSize || "4.5 MB",
          downloadUrl: item.fileUrl || "/pdf/book.pdf",
        });
      }
    });
  });

  return results;
}
