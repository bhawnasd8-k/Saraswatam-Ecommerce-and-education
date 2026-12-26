"use client";

import { useState, FormEvent } from "react";
import { Mail, ArrowLeft, X, Check, AlertCircle, CheckCircle2 } from "lucide-react";
import styles from "./ForgotPasswordModal.module.css";

export default function ForgotPasswordModal() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!email.trim()) {
      setErrorMessage("Please enter your registered email address.");
      return;
    }

    setIsLoading(true);

    // Simulate sending password reset email
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage("Password reset link sent! Please check your email inbox.");
      setTimeout(() => {
        setSuccessMessage("");
      }, 4000);
    }, 1200);
  };

  return (
    <div
      className="modal fade"
      id="forgotPasswordModal"
      tabIndex={-1}
      aria-labelledby="forgotPasswordModalLabel"
      aria-hidden="true"
    >
      <div className={`modal-dialog modal-dialog-centered ${styles.modalDialog}`}>
        <div className={`modal-content ${styles.modalContent}`}>
          {/* Circular Close Button */}
          <button
            type="button"
            className={styles.closeButton}
            data-bs-dismiss="modal"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

          <div className={styles.container}>
            {/* LEFT: FORM SECTION */}
            <div className={styles.leftSection}>
              {/* Badge */}
              <div className={styles.welcomePill}>
                <span>Password Recovery</span>
              </div>

              {/* Headings */}
              <h1 id="forgotPasswordModalLabel" className={styles.title}>
                Forgot Your Password?
              </h1>
              <p className={styles.subtitle}>
                Enter your registered email address and we&apos;ll send you instructions to reset your password.
              </p>

              {/* Inline Alerts */}
              {errorMessage && (
                <div className={styles.alertError} role="alert">
                  <AlertCircle size={18} />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div className={styles.alertSuccess} role="alert">
                  <CheckCircle2 size={18} />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate autoComplete="off">
                {/* Email Address */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="forgotEmail" className={styles.label}>
                    Email Address <span className={styles.required}>*</span>
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      id="forgotEmail"
                      name="forgot_email_no_autofill"
                      type="email"
                      className={styles.inputField}
                      placeholder="Enter your registered email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="off"
                      required
                    />
                    <span className={styles.leftIcon}>
                      <Mail size={18} />
                    </span>
                  </div>
                </div>

                {/* Send Reset Link Button */}
                <button
                  type="submit"
                  className={styles.resetButton}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className={styles.spinner}></span>
                      <span>Sending Link...</span>
                    </>
                  ) : (
                    <span>Send Reset Link</span>
                  )}
                </button>

                {/* Back to Login */}
                <button
                  type="button"
                  className={styles.backButton}
                  data-bs-dismiss="modal"
                  data-bs-toggle="modal"
                  data-bs-target="#loginModal"
                >
                  <ArrowLeft size={16} />
                  <span>Back to Login</span>
                </button>
              </form>
            </div>

            {/* RIGHT: PROMOTIONAL SECTION */}
            <div className={styles.rightSection}>
              <div>
                <span className={styles.promoHeader}>EduBooks Security</span>
                <h2 className={styles.headline}>Secure & Hassle-Free</h2>
                <p className={styles.promoSubtext}>
                  We keep your account safe and help you resume learning in seconds.
                </p>
              </div>

              {/* Illustration Image */}
              <div className={styles.promoImageWrapper}>
                <img
                  src="/img/learn-anytime-anywhere.jpg"
                  alt="Secure Account Recovery"
                  className={styles.promoImage}
                />
              </div>

              {/* Feature Highlights */}
              <div className={styles.featuresList}>
                <div className={styles.featureItem}>
                  <span className={styles.featureCheck}>
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>Instant Email Verification</span>
                </div>
                <div className={styles.featureItem}>
                  <span className={styles.featureCheck}>
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>Encrypted Account Recovery</span>
                </div>
                <div className={styles.featureItem}>
                  <span className={styles.featureCheck}>
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>24/7 Learning Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
