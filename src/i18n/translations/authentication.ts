import type { TranslationPair } from "../types";

export const AUTH_TRANSLATIONS = {
  welcomeBack: { en: "Welcome Back", bn: "আবার স্বাগতম" },
  loginToAccount: {
    en: "Login to Your Account",
    bn: "আপনার অ্যাকাউন্টে লগইন করুন",
  },
  createYourAccount: {
    en: "Create Your Account",
    bn: "আপনার অ্যাকাউন্ট খুলুন",
  },
  fullName: { en: "Full Name", bn: "পুরো নাম" },
  emailAddress: { en: "Email Address", bn: "ইমেইল ঠিকানা" },
  phoneNumber: { en: "Phone Number", bn: "ফোন নম্বর" },
  password: { en: "Password", bn: "পাসওয়ার্ড" },
  confirmPassword: { en: "Confirm Password", bn: "পাসওয়ার্ড নিশ্চিত করুন" },
  rememberMe: { en: "Remember Me", bn: "আমাকে মনে রাখুন" },
  forgotPassword: {
    en: "Forgot Password?",
    bn: "পাসওয়ার্ড ভুলে গেছেন?",
  },
  customer: { en: "Customer", bn: "গ্রাহক" },
  serviceProvider: { en: "Service Provider", bn: "সেবাদাতা" },
  administrator: { en: "Administrator", bn: "প্রশাসক" },
  continue: { en: "Continue", bn: "এগিয়ে যান" },
  sendOtp: { en: "Send OTP", bn: "ওটিপি পাঠান" },
  verifyOtp: { en: "Verify OTP", bn: "ওটিপি যাচাই করুন" },
  browseAsGuest: {
    en: "Continue browsing as guest",
    bn: "অতিথি হিসেবে সেবা দেখুন",
  },
} as const satisfies Record<string, TranslationPair>;
