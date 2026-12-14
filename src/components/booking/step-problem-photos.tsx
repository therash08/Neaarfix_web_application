"use client";

import * as React from "react";
import { Image as ImageIcon, Plus, Trash, UploadSimple } from "@phosphor-icons/react";
import { Badge, Button } from "@/components/ui";
import { PROBLEM_QUICK_NOTES } from "@/data/mock-booking";
import type { BookingDraft, ProblemPhotoPreview } from "@/types/booking";
import type { ServiceItem } from "@/types/domain";

const MAX_PHOTOS = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

export interface StepProblemPhotosProps {
  draft: BookingDraft;
  selectedService: ServiceItem;
  error?: string;
  onChange: (patch: Partial<BookingDraft>) => void;
}

export function StepProblemPhotos({
  draft,
  selectedService,
  error,
  onChange,
}: StepProblemPhotosProps) {
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = React.useState<string | null>(null);

  const handleAppendQuickNote = (note: string) => {
    const current = draft.problemDescription.trim();
    if (current.toLowerCase().includes(note.toLowerCase())) return;
    const next = current ? `${current}. ${note}` : note;
    onChange({ problemDescription: next });
  };

  const handleFileSelection = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (files.length === 0) return;

    setUploadError(null);
    const remainingSlots = MAX_PHOTOS - draft.photos.length;
    if (remainingSlots <= 0) {
      setUploadError(`You can attach up to ${MAX_PHOTOS} preview photos.`);
      event.target.value = "";
      return;
    }

    const nextPhotos: ProblemPhotoPreview[] = [];
    for (const file of files.slice(0, remainingSlots)) {
      if (!file.type.startsWith("image/")) {
        setUploadError("Only image files (JPG, PNG, WebP) can be previewed.");
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        setUploadError(`"${file.name}" exceeds the 5 MB preview limit.`);
        continue;
      }

      const sizeKB = Math.max(1, Math.round(file.size / 1024));
      nextPhotos.push({
        id: `photo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: file.name,
        sizeLabel:
          sizeKB >= 1024
            ? `${(sizeKB / 1024).toFixed(1)} MB`
            : `${sizeKB} KB`,
        previewUrl: URL.createObjectURL(file),
        isObjectUrl: true,
      });
    }

    if (nextPhotos.length > 0) {
      onChange({ photos: [...draft.photos, ...nextPhotos] });
    }
    event.target.value = "";
  };

  const handleAddSamplePhoto = () => {
    setUploadError(null);
    if (draft.photos.length >= MAX_PHOTOS) {
      setUploadError(`Maximum ${MAX_PHOTOS} preview photos already attached.`);
      return;
    }
    const sample: ProblemPhotoPreview = {
      id: `sample-${Date.now()}`,
      name: `${selectedService.slug}-sample.jpg`,
      sizeLabel: "Local sample",
      previewUrl: selectedService.imageSrc,
      isObjectUrl: false,
    };
    onChange({ photos: [...draft.photos, sample] });
  };

  const handleRemovePhoto = (photo: ProblemPhotoPreview) => {
    if (photo.isObjectUrl) {
      URL.revokeObjectURL(photo.previewUrl);
    }
    onChange({
      photos: draft.photos.filter((item) => item.id !== photo.id),
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-medium text-fg-primary sm:text-3xl">
          Describe the issue
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          A short note helps the assigned technician bring the right tools for{" "}
          <strong className="font-medium text-fg-primary">
            {selectedService.title}
          </strong>
          .
        </p>
      </div>

      {/* Problem Description Textarea */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="booking-problem-desc"
            className="text-sm font-medium text-fg-primary"
          >
            What should the technician know?
            <span className="ml-1 text-danger-fg" aria-hidden="true">
              *
            </span>
          </label>
          <span className="font-mono text-xs text-fg-muted">
            {draft.problemDescription.length}/500
          </span>
        </div>

        <textarea
          id="booking-problem-desc"
          rows={4}
          maxLength={500}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={
            error ? "booking-problem-error" : "booking-problem-hint"
          }
          placeholder="Example: 1.5 ton split AC in the master bedroom turns on normally but cools slowly and drips water after 20 minutes."
          value={draft.problemDescription}
          onChange={(e) => onChange({ problemDescription: e.target.value })}
          className={`w-full rounded-[var(--radius-md)] border bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-fg-primary placeholder:text-fg-muted transition-colors duration-150 hover:border-border-strong focus:border-brand focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
            error ? "border-danger-solid" : "border-border-default"
          }`}
        />

        {error ? (
          <p
            id="booking-problem-error"
            role="alert"
            className="text-xs text-danger-fg"
          >
            {error}
          </p>
        ) : (
          <p id="booking-problem-hint" className="text-xs text-fg-muted">
            Mention brand/capacity, room location, or any error code if visible.
          </p>
        )}

        {/* Quick Symptom Helpers */}
        <div className="pt-2">
          <p className="text-xs font-medium text-fg-muted">
            Quick add common notes:
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {PROBLEM_QUICK_NOTES.map((note) => (
              <button
                key={note}
                type="button"
                onClick={() => handleAppendQuickNote(note)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] border border-border-subtle bg-subtle px-2.5 py-1 text-xs text-fg-secondary transition-colors duration-150 hover:border-border-strong hover:text-fg-primary"
              >
                <Plus size={12} aria-hidden={true} />
                <span>{note}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Optional Local Photo Preview */}
      <div className="space-y-3 border-t border-border-subtle pt-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-fg-primary">
              Optional issue photos ({draft.photos.length}/{MAX_PHOTOS})
            </h3>
            <p className="mt-0.5 text-xs text-fg-muted">
              Attach up to {MAX_PHOTOS} local images (JPG/PNG/WebP, max 5 MB)
              for visual preview.
            </p>
          </div>
          <Badge variant="neutral">Local preview only</Badge>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelection}
          className="sr-only"
          aria-label="Choose optional problem photos for local preview"
        />

        <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border-default bg-subtle/40 px-5 py-7 text-center">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-surface text-fg-secondary">
            <UploadSimple size={19} aria-hidden={true} />
          </span>
          <p className="mt-3 text-sm font-medium text-fg-primary">
            Add photos of the unit, switchboard, or leak
          </p>
          <p className="mt-1 max-w-md text-xs text-fg-muted">
            Prototype notice: selected photos are previewed strictly in your
            browser and are never uploaded to any server.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              disabled={draft.photos.length >= MAX_PHOTOS}
              onClick={() => fileInputRef.current?.click()}
            >
              Choose image from device
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={draft.photos.length >= MAX_PHOTOS}
              leftIcon={<ImageIcon size={15} aria-hidden={true} />}
              onClick={handleAddSamplePhoto}
            >
              Add sample photo
            </Button>
          </div>
        </div>

        {uploadError ? (
          <p role="alert" className="text-xs text-danger-fg">
            {uploadError}
          </p>
        ) : null}

        {draft.photos.length > 0 ? (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {draft.photos.map((photo) => (
              <li
                key={photo.id}
                className="overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-surface"
              >
                <div className="relative aspect-[4/3] w-full bg-subtle">
                  {/* Native img used cleanly for client-side blob ObjectURLs */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.previewUrl}
                    alt={`Problem preview: ${photo.name}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-fg-primary">
                      {photo.name}
                    </p>
                    <p className="text-[11px] text-fg-muted">
                      {photo.sizeLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${photo.name}`}
                    onClick={() => handleRemovePhoto(photo)}
                    className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-fg-muted hover:bg-danger-bg hover:text-danger-fg"
                  >
                    <Trash size={14} aria-hidden={true} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
