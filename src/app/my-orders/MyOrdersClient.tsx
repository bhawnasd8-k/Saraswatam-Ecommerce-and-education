"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  CheckCircle2,
  Truck,
  Clock,
  XCircle,
  Eye,
  Download,
  Headphones,
  ShoppingBag,
  PackageX,
  X,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import styles from "./MyOrders.module.css";
import OrderDetailsModal, { OrderItem } from "./OrderDetailsModal";

const INITIAL_ORDERS: OrderItem[] = [
  {
    id: "#SW12345678",
    productId: "p101",
    productName: "Ramayana Sandarbha",
    productImage: "/img/book/01.png",
    type: "Book",
    quantity: 1,
    price: 320,
    orderDate: "02 May 2024",
    status: "Delivered",
    paymentStatus: "Paid",
    shippingAddress: {
      name: "Rahul Sharma",
      address: "102 Saraswati Enclave, Sector 14",
      city: "New Delhi",
      pincode: "110001",
      phone: "+91 98765 43210",
    },
    summary: {
      subtotal: 320,
      discount: 0,
      shipping: 0,
      total: 320,
    },
    invoiceUrl: "/invoices/SW12345678.pdf",
    canCancel: false,
  },
  {
    id: "#SW12345677",
    productId: "p102",
    productName: "NCERT Notes Set",
    productImage: "/img/book/books01.png",
    type: "E-Book",
    quantity: 1,
    price: 89,
    orderDate: "28 Apr 2024",
    status: "Shipped",
    paymentStatus: "Paid",
    shippingAddress: {
      name: "Rahul Sharma",
      address: "102 Saraswati Enclave, Sector 14",
      city: "New Delhi",
      pincode: "110001",
      phone: "+91 98765 43210",
    },
    summary: {
      subtotal: 99,
      discount: 10,
      shipping: 0,
      total: 89,
    },
    invoiceUrl: "/invoices/SW12345677.pdf",
    trackingUrl: "/track-order",
    canCancel: false,
  },
  {
    id: "#SW12345676",
    productId: "p103",
    productName: "Physics Class 10",
    productImage: "/img/book/mcq.png",
    type: "MCQ Test",
    quantity: 1,
    price: 199,
    orderDate: "25 Apr 2024",
    status: "Processing",
    paymentStatus: "Paid",
    shippingAddress: {
      name: "Rahul Sharma",
      address: "102 Saraswati Enclave, Sector 14",
      city: "New Delhi",
      pincode: "110001",
      phone: "+91 98765 43210",
    },
    summary: {
      subtotal: 249,
      discount: 50,
      shipping: 0,
      total: 199,
    },
    invoiceUrl: "/invoices/SW12345676.pdf",
    canCancel: true,
  },
  {
    id: "#SW12345675",
    productId: "p104",
    productName: "Sharma Sir (1 Month)",
    productImage: "/img/teacher/01.png",
    type: "Teachers",
    quantity: 1,
    price: 499,
    orderDate: "20 Apr 2024",
    status: "Cancelled",
    paymentStatus: "Refunded",
    shippingAddress: {
      name: "Rahul Sharma",
      address: "102 Saraswati Enclave, Sector 14",
      city: "New Delhi",
      pincode: "110001",
      phone: "+91 98765 43210",
    },
    summary: {
      subtotal: 499,
      discount: 0,
      shipping: 0,
      total: 499,
    },
    invoiceUrl: "/invoices/SW12345675.pdf",
    canCancel: false,
  },
];

const CATEGORY_TABS = ["All Orders", "Books", "E-Books", "MCQ Tests", "Teachers"];

export interface MyOrdersClientProps {
  embedded?: boolean;
}

export default function MyOrdersClient({ embedded = false }: MyOrdersClientProps) {
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [activeTab, setActiveTab] = useState<string>("All Orders");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null);

  // Filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      // Category tab matching
      if (activeTab === "Books" && order.type !== "Book") return false;
      if (activeTab === "E-Books" && order.type !== "E-Book") return false;
      if (activeTab === "MCQ Tests" && order.type !== "MCQ Test") return false;
      if (activeTab === "Teachers" && order.type !== "Teachers") return false;

      // Status dropdown matching
      if (statusFilter !== "All" && order.status !== statusFilter) return false;

      // Search matching (ID or Name or Type)
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesId = order.id.toLowerCase().includes(q);
        const matchesName = order.productName.toLowerCase().includes(q);
        const matchesType = order.type.toLowerCase().includes(q);
        if (!matchesId && !matchesName && !matchesType) return false;
      }

      return true;
    });
  }, [orders, activeTab, searchQuery, statusFilter]);

  const handleCancelOrder = (orderId: string) => {
    if (confirm(`Are you sure you want to cancel order ${orderId}?`)) {
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? { ...o, status: "Cancelled", canCancel: false, paymentStatus: "Refunded" }
            : o
        )
      );
    }
  };

  const renderStatusBadge = (status: OrderItem["status"]) => {
    switch (status) {
      case "Delivered":
        return (
          <span className={`${styles.badge} ${styles.badgeDelivered}`}>
            <CheckCircle2 size={13} className={styles.badgeIcon} /> Delivered
          </span>
        );
      case "Shipped":
        return (
          <span className={`${styles.badge} ${styles.badgeShipped}`}>
            <Truck size={13} className={styles.badgeIcon} /> Shipped
          </span>
        );
      case "Processing":
        return (
          <span className={`${styles.badge} ${styles.badgeProcessing}`}>
            <Clock size={13} className={styles.badgeIcon} /> Processing
          </span>
        );
      case "Cancelled":
        return (
          <span className={`${styles.badge} ${styles.badgeCancelled}`}>
            <XCircle size={13} className={styles.badgeIcon} /> Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  const mainOrdersContent = (
    <>
      {/* Page Title & Subtitle */}
      <div className={styles.pageHeader}>
        <h1 className={styles.title}>My Orders</h1>
        <p className={styles.subtitle}>Track, manage and reorder your purchases</p>
      </div>

      {/* Navigation & Controls Bar */}
      <div className={styles.controlsBar}>
        {/* Category Tabs */}
        <div className={styles.tabsWrapper}>
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab}
              className={`${styles.tabBtn} ${
                activeTab === tab ? styles.tabBtnActive : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Filter & Search */}
        <div className={styles.filterControls}>
          <div className={styles.searchBox}>
            <Search size={16} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search Order ID..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select
            className={styles.filterSelect}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Delivered">Delivered</option>
            <option value="Shipped">Shipped</option>
            <option value="Processing">Processing</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Order List / Empty State */}
      {filteredOrders.length > 0 ? (
        <div className={styles.orderList}>
          {filteredOrders.map((order) => (
            <div key={order.id} className={styles.orderCard}>
              <div className={styles.cardInner}>
                {/* Left: Product Info */}
                <div className={styles.productInfoSection}>
                  <img
                    src={order.productImage}
                    alt={order.productName}
                    className={styles.productImage}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/img/book/01.png";
                    }}
                  />
                  <div className={styles.productMeta}>
                    <span className={styles.orderId}>{order.id}</span>
                    <h3 className={styles.productName}>{order.productName}</h3>
                    <span className={styles.productCategory}>{order.type}</span>
                    <div className={styles.priceQtyRow}>
                      <span className={styles.qtyText}>Qty: {order.quantity}</span>
                      <span className={styles.priceText}>₹{order.price}</span>
                    </div>
                  </div>
                </div>

                {/* Center: Order Date */}
                <div className={styles.dateSection}>
                  <span className={styles.dateLabel}>Order Date</span>
                  <span className={styles.dateValue}>{order.orderDate}</span>
                </div>

                {/* Right: Status & Actions */}
                <div className={styles.statusActionSection}>
                  {renderStatusBadge(order.status)}

                  <div className={styles.actionGroup}>
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className={styles.btnSecondary}
                    >
                      <Eye size={14} /> View Details
                    </button>

                    {order.status === "Delivered" && (
                      <button
                        onClick={() => alert(`Downloading Invoice for ${order.id}`)}
                        className={styles.btnPrimary}
                      >
                        <Download size={14} /> Download Invoice
                      </button>
                    )}

                    {order.status === "Shipped" && (
                      <>
                        <Link href="/track-order" className={styles.btnSecondary}>
                          <Truck size={14} /> Track Order
                        </Link>
                        <button
                          onClick={() => {
                            const cleanId = order.id.replace(/^#/, "");
                            window.open(`/invoice/${encodeURIComponent(cleanId)}/`, "_blank");
                          }}
                          className={styles.btnPrimary}
                        >
                          <Download size={14} /> Download Invoice
                        </button>
                      </>
                    )}

                    {order.status === "Processing" && (
                      <button
                        onClick={() => handleCancelOrder(order.id)}
                        className={styles.btnCancel}
                      >
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState}>
          <div className={styles.emptyIconCircle}>
            <PackageX size={36} />
          </div>
          <h2 className={styles.emptyTitle}>No Orders Found</h2>
          <p className={styles.emptyDesc}>
            {searchQuery || activeTab !== "All Orders" || statusFilter !== "All"
              ? "Try searching with a different order ID or clearing active filters."
              : "Your purchased books, e-books and learning resources will appear here once you place an order."}
          </p>
          <Link href="/bookstore" className={styles.btnPrimary}>
            <ShoppingBag size={16} /> Start Shopping
          </Link>
        </div>
      )}

      {/* Support Section */}
      <div className={styles.supportCard}>
        <div className={styles.supportLeft}>
          <div className={styles.supportIconCircle}>
            <Headphones size={24} />
          </div>
          <div>
            <h3 className={styles.supportTitle}>Need Help?</h3>
            <p className={styles.supportDesc}>
              We are here to help you with your orders, returns, or learning subscriptions.
            </p>
          </div>
        </div>
        <a
          href="https://wa.me/917669697444"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.btnPrimary}
        >
          Contact Support <ArrowRight size={15} />
        </a>
      </div>

      {/* Modal View Details */}
      {selectedOrder && (
        <OrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onCancelOrder={handleCancelOrder}
        />
      )}
    </>
  );

  if (embedded) {
    return <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>{mainOrdersContent}</div>;
  }

  return (
    <div className={styles.pageWrapper}>
      {/* Breadcrumb Header */}
      <div className={styles.breadcrumbSection}>
        <div className={styles.breadcrumbContainer}>
          <nav className={styles.breadcrumbNav} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={14} />
            <span>My Orders</span>
          </nav>
        </div>
      </div>

      <div className={styles.container}>{mainOrdersContent}</div>
    </div>
  );
}
