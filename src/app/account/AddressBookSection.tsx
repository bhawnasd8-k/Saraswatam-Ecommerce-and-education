"use client";

import React, { useState } from "react";
import {
  MapPin,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Home,
  Briefcase,
  Building,
  Phone,
  X,
  Sparkles,
} from "lucide-react";
import {
  AddressItem,
  getStoredAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from "./accountService";
import "./account.css";

interface AddressBookSectionProps {
  userId: string;
}

export default function AddressBookSection({ userId }: AddressBookSectionProps) {
  const [addresses, setAddresses] = useState<AddressItem[]>(() => getStoredAddresses(userId));
  const [prevUserId, setPrevUserId] = useState(userId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<AddressItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    flatBuilding: "",
    streetArea: "",
    city: "",
    state: "Uttar Pradesh",
    pincode: "",
    type: "Home" as "Home" | "Work" | "Other",
    isDefault: false,
  });

  const [formError, setFormError] = useState("");

  if (userId !== prevUserId) {
    setPrevUserId(userId);
    setAddresses(getStoredAddresses(userId));
  }

  // Open Modal for Create
  const handleOpenAddModal = () => {
    setEditingAddress(null);
    setFormData({
      name: "",
      phone: "",
      flatBuilding: "",
      streetArea: "",
      city: "",
      state: "Uttar Pradesh",
      pincode: "",
      type: "Home",
      isDefault: addresses.length === 0,
    });
    setFormError("");
    setIsModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEditModal = (addr: AddressItem) => {
    setEditingAddress(addr);
    setFormData({
      name: addr.name,
      phone: addr.phone,
      flatBuilding: addr.flatBuilding,
      streetArea: addr.streetArea,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      type: addr.type,
      isDefault: addr.isDefault,
    });
    setFormError("");
    setIsModalOpen(true);
  };

  // Form Submit Handler
  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.flatBuilding.trim() ||
      !formData.streetArea.trim() ||
      !formData.city.trim() ||
      !formData.pincode.trim()
    ) {
      setFormError("Please fill in all required fields.");
      return;
    }

    if (editingAddress) {
      const updated = updateAddress(userId, {
        ...formData,
        id: editingAddress.id,
        userId,
      });
      setAddresses(updated);
    } else {
      const updated = addAddress(userId, formData);
      setAddresses(updated);
    }

    setIsModalOpen(false);
  };

  // Delete Handler
  const handleDelete = (id: string) => {
    const updated = deleteAddress(userId, id);
    setAddresses(updated);
    setDeleteConfirmId(null);
  };

  // Set Default Handler
  const handleSetDefault = (id: string) => {
    const updated = setDefaultAddress(userId, id);
    setAddresses(updated);
  };

  // Icon Helper for Address Type
  const renderTypeIcon = (type: AddressItem["type"]) => {
    switch (type) {
      case "Home":
        return <Home size={14} />;
      case "Work":
        return <Briefcase size={14} />;
      default:
        return <Building size={14} />;
    }
  };

  return (
    <div className="account-card sectionCard">
      {/* Header */}
      <div className="account-header sectionHeader account-header-wrap">
        <div>
          <h2 className="account-title sectionTitle">
            <MapPin size={22} color="#de9443" /> Address Book
          </h2>
          <p className="account-header-desc">
            Manage your saved delivery and billing addresses for fast checkout.
          </p>
        </div>

        <button onClick={handleOpenAddModal} className="account-button-outline btnViewAll">
          <Plus size={16} /> Add New Address
        </button>
      </div>

      {/* Address Cards Grid */}
      {addresses.length > 0 ? (
        <div className="account-address-grid">
          {addresses.map((addr) => {
            const isDefault = addr.isDefault;
            const tagTypeClass =
              addr.type === "Home"
                ? "account-address-tag-home"
                : addr.type === "Work"
                ? "account-address-tag-work"
                : "account-address-tag-other";

            return (
              <div
                key={addr.id}
                className={`account-address-card-item ${
                  isDefault ? "account-address-card-item-default" : ""
                }`}
              >
                <div>
                  {/* Top Row: Type & Default Badge */}
                  <div className="account-address-card-top">
                    <span className={`account-address-tag ${tagTypeClass}`}>
                      {renderTypeIcon(addr.type)} {addr.type}
                    </span>

                    {isDefault && (
                      <span className="account-address-default-badge">
                        <CheckCircle2 size={13} /> Default Address
                      </span>
                    )}
                  </div>

                  {/* Name & Phone */}
                  <h3 className="account-address-name">
                    {addr.name}
                  </h3>

                  <p className="account-address-phone">
                    <Phone size={14} color="#64748b" /> {addr.phone}
                  </p>

                  {/* Address Lines */}
                  <div
                    className={`account-address-lines-box ${
                      isDefault ? "account-address-lines-box-default" : ""
                    }`}
                  >
                    <div className="account-address-lines-building">{addr.flatBuilding}</div>
                    <div>{addr.streetArea}</div>
                    <div>
                      {addr.city}, {addr.state} - <strong>{addr.pincode}</strong>
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="account-address-card-footer">
                  {!isDefault ? (
                    <button
                      onClick={() => handleSetDefault(addr.id)}
                      className="account-address-btn-set-default"
                    >
                      Set as Default
                    </button>
                  ) : (
                    <span className="account-address-primary-label">
                      ✓ Primary Delivery Address
                    </span>
                  )}

                  <div className="account-address-action-btns">
                    <button
                      onClick={() => handleOpenEditModal(addr)}
                      title="Edit Address"
                      className="account-address-btn-edit"
                    >
                      <Edit2 size={14} />
                    </button>

                    <button
                      onClick={() => setDeleteConfirmId(addr.id)}
                      title="Delete Address"
                      className="account-address-btn-delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="account-address-empty-state">
          <div className="account-address-empty-icon-wrap">
            <MapPin size={28} />
          </div>
          <h3 className="account-address-empty-title">
            No Saved Addresses
          </h3>
          <p className="account-address-empty-desc">
            You don&apos;t have any saved delivery addresses in your address book. Add an address for faster checkout.
          </p>
          <button onClick={handleOpenAddModal} className="account-button-outline btnViewAll">
            <Plus size={16} /> Add Your First Address
          </button>
        </div>
      )}

      {/* Add / Edit Address Modal */}
      {isModalOpen && (
        <div className="modalOverlay" onClick={() => setIsModalOpen(false)}>
          <div
            className="modalCard account-address-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="account-address-modal-header">
              <h3 className="account-address-modal-title">
                {editingAddress ? "Edit Delivery Address" : "Add New Address"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="account-address-modal-close"
              >
                <X size={20} />
              </button>
            </div>

            {formError && (
              <div className="account-address-error-banner">
                ⚠️ {formError}
              </div>
            )}

            <form onSubmit={handleSubmitForm}>
              <div className="account-address-form-2col">
                <div>
                  <label className="account-form-label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bhawna Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="account-address-form-input"
                  />
                </div>

                <div>
                  <label className="account-form-label">
                    Mobile Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="account-address-form-input"
                  />
                </div>
              </div>

              <div className="account-address-form-group-spaced">
                <label className="account-form-label">
                  House / Flat / Building / Apartment *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flat 102, Building B, Saraswati Enclave"
                  value={formData.flatBuilding}
                  onChange={(e) => setFormData({ ...formData, flatBuilding: e.target.value })}
                  className="account-address-form-input"
                />
              </div>

              <div className="account-address-form-group-spaced">
                <label className="account-form-label">
                  Street / Area / Landmark *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sector 14, Near Kendriya Vidyalaya"
                  value={formData.streetArea}
                  onChange={(e) => setFormData({ ...formData, streetArea: e.target.value })}
                  className="account-address-form-input"
                />
              </div>

              <div className="account-address-form-3col">
                <div>
                  <label className="account-form-label">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Agra"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="account-address-form-input-city"
                  />
                </div>

                <div>
                  <label className="account-form-label">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Uttar Pradesh"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="account-address-form-input-city"
                  />
                </div>

                <div>
                  <label className="account-form-label">
                    Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="282002"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    className="account-address-form-input-city"
                  />
                </div>
              </div>

              {/* Address Type Selection */}
              <div className="account-address-form-group-spaced">
                <label className="account-form-label">
                  Address Type
                </label>
                <div className="account-type-selector-row">
                  {(["Home", "Work", "Other"] as const).map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setFormData({ ...formData, type })}
                      className={`account-address-type-btn ${
                        formData.type === type ? "account-address-type-btn-active" : ""
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Set Default Checkbox */}
              <div className="account-address-default-checkbox-wrap">
                <input
                  type="checkbox"
                  id="chkDefault"
                  checked={formData.isDefault}
                  onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                  className="account-address-default-checkbox"
                />
                <label htmlFor="chkDefault" className="account-address-default-checkbox-label">
                  Make this my default delivery address
                </label>
              </div>

              <div className="modalActions account-address-form-group-spaced">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btnCancelModal">
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btnViewAll account-address-submit-btn"
                >
                  {editingAddress ? "Save Changes" : "Add Address"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="modalOverlay" onClick={() => setDeleteConfirmId(null)}>
          <div className="modalCard" onClick={(e) => e.stopPropagation()}>
            <div className="modalIconCircle">
              <Trash2 size={26} />
            </div>
            <h3 className="modalTitle">Delete Address?</h3>
            <p className="modalDesc">
              Are you sure you want to delete this delivery address from your account?
            </p>
            <div className="modalActions">
              <button onClick={() => setDeleteConfirmId(null)} className="btnCancelModal">
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="btnLogoutConfirm"
              >
                Delete Address
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
