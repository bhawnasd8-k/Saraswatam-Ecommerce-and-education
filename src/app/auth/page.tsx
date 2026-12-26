"use client";

import LoginModal from "@/app/components/auth/LoginModal";
import RegisterModal from "@/app/components/auth/RegisterModal";
import ForgotPasswordModal from "@/app/components/auth/ForgotPasswordModal";

export default function AuthModals() {
  return (
    <>
      <LoginModal />
      <RegisterModal />
      <ForgotPasswordModal />
    </>
  );
}