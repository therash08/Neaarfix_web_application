"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, Check, Megaphone } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import {
  Badge,
  Button,
  Card,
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
  SearchField,
  Select,
  Tabs,
  TabsList,
  TabsTrigger,
  Textarea,
  useToast,
} from "@/components/ui";
import { useAdminPortal } from "@/components/admin/admin-portal-context";
import type { AdminNotificationItem } from "@/types/admin";

type AdminNotifTab = "all" | "unread" | "ops" | "broadcast";

export default function AdminNotificationsPage() {
  const {
    notifications,
    unreadAdminNotificationCount,
    toggleAdminNotificationRead,
    markAllAdminNotificationsRead,
    sendDemoBroadcast,
  } = useAdminPortal();
  const { toast } = useToast();

  const [tab, setTab] = React.useState<AdminNotifTab>("all");
  const [search, setSearch] = React.useState("");
  const [composerOpen, setComposerOpen] = React.useState(false);

  const [audience, setAudience] =
    React.useState<AdminNotificationItem["audience"]>("Sylhet Customers (Demo)");
  const [priority, setPriority] =
    React.useState<AdminNotificationItem["priority"]>("normal");
  const [title, setTitle] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [formError, setFormError] = React.useState<string>();

  const filtered = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return notifications.filter((item) => {
      if (tab === "unread" && item.read) return false;
      if (tab === "ops" && item.category === "broadcast") return false;
      if (tab === "broadcast" && item.category !== "broadcast") return false;
      if (q) {
        const hay =
          `${item.title} ${item.message} ${item.audience} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [notifications, tab, search]);

  const handleBroadcastSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (title.trim().length < 4) {
      setFormError("Enter a clear announcement title (at least 4 characters).");
      return;
    }
    if (message.trim().length < 10) {
      setFormError("Write a short broadcast message (at least 10 characters).");
      return;
    }
    sendDemoBroadcast({
      title: title.trim(),
      message: message.trim(),
      audience,
      priority,
    });
    setTitle("");
    setMessage("");
    setFormError(undefined);
    setComposerOpen(false);
    toast({
      title: "Simulated broadcast logged (Demo)",
      description: `Added to operational inbox & Audit Log for ${audience} (no live push/SMS sent).`,
      variant: "success",
    });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-3xl font-medium text-fg-primary">
              Admin notifications
            </h1>
            <Badge
              variant={unreadAdminNotificationCount > 0 ? "warning" : "neutral"}
            >
              {unreadAdminNotificationCount} unread
            </Badge>
          </div>
          <p className="mt-1 text-sm text-fg-secondary">
            Sylhet dispatch alerts, verification reminders, complaint
            escalations, and simulated customer/provider broadcast drafts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Check size={15} aria-hidden={true} />}
            disabled={unreadAdminNotificationCount === 0}
            onClick={markAllAdminNotificationsRead}
          >
            Mark all read
          </Button>
          <Button
            size="sm"
            leftIcon={<Megaphone size={15} aria-hidden={true} />}
            onClick={() => {
              setFormError(undefined);
              setComposerOpen(true);
            }}
          >
            Compose demo broadcast
          </Button>
        </div>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={tab}
          onValueChange={(value) => setTab(value as AdminNotifTab)}
        >
          <TabsList variant="segmented">
            <TabsTrigger value="all" variant="segmented">
              All ({notifications.length})
            </TabsTrigger>
            <TabsTrigger value="unread" variant="segmented">
              Unread ({unreadAdminNotificationCount})
            </TabsTrigger>
            <TabsTrigger value="ops" variant="segmented">
              Ops Alerts
            </TabsTrigger>
            <TabsTrigger value="broadcast" variant="segmented">
              Broadcasts
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <SearchField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onClear={() => setSearch("")}
          placeholder="Search notifications..."
          className="w-full sm:w-64"
          aria-label="Search notifications"
        />
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-3">
          {filtered.map((item) => (
            <Card
              key={item.id}
              className={cn(
                "p-4 transition-colors",
                !item.read
                  ? "border-warning-border bg-warning-bg/20"
                  : "border-border-default bg-surface",
              )}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {!item.read ? <Badge variant="warning">Unread</Badge> : null}
                    <Badge variant="neutral">{item.category}</Badge>
                    <span className="text-[11px] font-medium text-fg-secondary">
                      {item.audience}
                    </span>
                    <span className="font-mono text-[11px] text-fg-muted">
                      · {item.timestamp}
                    </span>
                  </div>
                  <h2 className="text-sm font-semibold text-fg-primary">
                    {item.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-fg-secondary">
                    {item.message}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="rounded-[var(--radius-sm)] border border-border-default bg-surface px-3 py-1.5 text-xs font-medium text-brand-ink hover:bg-subtle"
                    >
                      Open queue
                    </Link>
                  ) : null}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleAdminNotificationRead(item.id)}
                  >
                    {item.read ? "Mark unread" : "Mark read"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Bell size={22} aria-hidden={true} />}
          title="No notifications in this view"
          description="Operational alerts and demo broadcast announcements appear here."
        />
      )}

      {/* Demo Broadcast Dialog */}
      <Dialog open={composerOpen} onOpenChange={setComposerOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Compose simulated Sylhet broadcast</DialogTitle>
            <DialogDescription>
              Preview an announcement for demo records. No actual SMS, email, or
              push notification is delivered.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleBroadcastSubmit} noValidate>
            <DialogBody className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Select
                  label="Target audience (Demo)"
                  value={audience}
                  onValueChange={(v) =>
                    setAudience(v as AdminNotificationItem["audience"])
                  }
                  options={[
                    {
                      value: "Sylhet Customers (Demo)",
                      label: "Sylhet Customers (Demo)",
                    },
                    {
                      value: "Sylhet Providers (Demo)",
                      label: "Sylhet Providers (Demo)",
                    },
                    {
                      value: "All Users (Demo)",
                      label: "All Users (Demo)",
                    },
                  ]}
                />
                <Select
                  label="Priority"
                  value={priority}
                  onValueChange={(v) =>
                    setPriority(v as AdminNotificationItem["priority"])
                  }
                  options={[
                    { value: "normal", label: "Normal notice" },
                    { value: "high", label: "High priority" },
                  ]}
                />
              </div>

              <Input
                label="Headline"
                placeholder="e.g., Eid holiday scheduling notice for Sylhet"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (formError) setFormError(undefined);
                }}
              />

              <Textarea
                label="Message body"
                rows={3}
                placeholder="Write the informational notice clearly..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (formError) setFormError(undefined);
                }}
              />

              {formError ? (
                <p role="alert" className="text-xs text-danger-fg">
                  {formError}
                </p>
              ) : null}
            </DialogBody>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Log demo broadcast</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
