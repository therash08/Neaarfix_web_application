"use client";

import * as React from "react";
import { PencilSimple, Plus } from "@phosphor-icons/react";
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
  Input,
  useToast,
} from "@/components/ui";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminCategoryItem } from "@/types/admin";

export default function AdminCategoriesPage() {
  const { categories, upsertCategory } = useAdminPortal();
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [isNew, setIsNew] = React.useState(true);
  const [slug, setSlug] = React.useState("");
  const [name, setName] = React.useState("");
  const [nameBn, setNameBn] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [active, setActive] = React.useState(true);
  const [error, setError] = React.useState<string | undefined>();

  const openCreate = () => {
    setIsNew(true);
    setSlug("");
    setName("");
    setNameBn("");
    setDescription("");
    setActive(true);
    setError(undefined);
    setDialogOpen(true);
  };

  const openEdit = (cat: AdminCategoryItem) => {
    setIsNew(false);
    setSlug(cat.slug);
    setName(cat.name);
    setNameBn(cat.nameBn);
    setDescription(cat.description);
    setActive(cat.active);
    setError(undefined);
    setDialogOpen(true);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Enter a category name.");
      return;
    }
    const finalSlug =
      slug.trim() ||
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-");
    const existing = categories.find((c) => c.slug === finalSlug);

    upsertCategory(
      {
        slug: finalSlug,
        name: name.trim(),
        nameBn: nameBn.trim() || name.trim(),
        description: description.trim() || "Home maintenance trade category.",
        serviceCount: existing?.serviceCount ?? 0,
        active,
      },
      isNew,
    );
    toast({
      title: `${isNew ? "Created" : "Updated"} "${name.trim()}" (demo)`,
      variant: "success",
    });
    setDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-medium text-fg-primary">
            Service categories
          </h1>
          <p className="mt-1 text-sm text-fg-secondary">
            Manage English and Bangla trade categories displayed across the
            Nearfix catalog.
          </p>
        </div>

        <Button
          size="sm"
          leftIcon={<Plus size={14} aria-hidden={true} />}
          onClick={openCreate}
        >
          New category
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Card key={cat.slug} className="flex flex-col justify-between p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-fg-primary">
                    {cat.name}
                  </h2>
                  <p lang="bn" className="text-xs text-fg-muted">
                    {cat.nameBn}
                  </p>
                </div>
                <Badge variant={cat.active ? "success" : "neutral"} dot>
                  {cat.active ? "Active" : "Hidden"}
                </Badge>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-fg-secondary">
                {cat.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-3.5 text-xs">
              <span className="font-mono text-fg-muted">
                {cat.serviceCount} services · /{cat.slug}
              </span>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<PencilSimple size={13} aria-hidden={true} />}
                onClick={() => openEdit(cat)}
              >
                Edit
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>
              {isNew ? "Create service category" : "Edit service category"}
            </DialogTitle>
            <DialogDescription>
              Updates local admin demo catalog and writes to the Audit Log.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} noValidate>
            <DialogBody className="space-y-4">
              <Input
                label="Category name (English)"
                placeholder="e.g., Carpentry"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError(undefined);
                }}
                error={error}
              />
              <Input
                label="Bangla label"
                placeholder="e.g., কার্পেন্ট্রি সার্ভিস"
                value={nameBn}
                onChange={(e) => setNameBn(e.target.value)}
              />
              <Input
                label="Short description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <Checkbox
                label="Visible in public catalog"
                checked={active}
                onCheckedChange={(v) => setActive(v === true)}
              />
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save category</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
