"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  User,
  Camera,
  CheckCircle2,
  Save,
  Trash2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import "./account.css";
import { LOGGED_IN_USER, INITIAL_ADDRESSES } from "./accountService";

export default function UserDetailsSection() {
  const defaultAddress = INITIAL_ADDRESSES[0];

  // User details state
  const [name, setName] = useState(LOGGED_IN_USER.name);
  const [email, setEmail] = useState(LOGGED_IN_USER.email);
  const [phone, setPhone] = useState(LOGGED_IN_USER.phone);
  const [flatBuilding, setFlatBuilding] = useState(defaultAddress.flatBuilding);
  const [streetArea, setStreetArea] = useState(defaultAddress.streetArea);
  const [city, setCity] = useState(defaultAddress.city);
  const [state, setState] = useState(defaultAddress.state);
  const [pincode, setPincode] = useState(defaultAddress.pincode);
  const [addressType, setAddressType] = useState<"Home" | "Work">(
    defaultAddress.type as "Home" | "Work"
  );

  // Profile photo state
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Feedback notifications
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
    }
  };

  const handleRemovePhoto = () => {
    setPhotoUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3500);
    }, 600);
  };

  const getInitials = (fullName: string) => {
    return fullName
      .split(" ")
      .map((n) => n[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className="account-card sectionCard">
      {/* Header Area */}
      <div className="account-header sectionHeader account-header-gap12">
        <div>
          <h2 className="account-title sectionTitle">
            <User size={22} color="#de9443" /> User Details &amp; Profile
          </h2>
          <p className="account-header-desc">
            View and manage your profile photo, personal information, contact number, and primary address.
          </p>
        </div>

        <Link href="/account?tab=address-book" className="account-button-outline btnViewAll">
          Manage All Addresses <ArrowRight size={14} />
        </Link>
      </div>

      {/* Save Success Banner */}
      {isSaved && (
        <div className="account-success-banner">
          <CheckCircle2 size={20} color="#16a34a" />
          <span>Profile details and address updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="account-form-vertical">
        {/* 1. PROFILE PHOTO SECTION */}
        <div className="account-profile-photo-card">
          <div className="account-photo-avatar-wrap">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt="Profile"
                className="account-photo-avatar-img"
              />
            ) : (
              <div className="account-photo-avatar-initials">
                {getInitials(name) || "BS"}
              </div>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Change Profile Photo"
              className="account-photo-camera-btn"
            >
              <Camera size={14} />
            </button>
          </div>

          <div className="account-photo-info-wrap">
            <h3 className="account-photo-title">Profile Photo</h3>
            <p className="account-photo-desc">
              Upload your photo to personalize your Saraswatam learner account. Recommended square JPG, PNG or WEBP (Max 5MB).
            </p>

            <div className="account-photo-actions-row">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="account-photo-upload-input"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="account-btn-upload-photo"
              >
                <Camera size={14} /> Upload New Photo
              </button>

              {photoUrl && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="account-btn-remove-photo"
                >
                  <Trash2 size={14} /> Remove
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 2. PERSONAL DETAILS: NAME, CONTACT NUMBER & EMAIL */}
        <div className="account-personal-info-card">
          <div className="account-card-header-inner">
            <User size={18} color="#de9443" />
            <h3 className="account-card-title-inner">
              Personal &amp; Contact Information
            </h3>
          </div>

          <div className="account-form-grid-2col">
            {/* Full Name */}
            <div className="account-form-group">
              <label className="account-form-label">
                Full Name <span className="account-required-star">*</span>
              </label>
              <div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className="account-input-text"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="account-form-group">
              <div className="account-label-between-row">
                <label className="account-form-label">
                  Email Address <span className="account-required-star">*</span>
                </label>
                <span className="account-badge-verified">
                  <ShieldCheck size={12} /> Verified
                </span>
              </div>
              <div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="account-input-text"
                />
              </div>
            </div>

            {/* Contact / Mobile Number */}
            <div className="account-form-group">
              <div className="account-label-between-row">
                <label className="account-form-label">
                  Contact Number <span className="account-required-star">*</span>
                </label>
                <span className="account-badge-active">
                  <ShieldCheck size={12} /> Active
                </span>
              </div>
              <div>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter contact number"
                  className="account-input-text"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. PHYSICAL / PRIMARY ADDRESS */}
        <div className="account-personal-info-card">
          <div className="account-address-header-row">
            <div className="account-address-title-group">
              <User size={18} color="#de9443" />
              <h3 className="account-card-title-inner">
                Primary Delivery &amp; Physical Address
              </h3>
            </div>

            <div className="account-address-type-selector">
              {(["Home", "Work"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setAddressType(type)}
                  className={`account-type-pill ${
                    addressType === type ? "account-type-pill-active" : ""
                  }`}
                >
                  {type === "Home" ? "🏡 Home" : "🏢 Work"}
                </button>
              ))}
            </div>
          </div>

          <div className="account-form-grid-2col">
            {/* Flat / Building */}
            <div className="account-col-full">
              <label className="account-form-label">
                Flat, House No., Building, Apartment <span className="account-required-star">*</span>
              </label>
              <input
                type="text"
                required
                value={flatBuilding}
                onChange={(e) => setFlatBuilding(e.target.value)}
                placeholder="E.g. 102, Saraswati Enclave, Flat 4B"
                className="account-input-text account-input-text-regular"
              />
            </div>

            {/* Street / Area / Landmark */}
            <div className="account-col-full">
              <label className="account-form-label">
                Area, Street, Sector, Village, Landmark <span className="account-required-star">*</span>
              </label>
              <input
                type="text"
                required
                value={streetArea}
                onChange={(e) => setStreetArea(e.target.value)}
                placeholder="E.g. Sector 14, Near Kendriya Vidyalaya"
                className="account-input-text account-input-text-regular"
              />
            </div>

            {/* City */}
            <div>
              <label className="account-form-label">
                Town / City <span className="account-required-star">*</span>
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="account-input-text account-input-text-regular"
              />
            </div>

            {/* State */}
            <div>
              <label className="account-form-label">
                State <span className="account-required-star">*</span>
              </label>
              <input
                type="text"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                placeholder="State"
                className="account-input-text account-input-text-regular"
              />
            </div>

            {/* Pincode */}
            <div>
              <label className="account-form-label">
                6-Digit PIN Code <span className="account-required-star">*</span>
              </label>
              <input
                type="text"
                required
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                placeholder="Pincode"
                className="account-input-text account-input-text-regular"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="account-actions-right">
          <button
            type="submit"
            disabled={isSaving}
            className="account-btn-save"
          >
            <Save size={16} />
            {isSaving ? "Saving Changes..." : "Save User Details"}
          </button>
        </div>
      </form>
    </div>
  );
}
