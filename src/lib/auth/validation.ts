import { z } from "zod";
import { MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import { MOCK_SERVICE_CATEGORIES } from "@/data/mock-services";
import { normalizeDigits } from "@/lib/format";
import { UserRole } from "./types";

const VALID_CATEGORY_SLUGS = new Set<string>(
  MOCK_SERVICE_CATEGORIES.map((c) => c.slug),
);
const VALID_SYLHET_AREAS = new Set<string>(
  MOCK_SERVICE_AREAS.map((a) => a.id),
);

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

/**
 * Validates and normalizes Bangladesh mobile numbers without silently mutating invalid entries.
 * Accepts local (01XXXXXXXXX), 8801XXXXXXXXX, or +8801XXXXXXXXX including Bengali digits ০-৯.
 * Valid BD operator prefixes: 013, 014, 015, 016, 017, 018, 019.
 */
export function normalizeBangladeshPhoneStrict(raw: string): string | null {
  const ascii = normalizeDigits(raw).trim();
  const stripped = ascii.replace(/[\s\-()]/g, "");

  let local11 = "";
  if (/^\+8801[3-9]\d{8}$/.test(stripped)) {
    local11 = stripped.slice(3);
  } else if (/^8801[3-9]\d{8}$/.test(stripped)) {
    local11 = stripped.slice(2);
  } else if (/^01[3-9]\d{8}$/.test(stripped)) {
    local11 = stripped;
  } else {
    return null;
  }

  return `+88${local11}`;
}

export function evaluatePasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  hasMinLength: boolean;
  hasLetter: boolean;
  hasNumber: boolean;
  hasSpecialOrUpper: boolean;
} {
  const hasMinLength = password.length >= 8;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialOrUpper = /[A-Z]/.test(password) || /[^a-zA-Z0-9]/.test(password);

  let score = 0;
  if (hasMinLength) score++;
  if (hasLetter) score++;
  if (hasNumber) score++;
  if (hasSpecialOrUpper && password.length >= 10) score++;

  return {
    score: score as 0 | 1 | 2 | 3 | 4,
    hasMinLength,
    hasLetter,
    hasNumber,
    hasSpecialOrUpper,
  };
}

export const strongPasswordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters long.")
  .max(128, "Password is too long.")
  .refine((v) => /[a-zA-Z]/.test(v) && /\d/.test(v), {
    message: "Password must include both letters and numbers.",
  });

export const bdPhoneSchema = z
  .string()
  .min(1, "Mobile number is required.")
  .transform((val) => normalizeBangladeshPhoneStrict(val))
  .refine((val): val is string => val !== null, {
    message: "Enter a valid Bangladeshi mobile number (e.g. 017XXXXXXXX or +88017XXXXXXXX).",
  });

export const customerRegisterSchema = z
  .object({
    fullName: z.string().trim().min(2, "Full name is required.").max(100),
    email: z.string().trim().email("Enter a valid email address.").max(180),
    phone: bdPhoneSchema,
    password: strongPasswordSchema,
    confirmPassword: z.string(),
    acceptTerms: z.literal(true, {
      errorMap: () => ({
        message: "You must accept the Terms of Service and Privacy Policy.",
      }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(180),
  password: z.string().min(1, "Password is required.").max(128),
  rememberMe: z.boolean().optional().default(false),
  intendedRole: z
    .enum([UserRole.CUSTOMER, UserRole.PROVIDER, UserRole.ADMIN])
    .optional(),
  totpCode: z.string().trim().max(12).optional(),
});

export const providerRegisterAccountSchema = z
  .object({
    fullName: z.string().trim().min(2, "Full name is required.").max(100),
    email: z.string().trim().email("Enter a valid email address.").max(180),
    phone: bdPhoneSchema,
    password: strongPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const providerApplicationDraftSchema = z.object({
  primaryProfession: z.string().trim().max(120).optional().default(""),
  yearsExperience: z.coerce.number().int().min(0).max(60).optional().default(0),
  bio: z.string().trim().max(1200).optional().default(""),
  providerType: z.enum(["INDIVIDUAL", "BUSINESS"]).optional().default("INDIVIDUAL"),
  businessName: z.string().trim().max(140).nullable().optional(),
  serviceCategories: z
    .array(z.string())
    .default([])
    .refine(
      (cats) => cats.every((c) => VALID_CATEGORY_SLUGS.has(c)),
      "One or more selected categories are invalid.",
    ),
  workingAreas: z
    .array(z.string())
    .default([])
    .refine(
      (areas) => areas.every((a) => VALID_SYLHET_AREAS.has(a)),
      "One or more selected Sylhet working areas are invalid.",
    ),
  profilePhotoUrl: z.string().max(450_000).nullable().optional(),
  certificationsSummary: z.string().trim().max(500).nullable().optional(),
});

export const providerApplicationSubmitSchema = providerApplicationDraftSchema
  .extend({
    primaryProfession: z.string().trim().min(2, "Primary profession is required.").max(120),
    yearsExperience: z.coerce.number().int().min(0).max(60),
    bio: z.string().trim().min(20, "Please share a short introduction (at least 20 characters).").max(1200),
    serviceCategories: z
      .array(z.string())
      .min(1, "Select at least one service category.")
      .refine(
        (cats) => cats.every((c) => VALID_CATEGORY_SLUGS.has(c)),
        "Invalid service category selected.",
      ),
    workingAreas: z
      .array(z.string())
      .min(1, "Select at least one Sylhet working area.")
      .refine(
        (areas) => areas.every((a) => VALID_SYLHET_AREAS.has(a)),
        "Invalid Sylhet working area selected.",
      ),
    acceptTerms: z.literal(true, {
      errorMap: () => ({
        message: "Please confirm your application details and terms.",
      }),
    }),
  });

export const providerReviewSchema = z.object({
  action: z.enum(["APPROVE", "REJECT", "SUSPEND"]),
  rejectionReason: z.string().trim().max(500).optional(),
  adminNotes: z.string().trim().max(1000).optional(),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(180),
});

export const resetPasswordSchema = z
  .object({
    token: z.string().trim().min(16, "Reset token is missing or invalid."),
    password: strongPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const acceptAdminInviteSchema = z
  .object({
    token: z.string().trim().min(16, "Invitation token is required."),
    fullName: z.string().trim().min(2, "Full name is required.").max(100),
    password: strongPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const createAdminInviteSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(180),
  expiresHours: z.coerce.number().int().min(1).max(168).optional().default(48),
});

export const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2, "Display name must be at least 2 characters.").max(100),
  phone: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((val) => {
      if (!val) return null;
      return normalizeBangladeshPhoneStrict(val);
    })
    .refine((val) => val !== undefined, "Invalid mobile number."),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required."),
    newPassword: strongPasswordSchema,
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    path: ["confirmNewPassword"],
    message: "New passwords do not match.",
  });

/**
 * Validates internal return paths so login redirects cannot be abused for open redirects
 * or cross-role routing.
 */
export function sanitizeReturnPath(
  rawNext: string | null | undefined,
  role: UserRole,
): string | null {
  if (!rawNext) return null;
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) return null;
  if (/[\r\n\\]/.test(trimmed)) return null;

  // Disallow auth loop destinations
  if (
    trimmed.startsWith("/login") ||
    trimmed.startsWith("/register") ||
    trimmed.startsWith("/forgot-password") ||
    trimmed.startsWith("/reset-password")
  ) {
    return null;
  }

  // Enforce role-appropriate internal destinations
  if (trimmed.startsWith("/admin") && role !== UserRole.ADMIN) return null;
  if (
    (trimmed.startsWith("/provider") || trimmed.startsWith("/technician")) &&
    role !== UserRole.PROVIDER &&
    role !== UserRole.ADMIN
  ) {
    return null;
  }
  if (
    (trimmed.startsWith("/customer") || trimmed.startsWith("/dashboard")) &&
    role !== UserRole.CUSTOMER &&
    role !== UserRole.ADMIN
  ) {
    return null;
  }

  return trimmed;
}
