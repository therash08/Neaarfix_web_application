import type { TranslationPair } from "../types";

export const AUTH_TRANSLATIONS = {
  // Core Headings & Actions
  welcomeToNearfix: { en: "Welcome to NearFix", bn: "নিয়ারফিক্সে স্বাগতম" },
  chooseHowToContinue: {
    en: "Choose how you want to continue.",
    bn: "আপনি কীভাবে এগিয়ে যেতে চান তা নির্বাচন করুন।",
  },
  chooseAccountType: {
    en: "Choose Account Type",
    bn: "অ্যাকাউন্টের ধরন নির্বাচন করুন",
  },
  welcomeBack: { en: "Welcome Back", bn: "আবার স্বাগতম" },
  welcomeBackProvider: {
    en: "Welcome Back, Professional",
    bn: "আবার স্বাগতম",
  },
  adminPortalTitle: {
    en: "NearFix Administration",
    bn: "নিয়ারফিক্স অ্যাডমিনিস্ট্রেশন",
  },
  adminPortalSubtitle: {
    en: "Authorized access only.",
    bn: "শুধুমাত্র অনুমোদিত ব্যক্তিদের জন্য।",
  },
  customerLoginSubtitle: {
    en: "Login to manage your home services.",
    bn: "আপনার সেবা পরিচালনা করতে লগইন করুন।",
  },
  providerLoginSubtitle: {
    en: "Manage your services, applications and jobs.",
    bn: "আপনার সেবা, আবেদন ও কাজ পরিচালনা করুন।",
  },
  loginToAccount: {
    en: "Login to Your Account",
    bn: "আপনার অ্যাকাউন্টে লগইন করুন",
  },
  createYourAccount: {
    en: "Create Your Account",
    bn: "আপনার অ্যাকাউন্ট খুলুন",
  },
  becomeProfessional: {
    en: "Become a NearFix Professional",
    bn: "নিয়ারফিক্সের সেবাদাতা হোন",
  },
  login: { en: "Login", bn: "লগইন" },
  createAccount: { en: "Create Account", bn: "অ্যাকাউন্ট খুলুন" },
  logout: { en: "Logout", bn: "লগআউট" },

  // Roles & Descriptions
  customer: { en: "Customer", bn: "গ্রাহক" },
  customerRoleDesc: {
    en: "Find trusted home services and manage bookings.",
    bn: "প্রয়োজনীয় সেবা খুঁজুন এবং বুকিং পরিচালনা করুন।",
  },
  serviceProvider: { en: "Service Provider", bn: "সেবাদাতা" },
  providerRoleDesc: {
    en: "Offer your professional skills and manage jobs.",
    bn: "আপনার পেশাগত দক্ষতা দিয়ে সেবা প্রদান করুন।",
  },
  administrator: { en: "Administrator", bn: "প্রশাসক" },
  adminRoleDesc: {
    en: "Authorized platform management.",
    bn: "অনুমোদিত প্ল্যাটফর্ম ব্যবস্থাপনা।",
  },
  invitationRequired: { en: "Invitation Required", bn: "আমন্ত্রণ প্রয়োজন" },
  adminInviteOnlyNote: {
    en: "Administrator accounts cannot be publicly registered. Use a valid single-use invitation link.",
    bn: "প্রশাসক অ্যাকাউন্ট উন্মুক্তভাবে খোলা যায় না। অনুমোদিত একক-ব্যবহারের আমন্ত্রণ লিংক প্রয়োজন।",
  },

  // Form Fields & Controls
  fullName: { en: "Full Name", bn: "পুরো নাম" },
  emailAddress: { en: "Email Address", bn: "ইমেইল ঠিকানা" },
  phoneNumber: { en: "Mobile Number", bn: "মোবাইল নম্বর" },
  password: { en: "Password", bn: "পাসওয়ার্ড" },
  confirmPassword: { en: "Confirm Password", bn: "পাসওয়ার্ড নিশ্চিত করুন" },
  currentPassword: { en: "Current Password", bn: "বর্তমান পাসওয়ার্ড" },
  newPassword: { en: "New Password", bn: "নতুন পাসওয়ার্ড" },
  rememberMe: { en: "Remember Me", bn: "লগইন ধরে রাখুন" },
  forgotPassword: {
    en: "Forgot Password?",
    bn: "পাসওয়ার্ড ভুলে গেছেন?",
  },
  resetPassword: { en: "Reset Password", bn: "পাসওয়ার্ড পরিবর্তন করুন" },
  continue: { en: "Continue", bn: "এগিয়ে যান" },
  continueWithGoogle: {
    en: "Continue with Google",
    bn: "Google দিয়ে চালিয়ে যান",
  },
  sendOtp: { en: "Send OTP", bn: "ওটিপি পাঠান" },
  verifyOtp: { en: "Verify OTP", bn: "ওটিপি যাচাই করুন" },
  browseAsGuest: {
    en: "Continue browsing as guest",
    bn: "অতিথি হিসেবে সেবা দেখুন",
  },
  backToHome: { en: "Back to Home", bn: "হোমপেজে ফিরে যান" },
  switchRole: { en: "Switch Account Type", bn: "অ্যাকাউন্টের ধরন পরিবর্তন করুন" },
  acceptTermsLabel: {
    en: "I agree to NearFix Terms of Service and Privacy Policy.",
    bn: "আমি নিয়ারফিক্সের সেবার শর্তাবলি ও গোপনীয়তা নীতিতে সম্মত।",
  },

  // Password Strength
  strengthWeak: { en: "Weak", bn: "দুর্বল" },
  strengthFair: { en: "Fair", bn: "মাঝারি" },
  strengthGood: { en: "Good", bn: "ভালো" },
  strengthStrong: { en: "Strong", bn: "শক্তিশালী" },
  passwordHint: {
    en: "Use at least 8 characters with letters and numbers.",
    bn: "কমপক্ষে ৮ অক্ষরের মধ্যে অক্ষর ও সংখ্যা ব্যবহার করুন।",
  },

  // Verification & Recovery
  verifyYourEmail: { en: "Verify Your Email", bn: "আপনার ইমেইল যাচাই করুন" },
  resendVerification: {
    en: "Resend verification email",
    bn: "যাচাইকরণ ইমেইল পুনরায় পাঠান",
  },
  recoverySafeConfirmation: {
    en: "If an account exists for this address, we will send password reset instructions.",
    bn: "এই ইমেইলে অ্যাকাউন্ট থাকলে পাসওয়ার্ড পরিবর্তনের নির্দেশনা পাঠানো হবে।",
  },
  mfaCodeLabel: {
    en: "Authenticator 6-Digit Code",
    bn: "অথেনটিকেটর ৬ সংখ্যার কোড",
  },
  mfaPromptHint: {
    en: "Enter the 6-digit code from your authenticator app or a recovery code.",
    bn: "আপনার অথেনটিকেটর অ্যাপের ৬ সংখ্যার কোড অথবা রিকভারি কোড দিন।",
  },

  // Provider Multi-Step & Statuses
  providerStep1: { en: "Personal Info", bn: "ব্যক্তিগত তথ্য" },
  providerStep2: { en: "Professional Info", bn: "পেশাগত তথ্য" },
  providerStep3: { en: "Service Categories", bn: "সেবার বিভাগ" },
  providerStep4: { en: "Working Areas", bn: "কাজের এলাকা" },
  providerStep5: { en: "Profile Details", bn: "প্রোফাইল তথ্য" },
  providerStep6: { en: "Review & Submit", bn: "যাচাই ও জমা দিন" },
  applicationSubmitted: { en: "Application Submitted", bn: "আবেদন জমা হয়েছে" },
  underReview: { en: "Under Review", bn: "পর্যালোচনাধীন" },
  applicationUnderReviewTitle: {
    en: "Application Under Review",
    bn: "আপনার আবেদন পর্যালোচনাধীন",
  },
  applicationUnderReviewDesc: {
    en: "Your application has been submitted successfully. You will be able to receive jobs after approval.",
    bn: "আপনার আবেদন সফলভাবে জমা হয়েছে। অনুমোদনের পর আপনি কাজ গ্রহণ করতে পারবেন।",
  },
  approved: { en: "Approved", bn: "অনুমোদিত" },
  rejected: { en: "Rejected", bn: "প্রত্যাখ্যাত" },
  suspended: { en: "Suspended", bn: "সাময়িকভাবে স্থগিত" },
  draft: { en: "Draft", bn: "খসড়া" },
  editAndResubmit: {
    en: "Edit & Resubmit Application",
    bn: "আবেদন সংশোধন করে পুনরায় জমা দিন",
  },

  // Access Control & Account Menu
  accessDenied: { en: "Access Denied", bn: "প্রবেশের অনুমতি নেই" },
  accessDeniedDesc: {
    en: "You do not have permission to view this page with your current account role.",
    bn: "আপনার বর্তমান অ্যাকাউন্টের অনুমতি দিয়ে এই পেজটি দেখার অধিকার নেই।",
  },
  accountSuspendedDesc: {
    en: "Your account is currently restricted. Please contact NearFix support for assistance.",
    bn: "আপনার অ্যাকাউন্ট বর্তমানে সাময়িকভাবে স্থগিত আছে। সহায়তার জন্য সাপোর্টে যোগাযোগ করুন।",
  },
  myDashboard: { en: "Dashboard", bn: "ড্যাশবোর্ড" },
  myBookings: { en: "My Bookings", bn: "আমার বুকিং" },
  myProfile: { en: "My Profile", bn: "আমার প্রোফাইল" },
  accountSettings: { en: "Account Settings", bn: "অ্যাকাউন্ট সেটিংস" },
  applicationStatus: { en: "Application Status", bn: "আবেদনের অবস্থা" },
  providerApplications: {
    en: "Provider Applications",
    bn: "সেবাদাতার আবেদনসমূহ",
  },
  securitySettings: { en: "Security Settings", bn: "নিরাপত্তা সেটিংস" },
} as const satisfies Record<string, TranslationPair>;
