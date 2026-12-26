"use client";

import { useState, FormEvent } from "react";
import { User, Mail, Lock, Eye, EyeOff, X, Check, AlertCircle, CheckCircle2 } from "lucide-react";
import styles from "./RegisterModal.module.css";

export default function RegisterModal() {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!userName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    if (!acceptTerms) {
      setErrorMessage("Please accept the Terms & Conditions.");
      return;
    }

    setIsLoading(true);

    // Simulate account registration
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage("Account created successfully! Welcome aboard.");
      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    }, 1200);
  };

  return (
    <div
      className="modal fade"
      id="registrationModal"
      tabIndex={-1}
      aria-labelledby="registrationModalLabel"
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
                <span>Join Us Today</span>
              </div>

              {/* Headings */}
              <h1 id="registrationModalLabel" className={styles.title}>
                Create Your Account
              </h1>
              <p className={styles.subtitle}>
                Join thousands of learners and access premium books & resources.
              </p>

              {/* Inline Alerts */}
              {errorMessage && (
                <div className={styles.alertError} role="alert">
                  <AlertCircle size={17} />
                  <span>{errorMessage}</span>
                </div>
              )}

              {successMessage && (
                <div className={styles.alertSuccess} role="alert">
                  <CheckCircle2 size={17} />
                  <span>{successMessage}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate autoComplete="off">
                {/* Full Name / Username */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="regUsername" className={styles.label}>
                    Full Name / Username <span className={styles.required}>*</span>
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      id="regUsername"
                      name="username_no_autofill"
                      type="text"
                      className={styles.inputField}
                      placeholder="Enter your name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      autoComplete="off"
                      required
                    />
                    <span className={styles.leftIcon}>
                      <User size={17} />
                    </span>
                  </div>
                </div>

                {/* Email Address */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="regEmail" className={styles.label}>
                    Email Address <span className={styles.required}>*</span>
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      id="regEmail"
                      name="email_no_autofill"
                      type="email"
                      className={styles.inputField}
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="off"
                      required
                    />
                    <span className={styles.leftIcon}>
                      <Mail size={17} />
                    </span>
                  </div>
                </div>

                {/* Password */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="regPassword" className={styles.label}>
                    Password <span className={styles.required}>*</span>
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      id="regPassword"
                      name="password_no_autofill"
                      type={showPassword ? "text" : "password"}
                      className={styles.inputField}
                      placeholder="Create a strong password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="new-password"
                      required
                    />
                    <span className={styles.leftIcon}>
                      <Lock size={17} />
                    </span>
                    <button
                      type="button"
                      className={styles.passwordToggle}
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className={styles.fieldGroup}>
                  <label htmlFor="regConfirmPassword" className={styles.label}>
                    Confirm Password <span className={styles.required}>*</span>
                  </label>
                  <div className={styles.inputWrapper}>
                    <input
                      id="regConfirmPassword"
                      name="confirm_password_no_autofill"
                      type={showConfirmPassword ? "text" : "password"}
                      className={styles.inputField}
                      placeholder="Re-enter password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      autoComplete="new-password"
                      required
                    />
                    <span className={styles.leftIcon}>
                      <Lock size={17} />
                    </span>
                    <button
                      type="button"
                      className={styles.passwordToggle}
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>

                {/* Terms Checkbox */}
                <div className={styles.termsRow}>
                  <input
                    type="checkbox"
                    id="acceptTerms"
                    className={styles.checkbox}
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                  />
                  <label htmlFor="acceptTerms" className={styles.termsLabel}>
                    I accept the <a href="/terms-and-conditions" className={styles.termsLink}>Terms & Conditions</a> and Privacy Policy
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className={styles.registerButton}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className={styles.spinner}></span>
                      <span>Creating Account...</span>
                    </>
                  ) : (
                    <span>Register</span>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className={styles.divider}>
                <span className={styles.dividerText}>Or continue with</span>
              </div>

              {/* Social Signup */}
              <a
                href="https://www.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.googleButton}
              >
                <svg className={styles.googleIcon} viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continue with Google</span>
              </a>

              {/* Footer Switch to Login */}
              <div className={styles.footerRow}>
                <span>Already have an account?</span>
                <button
                  type="button"
                  className={styles.loginLink}
                  data-bs-dismiss="modal"
                  data-bs-toggle="modal"
                  data-bs-target="#loginModal"
                >
                  Log In
                </button>
              </div>
            </div>

            {/* RIGHT: PROMOTIONAL SECTION */}
            <div className={styles.rightSection}>
              <div>
                <span className={styles.promoHeader}>EduBooks Hub</span>
                <h2 className={styles.headline}>Start Your Learning Journey</h2>
                <p className={styles.promoSubtext}>
                  Get instant access to thousands of e-books, MCQ test series, and study materials.
                </p>
              </div>

              {/* Illustration Image */}
              <div className={styles.promoImageWrapper}>
                <img
                  src="/img/learn-anytime-anywhere.jpg"
                  alt="Start Your Learning Journey"
                  className={styles.promoImage}
                />
              </div>

              {/* Feature Highlights */}
              <div className={styles.featuresList}>
                <div className={styles.featureItem}>
                  <span className={styles.featureCheck}>
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>Instant Access to E-Books</span>
                </div>
                <div className={styles.featureItem}>
                  <span className={styles.featureCheck}>
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>Practice Interactive MCQ Tests</span>
                </div>
                <div className={styles.featureItem}>
                  <span className={styles.featureCheck}>
                    <Check size={13} strokeWidth={3} />
                  </span>
                  <span>Personalized Study Notes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
