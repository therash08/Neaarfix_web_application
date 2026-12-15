export enum UserRole {
  CUSTOMER = "CUSTOMER",
  PROVIDER = "PROVIDER",
  ADMIN = "ADMIN",
}

export enum AccountStatus {
  ACTIVE = "ACTIVE",
  DISABLED = "DISABLED",
  SUSPENDED = "SUSPENDED",
}

export enum ProviderApplicationStatus {
  DRAFT = "DRAFT",
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  SUSPENDED = "SUSPENDED",
}

export interface ProviderApplicationSummary {
  id: string;
  referenceCode: string;
  status: ProviderApplicationStatus;
  primaryProfession: string;
  yearsExperience: number;
  bio: string;
  providerType: "INDIVIDUAL" | "BUSINESS";
  businessName: string | null;
  serviceCategories: string[];
  workingAreas: string[];
  profilePhotoUrl: string | null;
  certificationsSummary: string | null;
  rejectionReason: string | null;
  submittedAt: string | null;
  reviewedAt: string | null;
}

export interface SessionUser {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  role: UserRole;
  accountStatus: AccountStatus;
  emailVerified: boolean;
  emailVerifiedAt: string | null;
  avatarUrl: string | null;
  mfaEnabled: boolean;
  mfaVerifiedInSession: boolean;
  createdAt: string;
  providerApplication: ProviderApplicationSummary | null;
}

export interface AuthCapabilities {
  demoMode: boolean;
  databaseConfigured: boolean;
  googleOAuthConfigured: boolean;
  emailDeliveryConfigured: boolean;
  smsOtpConfigured: boolean;
  blobStorageConfigured: boolean;
}
