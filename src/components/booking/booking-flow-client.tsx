"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, WarningCircle } from "@phosphor-icons/react";
import { Button, ErrorState, useToast } from "@/components/ui";
import { usePublicShell } from "@/components/layout/public-shell-context";
import { MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import {
  calculateEstimatedRange,
  generateUpcomingDates,
  getSimulatedSlotsForDate,
  PAYMENT_PREFERENCES,
  SERVICE_PACKAGES,
} from "@/data/mock-booking";
import {
  getCategoryBySlug,
  getServiceBySlug,
  MOCK_SAMPLE_SERVICES,
} from "@/data/mock-services";
import type {
  BookingDraft,
  ConfirmedDemoBooking,
} from "@/types/booking";
import type { ServiceCategorySlug } from "@/types/domain";
import { BookingProgress } from "./booking-progress";
import { BookingSummaryCard } from "./booking-summary-card";
import {
  StepContactAddress,
  type StepContactErrors,
} from "./step-contact-address";
import { StepPaymentPreference } from "./step-payment-preference";
import { StepProblemPhotos } from "./step-problem-photos";
import { StepSchedule } from "./step-schedule";
import { StepServicePackage } from "./step-service-package";
import { StepSummary } from "./step-summary";

export const BOOKING_DRAFT_STORAGE_KEY = "nearfix-booking-draft";
export const CONFIRMED_BOOKING_STORAGE_KEY = "nearfix-demo-booking";

interface ValidationIssue {
  fieldId: string;
  message: string;
}

export function BookingFlowClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectedAreaId, setSelectedAreaId } = usePublicShell();
  const { toast } = useToast();

  const upcomingDates = React.useMemo(() => generateUpcomingDates(10), []);
  const defaultDateIso = upcomingDates[0]?.isoDate ?? "2026-12-15";

  const [currentStep, setCurrentStep] = React.useState(1);
  const [maxReachedStep, setMaxReachedStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [simulateError, setSimulateError] = React.useState(false);

  const [problemError, setProblemError] = React.useState<string | undefined>();
  const [contactErrors, setContactErrors] = React.useState<StepContactErrors>({});
  const [scheduleError, setScheduleError] = React.useState<string | undefined>();
  const [termsError, setTermsError] = React.useState<string | undefined>();
  const [errorSummary, setErrorSummary] = React.useState<ValidationIssue[]>([]);

  const errorSummaryRef = React.useRef<HTMLDivElement | null>(null);
  const formTopRef = React.useRef<HTMLDivElement | null>(null);

  const [draft, setDraft] = React.useState<BookingDraft>(() => {
    const paramServiceSlug = searchParams.get("service");
    const paramCategory = searchParams.get("category");
    const paramArea = searchParams.get("area");

    const matchedBySlug = paramServiceSlug
      ? getServiceBySlug(paramServiceSlug)
      : undefined;
    const validCategory: ServiceCategorySlug | "all" = matchedBySlug
      ? matchedBySlug.category
      : paramCategory && getCategoryBySlug(paramCategory)
        ? (paramCategory as ServiceCategorySlug)
        : "all";

    const initialService =
      matchedBySlug ??
      (validCategory !== "all"
        ? MOCK_SAMPLE_SERVICES.find((s) => s.category === validCategory)
        : undefined) ??
      MOCK_SAMPLE_SERVICES[0];

    const initialArea =
      paramArea && MOCK_SERVICE_AREAS.some((a) => a.id === paramArea)
        ? paramArea
        : selectedAreaId;

    return {
      categoryFilter: validCategory,
      serviceId: initialService.id,
      packageId: "standard",
      quantity: 1,
      problemDescription: "",
      photos: [],
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      areaId: initialArea,
      streetAddress: "",
      flatFloor: "",
      landmarkNote: "",
      selectedDateIso: defaultDateIso,
      selectedSlotId: "",
      paymentPreference: "cash-after",
      acceptedEstimateTerms: false,
    };
  });

  // Restore saved draft from sessionStorage (unless URL explicitly targeted a specific service)
  React.useEffect(() => {
    if (searchParams.get("service") || searchParams.get("category")) return;
    try {
      const raw = window.sessionStorage.getItem(BOOKING_DRAFT_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<BookingDraft>;
      setDraft((prev) => ({
        ...prev,
        ...parsed,
        photos: prev.photos, // Blob URLs cannot survive page reload
      }));
    } catch {
      // Ignore invalid stored draft
    }
  }, [searchParams]);

  // Persist non-blob draft fields across reloads
  React.useEffect(() => {
    try {
      const { photos: _ignoredPhotos, ...serializable } = draft;
      void _ignoredPhotos;
      window.sessionStorage.setItem(
        BOOKING_DRAFT_STORAGE_KEY,
        JSON.stringify(serializable),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [draft]);

  // Clean up created object URLs on unmount
  const photosRef = React.useRef(draft.photos);
  photosRef.current = draft.photos;
  React.useEffect(() => {
    return () => {
      for (const photo of photosRef.current) {
        if (photo.isObjectUrl) {
          URL.revokeObjectURL(photo.previewUrl);
        }
      }
    };
  }, []);

  const selectedService = React.useMemo(
    () =>
      MOCK_SAMPLE_SERVICES.find((s) => s.id === draft.serviceId) ??
      MOCK_SAMPLE_SERVICES[0],
    [draft.serviceId],
  );

  const slotsForSelectedDate = React.useMemo(
    () => getSimulatedSlotsForDate(draft.selectedDateIso),
    [draft.selectedDateIso],
  );

  const selectedDateObj = upcomingDates.find(
    (d) => d.isoDate === draft.selectedDateIso,
  );
  const selectedSlotObj = slotsForSelectedDate.find(
    (s) => s.id === draft.selectedSlotId,
  );

  const updateDraft = React.useCallback(
    (patch: Partial<BookingDraft>) => {
      setDraft((prev) => ({ ...prev, ...patch }));
      if (
        patch.areaId &&
        MOCK_SERVICE_AREAS.some(
          (a) => a.id === patch.areaId && a.status === "active",
        )
      ) {
        setSelectedAreaId(patch.areaId);
      }
      // Clear step errors as user corrects fields
      if (patch.problemDescription !== undefined) setProblemError(undefined);
      if (patch.selectedSlotId !== undefined) setScheduleError(undefined);
      if (patch.acceptedEstimateTerms !== undefined) setTermsError(undefined);
      if (
        patch.customerName !== undefined ||
        patch.customerPhone !== undefined ||
        patch.customerEmail !== undefined ||
        patch.areaId !== undefined ||
        patch.streetAddress !== undefined ||
        patch.flatFloor !== undefined
      ) {
        setContactErrors({});
      }
      setErrorSummary([]);
      setSubmitError(null);
    },
    [setSelectedAreaId],
  );

  const scrollToStepTop = () => {
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validateCurrentStep = (): boolean => {
    const issues: ValidationIssue[] = [];

    if (currentStep === 2) {
      if (draft.problemDescription.trim().length < 8) {
        const msg =
          "Please describe the issue briefly (at least 8 characters) so the technician comes prepared.";
        setProblemError(msg);
        issues.push({ fieldId: "booking-problem-desc", message: msg });
      }
    }

    if (currentStep === 3) {
      const nextErrors: StepContactErrors = {};
      if (draft.customerName.trim().length < 2) {
        nextErrors.customerName = "Enter your full name.";
        issues.push({
          fieldId: "booking-customer-name",
          message: nextErrors.customerName,
        });
      }
      const digitsOnly = draft.customerPhone.replace(/\D/g, "");
      if (digitsOnly.length < 10 || digitsOnly.length > 14) {
        nextErrors.customerPhone =
          "Enter a valid Bangladesh mobile number (e.g., 01711-000000).";
        issues.push({
          fieldId: "booking-customer-phone",
          message: nextErrors.customerPhone,
        });
      }
      if (
        draft.customerEmail.trim().length > 0 &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.customerEmail.trim())
      ) {
        nextErrors.customerEmail = "Enter a valid email address or leave blank.";
        issues.push({
          fieldId: "booking-customer-email",
          message: nextErrors.customerEmail,
        });
      }
      const chosenArea = MOCK_SERVICE_AREAS.find((a) => a.id === draft.areaId);
      if (!chosenArea) {
        nextErrors.areaId =
          "Choose a sample Sylhet neighborhood to continue the demo booking.";
        issues.push({ fieldId: "booking-area", message: nextErrors.areaId });
      }
      if (draft.streetAddress.trim().length < 4) {
        nextErrors.streetAddress = "Enter your house and road number.";
        issues.push({
          fieldId: "booking-street",
          message: nextErrors.streetAddress,
        });
      }
      if (draft.flatFloor.trim().length < 1) {
        nextErrors.flatFloor = "Enter your flat or floor number.";
        issues.push({
          fieldId: "booking-flat",
          message: nextErrors.flatFloor,
        });
      }
      setContactErrors(nextErrors);
    }

    if (currentStep === 4) {
      if (!draft.selectedDateIso || !selectedSlotObj || selectedSlotObj.status === "booked") {
        const msg = "Select an available two-hour arrival window to continue.";
        setScheduleError(msg);
        issues.push({ fieldId: "booking-schedule-section", message: msg });
      }
    }

    if (currentStep === 6) {
      if (!draft.acceptedEstimateTerms) {
        const msg =
          "Confirm that you understand the sample BDT estimate and pre-dispatch cancellation policy.";
        setTermsError(msg);
        issues.push({ fieldId: "booking-accept-terms", message: msg });
      }
    }

    setErrorSummary(issues);
    if (issues.length > 0) {
      window.setTimeout(() => {
        errorSummaryRef.current?.focus();
      }, 20);
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    const nextStep = Math.min(6, currentStep + 1);
    setCurrentStep(nextStep);
    setMaxReachedStep((prev) => Math.max(prev, nextStep));
    scrollToStepTop();
  };

  const handleBack = () => {
    setErrorSummary([]);
    setSubmitError(null);
    setCurrentStep((prev) => Math.max(1, prev - 1));
    scrollToStepTop();
  };

  const handleJumpToStep = (stepNumber: number) => {
    setErrorSummary([]);
    setSubmitError(null);
    setCurrentStep(stepNumber);
    scrollToStepTop();
  };

  const handleFinalSubmit = () => {
    if (!validateCurrentStep()) return;
    setIsSubmitting(true);
    setSubmitError(null);

    window.setTimeout(() => {
      if (simulateError) {
        setIsSubmitting(false);
        setSubmitError(
          "Simulated dispatch timeout: your form values are preserved. Uncheck the QA error toggle or retry to complete the demo booking.",
        );
        return;
      }

      const pkg =
        SERVICE_PACKAGES.find((p) => p.id === draft.packageId) ??
        SERVICE_PACKAGES[0];
      const area =
        MOCK_SERVICE_AREAS.find((a) => a.id === draft.areaId) ??
        MOCK_SERVICE_AREAS[0];
      const payment =
        PAYMENT_PREFERENCES.find((p) => p.id === draft.paymentPreference) ??
        PAYMENT_PREFERENCES[0];
      const estimate = calculateEstimatedRange(
        selectedService,
        pkg,
        draft.quantity,
      );

      const demoRef = `NF-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
      const confirmationPayload: ConfirmedDemoBooking = {
        reference: demoRef,
        createdAtDisplay: new Date().toLocaleString("en-US", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }),
        serviceId: selectedService.id,
        serviceTitle: selectedService.title,
        serviceTitleBn: selectedService.titleBn,
        packageName: pkg.name,
        quantity: draft.packageId === "inspection" ? 1 : draft.quantity,
        problemDescription: draft.problemDescription.trim(),
        photoCount: draft.photos.length,
        customerName: draft.customerName.trim(),
        customerPhone: draft.customerPhone.trim(),
        customerEmail: draft.customerEmail.trim() || undefined,
        areaName: area.name,
        fullAddress: `${draft.flatFloor.trim()}, ${draft.streetAddress.trim()}, ${area.name}, Sylhet`,
        landmarkNote: draft.landmarkNote.trim() || undefined,
        dateLabel: selectedDateObj?.fullLabel ?? draft.selectedDateIso,
        timeWindowLabel: selectedSlotObj?.windowRange ?? "Confirmed window",
        estimatedMinBDT: estimate.minBDT,
        estimatedMaxBDT: estimate.maxBDT,
        paymentPreferenceLabel: payment.title,
      };

      try {
        window.sessionStorage.setItem(
          CONFIRMED_BOOKING_STORAGE_KEY,
          JSON.stringify(confirmationPayload),
        );
        window.sessionStorage.removeItem(BOOKING_DRAFT_STORAGE_KEY);
      } catch {
        // Ignore storage write errors
      }

      toast({
        title: `Demo booking ${demoRef} submitted`,
        description: "Redirecting to your booking confirmation summary.",
        variant: "success",
      });

      router.push(`/book/confirmation?ref=${encodeURIComponent(demoRef)}`);
    }, 650);
  };

  return (
    <div ref={formTopRef} className="space-y-8">
      {/* 7-Step Progress Indicator */}
      <BookingProgress
        currentStep={currentStep}
        maxReachedStep={maxReachedStep}
        onSelectStep={handleJumpToStep}
      />

      {/* Mobile Collapsible Order Summary */}
      <BookingSummaryCard
        compactMobile
        draft={draft}
        service={selectedService}
        selectedDate={selectedDateObj}
        selectedSlot={selectedSlotObj}
      />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Main Step Panel (8 cols) */}
        <div className="space-y-6 lg:col-span-8">
          {/* Accessible Linked Error Summary */}
          {errorSummary.length > 0 ? (
            <div
              ref={errorSummaryRef}
              tabIndex={-1}
              role="alert"
              className="rounded-[var(--radius-lg)] border border-danger-border bg-danger-bg p-4 text-sm text-danger-fg focus:outline-none"
            >
              <div className="flex items-start gap-2.5">
                <WarningCircle
                  size={18}
                  weight="fill"
                  className="mt-0.5 shrink-0"
                  aria-hidden={true}
                />
                <div>
                  <p className="font-semibold">
                    Please review {errorSummary.length}{" "}
                    {errorSummary.length === 1 ? "item" : "items"} before
                    continuing:
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs">
                    {errorSummary.map((issue) => (
                      <li key={`${issue.fieldId}-${issue.message}`}>
                        <a
                          href={`#${issue.fieldId}`}
                          className="underline hover:opacity-80"
                        >
                          {issue.message}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : null}

          {/* Simulated Submission Error State */}
          {submitError ? (
            <ErrorState
              title="Booking request preview could not be completed"
              description={submitError}
              code="ERR-DEMO-DISPATCH-TIMEOUT"
              action={
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSimulateError(false);
                    setSubmitError(null);
                  }}
                >
                  Clear error &amp; retry
                </Button>
              }
            />
          ) : null}

          {/* Active Step Surface */}
          <div
            id="booking-schedule-section"
            className="rounded-[var(--radius-lg)] border-t-2 border-brand bg-surface p-5 sm:p-7 lg:p-8"
          >
            <div key={currentStep} className="nearfix-step-enter">
              {currentStep === 1 ? (
                <StepServicePackage
                  draft={draft}
                  selectedService={selectedService}
                  onChange={updateDraft}
                />
              ) : null}

              {currentStep === 2 ? (
                <StepProblemPhotos
                  draft={draft}
                  selectedService={selectedService}
                  error={problemError}
                  onChange={updateDraft}
                />
              ) : null}

              {currentStep === 3 ? (
                <StepContactAddress
                  draft={draft}
                  errors={contactErrors}
                  onChange={updateDraft}
                />
              ) : null}

              {currentStep === 4 ? (
                <StepSchedule
                  draft={draft}
                  dates={upcomingDates}
                  slots={slotsForSelectedDate}
                  error={scheduleError}
                  onChange={updateDraft}
                />
              ) : null}

              {currentStep === 5 ? (
                <StepSummary
                  draft={draft}
                  service={selectedService}
                  selectedDate={selectedDateObj}
                  selectedSlot={selectedSlotObj}
                  onJumpToStep={handleJumpToStep}
                />
              ) : null}

              {currentStep === 6 ? (
                <StepPaymentPreference
                  draft={draft}
                  termsError={termsError}
                  simulateError={simulateError}
                  onSimulateErrorChange={setSimulateError}
                  onChange={updateDraft}
                />
              ) : null}
            </div>

            {/* Step Navigation Footer */}
            <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
              {currentStep > 1 ? (
                <Button
                  variant="outline"
                  size="lg"
                  disabled={isSubmitting}
                  leftIcon={<ArrowLeft size={16} aria-hidden={true} />}
                  onClick={handleBack}
                >
                  Previous step
                </Button>
              ) : (
                <span className="text-xs text-fg-muted">
                  Step 1 of 7 · Form entries stay saved as you move between
                  steps.
                </span>
              )}

              {currentStep < 6 ? (
                <Button
                  size="lg"
                  rightIcon={<ArrowRight size={16} aria-hidden={true} />}
                  onClick={handleNext}
                >
                  {currentStep === 5
                    ? "Continue to payment preference"
                    : "Next step"}
                </Button>
              ) : (
                <Button
                  size="lg"
                  loading={isSubmitting}
                  onClick={handleFinalSubmit}
                >
                  {isSubmitting
                    ? "Submitting demo request..."
                    : "Submit booking request"}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Desktop Booking Summary (4 cols) */}
        <div className="hidden lg:col-span-4 lg:sticky lg:top-24 lg:block">
          <BookingSummaryCard
            draft={draft}
            service={selectedService}
            selectedDate={selectedDateObj}
            selectedSlot={selectedSlotObj}
          />
        </div>
      </div>
    </div>
  );
}
