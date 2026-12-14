"use client";

import * as React from "react";
import {
  CheckCircle,
  MapPin,
  PencilSimple,
  Plus,
  Trash,
} from "@phosphor-icons/react";
import { BDPhoneInput } from "@/components/auth/bd-phone-input";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useLanguage } from "@/components/i18n/language-provider";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  Input,
  Select,
  useToast,
} from "@/components/ui";
import {
  DEFAULT_AREA_ID,
  DEFAULT_CITY_ID,
  getAreasByCity,
} from "@/data/mock-areas";
import { formatBDPhoneDisplay, isValidBDPhone } from "@/lib/phone";
import type { SavedAddressRecord } from "@/types/dashboard";

interface AddressFormState {
  label: string;
  recipientName: string;
  phone: string;
  areaId: string;
  streetAddress: string;
  flatFloor: string;
  landmarkNote: string;
  isDefault: boolean;
}

const EMPTY_FORM: AddressFormState = {
  label: "",
  recipientName: "",
  phone: "",
  areaId: DEFAULT_AREA_ID,
  streetAddress: "",
  flatFloor: "",
  landmarkNote: "",
  isDefault: false,
};

export default function CustomerAddressesPage() {
  const { locale, pick } = useLanguage();
  const {
    addresses,
    addAddress,
    updateAddress,
    deleteAddress,
    setDefaultAddress,
  } = useCustomerPortal();
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] =
    React.useState<SavedAddressRecord | null>(null);
  const [form, setForm] = React.useState<AddressFormState>(EMPTY_FORM);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const sylhetAreas = React.useMemo(() => getAreasByCity(DEFAULT_CITY_ID), []);

  const areaOptions = React.useMemo(
    () =>
      sylhetAreas.map((area) => ({
        value: area.id,
        label:
          locale === "bn"
            ? `${area.nameBn}, সিলেট (${area.postalRange})`
            : `${area.name}, Sylhet (${area.postalRange})`,
      })),
    [sylhetAreas, locale],
  );

  const openAddDialog = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, isDefault: addresses.length === 0 });
    setErrors({});
    setDialogOpen(true);
  };

  const openEditDialog = (addr: SavedAddressRecord) => {
    setEditingId(addr.id);
    setForm({
      label: addr.label,
      recipientName: addr.recipientName,
      phone: addr.phone,
      areaId: addr.areaId,
      streetAddress: addr.streetAddress,
      flatFloor: addr.flatFloor,
      landmarkNote: addr.landmarkNote ?? "",
      isDefault: addr.isDefault,
    });
    setErrors({});
    setDialogOpen(true);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.label.trim().length < 2) {
      nextErrors.label = pick(
        "Give this address a short label (e.g., Home).",
        "ঠিকানার একটি সংক্ষিপ্ত নাম দিন (যেমন: বাসা)।",
      );
    }
    if (form.recipientName.trim().length < 2) {
      nextErrors.recipientName = pick(
        "Enter a contact name.",
        "যোগাযোগকারীর নাম লিখুন।",
      );
    }
    if (!isValidBDPhone(form.phone)) {
      nextErrors.phone = pick(
        "Enter a valid 11-digit BD mobile number.",
        "সঠিক ১১-সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন।",
      );
    }
    if (form.streetAddress.trim().length < 4) {
      nextErrors.streetAddress = pick(
        "Enter house and road address.",
        "বাসা ও রাস্তার ঠিকানা লিখুন।",
      );
    }
    if (form.flatFloor.trim().length < 1) {
      nextErrors.flatFloor = pick(
        "Enter flat or floor number.",
        "ফ্ল্যাট বা তলা লিখুন।",
      );
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const area =
      sylhetAreas.find((a) => a.id === form.areaId) ?? sylhetAreas[0];

    const payload = {
      label: form.label.trim(),
      recipientName: form.recipientName.trim(),
      phone: form.phone,
      areaId: area.id,
      areaName: area.name,
      postalRange: area.postalRange,
      streetAddress: form.streetAddress.trim(),
      flatFloor: form.flatFloor.trim(),
      landmarkNote: form.landmarkNote.trim() || undefined,
      isDefault: form.isDefault,
    };

    if (editingId) {
      updateAddress(editingId, payload);
      toast({
        title: pick(
          `Updated "${payload.label}" address`,
          `"${payload.label}" ঠিকানা হালনাগাদ হয়েছে`,
        ),
        variant: "success",
      });
    } else {
      addAddress(payload);
      toast({
        title: pick(
          `Saved "${payload.label}" address`,
          `"${payload.label}" ঠিকানা সংরক্ষিত হয়েছে`,
        ),
        variant: "success",
      });
    }

    setDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            {pick("Saved addresses", "সংরক্ষিত ঠিকানা")}
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            {pick(
              "Manage your Sylhet City home, family, or studio addresses for faster demo bookings.",
              "দ্রুত বুকিংয়ের জন্য সিলেটের বাসা, পরিবারের বাসা বা অফিসের ঠিকানা সংরক্ষণ করুন।",
            )}
          </p>
        </div>

        <Button
          size="md"
          leftIcon={<Plus size={15} aria-hidden={true} />}
          onClick={openAddDialog}
        >
          {pick("Add address", "নতুন ঠিকানা যোগ করুন")}
        </Button>
      </header>

      {addresses.length === 0 ? (
        <EmptyState
          icon={<MapPin size={22} aria-hidden={true} />}
          title={pick("No saved Sylhet addresses", "কোনো সংরক্ষিত ঠিকানা নেই")}
          description={pick(
            "Save your Sylhet residence details once so road, flat, and gate instructions stay ready for future bookings.",
            "একবার আপনার সিলেটের ঠিকানা সংরক্ষণ করলে পরবর্তীতে বুকিংয়ের সময় সহজে ব্যবহার করা যাবে।",
          )}
          action={
            <Button size="sm" onClick={openAddDialog}>
              {pick("Add your first address", "প্রথম ঠিকানা যোগ করুন")}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {addresses.map((addr) => (
            <Card key={addr.id} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-semibold text-fg-primary">
                      {addr.label}
                    </h2>
                    {addr.isDefault ? (
                      <Badge variant="brand">{pick("Default", "প্রধান")}</Badge>
                    ) : null}
                  </div>
                  <span className="font-mono text-xs text-fg-muted">
                    Sylhet {addr.postalRange}
                  </span>
                </div>

                <p className="mt-3 text-sm font-medium text-fg-primary">
                  {addr.recipientName} ·{" "}
                  <span className="font-mono text-xs font-normal text-fg-secondary">
                    {formatBDPhoneDisplay(addr.phone)}
                  </span>
                </p>

                <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                  {addr.flatFloor}, {addr.streetAddress}, {addr.areaName}, Sylhet
                </p>

                {addr.landmarkNote ? (
                  <p className="mt-1.5 text-xs text-fg-muted">
                    {pick("Note:", "নির্দেশনা:")} {addr.landmarkNote}
                  </p>
                ) : null}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-4">
                <div>
                  {!addr.isDefault ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<CheckCircle size={14} aria-hidden={true} />}
                      onClick={() => {
                        setDefaultAddress(addr.id);
                        toast({
                          title: pick(
                            `"${addr.label}" set as default address`,
                            `"${addr.label}" প্রধান ঠিকানা হিসেবে নির্ধারিত হয়েছে`,
                          ),
                          variant: "info",
                        });
                      }}
                    >
                      {pick("Set default", "প্রধান করুন")}
                    </Button>
                  ) : (
                    <span className="text-xs text-fg-muted">
                      {pick("Primary booking location", "প্রাথমিক বুকিং ঠিকানা")}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<PencilSimple size={14} aria-hidden={true} />}
                    onClick={() => openEditDialog(addr)}
                  >
                    {pick("Edit", "সম্পাদনা")}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setDeleteTarget(addr)}
                    aria-label={`Delete ${addr.label} address`}
                  >
                    <Trash
                      size={15}
                      className="text-danger-fg"
                      aria-hidden={true}
                    />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Add / Edit Address Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>
              {editingId
                ? pick("Edit saved address", "সংরক্ষিত ঠিকানা সম্পাদনা")
                : pick("Add Sylhet address", "সিলেটের ঠিকানা যোগ করুন")}
            </DialogTitle>
            <DialogDescription>
              {pick(
                "Stored in local demo portal state only. Sample Sylhet areas do not confirm live service coverage.",
                "কেবল লোকাল ডেমো পোর্টালে সংরক্ষিত থাকে।",
              )}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} noValidate>
            <DialogBody className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                  label={pick("Address label", "ঠিকানার নাম")}
                  placeholder={pick("e.g., Home, Office, Parents", "যেমন: বাসা, অফিস")}
                  required
                  value={form.label}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, label: e.target.value }))
                  }
                  error={errors.label}
                />
                <Input
                  label={pick("Contact person", "যোগাযোগকারী")}
                  placeholder={pick("e.g., Nadia Rahman", "যেমন: নাদিয়া রহমান")}
                  required
                  value={form.recipientName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, recipientName: e.target.value }))
                  }
                  error={errors.recipientName}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <BDPhoneInput
                  label={pick("Contact mobile", "মোবাইল নম্বর")}
                  value={form.phone}
                  onChange={(val) => setForm((p) => ({ ...p, phone: val }))}
                  error={errors.phone}
                  hint=""
                  required
                />
                <Select
                  label={pick("Sylhet area (sample)", "সিলেটের এলাকা (নমুনা)")}
                  value={form.areaId}
                  onValueChange={(v) => setForm((p) => ({ ...p, areaId: v }))}
                  options={areaOptions}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <Input
                  label={pick("House & road", "বাসা ও রাস্তা")}
                  placeholder="House 14, East Zindabazar"
                  required
                  value={form.streetAddress}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, streetAddress: e.target.value }))
                  }
                  error={errors.streetAddress}
                  containerClassName="sm:col-span-7"
                />
                <Input
                  label={pick("Flat / Floor", "ফ্ল্যাট / তলা")}
                  placeholder="Flat 4B, 4th Floor"
                  required
                  value={form.flatFloor}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, flatFloor: e.target.value }))
                  }
                  error={errors.flatFloor}
                  containerClassName="sm:col-span-5"
                />
              </div>

              <Input
                label={pick(
                  "Gate / Landmark instruction (optional)",
                  "নিকটস্থ ল্যান্ডমার্ক বা গেট নির্দেশনা (ঐচ্ছিক)",
                )}
                placeholder={pick(
                  "e.g., Near Al-Hamra Shopping City, call intercom at gate",
                  "যেমন: আল-হামরা শপিং সিটির কাছে",
                )}
                value={form.landmarkNote}
                onChange={(e) =>
                  setForm((p) => ({ ...p, landmarkNote: e.target.value }))
                }
              />

              <Checkbox
                label={pick(
                  "Use as default Sylhet service address",
                  "সিলেটের প্রধান সার্ভিস ঠিকানা হিসেবে ব্যবহার করুন",
                )}
                checked={form.isDefault}
                onCheckedChange={(v) =>
                  setForm((p) => ({ ...p, isDefault: v === true }))
                }
              />
            </DialogBody>

            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">{pick("Cancel", "বাতিল")}</Button>
              </DialogClose>
              <Button type="submit">
                {editingId
                  ? pick("Save changes", "পরিবর্তন সংরক্ষণ")
                  : pick("Save address", "ঠিকানা সংরক্ষণ")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {pick("Remove saved address?", "ঠিকানা মুছে ফেলবেন?")}
            </DialogTitle>
            <DialogDescription>
              {deleteTarget
                ? pick(
                    `Remove "${deleteTarget.label}" (${deleteTarget.areaName}, Sylhet) from your saved addresses?`,
                    `আপনার সংরক্ষিত ঠিকানা থেকে "${deleteTarget.label}" (${deleteTarget.areaName}, সিলেট) মুছে ফেলবেন?`,
                  )
                : ""}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">
                {pick("Keep address", "রাখুন")}
              </Button>
            </DialogClose>
            <Button
              variant="destructive"
              onClick={() => {
                if (deleteTarget) {
                  deleteAddress(deleteTarget.id);
                  toast({
                    title: pick(
                      `Removed "${deleteTarget.label}"`,
                      `"${deleteTarget.label}" মুছে ফেলা হয়েছে`,
                    ),
                    variant: "info",
                  });
                }
                setDeleteTarget(null);
              }}
            >
              {pick("Remove", "মুছে ফেলুন")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
