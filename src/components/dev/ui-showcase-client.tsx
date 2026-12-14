"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bell,
  CalendarBlank,
  DotsThreeVertical,
  Info,
  MapPin,
  Plus,
  SlidersHorizontal,
  Trash,
  Wrench,
} from "@phosphor-icons/react";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { useTheme } from "@/components/theme/theme-provider";
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  ErrorState,
  IconButton,
  Input,
  SearchField,
  Select,
  SkeletonCard,
  SkeletonText,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useToast,
  LinkButton,
} from "@/components/ui";
import { MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import { MOCK_SAMPLE_SERVICES } from "@/data/mock-services";
import { formatBDTRange, formatDurationMinutes } from "@/lib/format";

const COLOR_TOKENS = [
  { name: "Canvas", token: "--bg-canvas", className: "bg-canvas" },
  { name: "Surface", token: "--bg-surface", className: "bg-surface" },
  { name: "Subtle", token: "--bg-subtle", className: "bg-subtle" },
  { name: "Muted", token: "--bg-muted", className: "bg-muted" },
  { name: "Brand Primary", token: "--brand-primary", className: "bg-brand" },
  { name: "Brand Subtle", token: "--brand-subtle", className: "bg-brand-subtle" },
  { name: "Secondary Accent", token: "--accent-secondary", className: "bg-accent-secondary" },
  { name: "Success Solid", token: "--success-solid", className: "bg-success-solid" },
  { name: "Warning Solid", token: "--warning-solid", className: "bg-warning-solid" },
  { name: "Danger Solid", token: "--danger-solid", className: "bg-danger-solid" },
];

const SHOWCASE_SECTIONS = [
  { id: "tokens", label: "Colors" },
  { id: "typography", label: "Typography" },
  { id: "buttons", label: "Buttons" },
  { id: "forms", label: "Inputs & Forms" },
  { id: "cards-badges", label: "Cards & Badges" },
  { id: "overlays", label: "Dialogs & Drawers" },
  { id: "navigation", label: "Tabs & Menus" },
  { id: "feedback", label: "Tooltips & Toasts" },
  { id: "states", label: "Skeletons & States" },
];

export function UiShowcaseClient() {
  const { theme, resolvedTheme, mounted } = useTheme();
  const { toast } = useToast();

  const [searchValue, setSearchValue] = React.useState("AC Servicing");
  const [selectedArea, setSelectedArea] = React.useState("zindabazar");
  const [checkedNotify, setCheckedNotify] = React.useState(true);
  const [checkedTerms, setCheckedTerms] = React.useState(false);
  const [showSmsOption, setShowSmsOption] = React.useState(true);
  const [buttonLoading, setButtonLoading] = React.useState(false);

  const areaOptions = React.useMemo(
    () =>
      MOCK_SERVICE_AREAS.map((area) => ({
        value: area.id,
        label: `${area.name} (${area.nameBn})${area.status === "upcoming" ? " — Planned" : ""}`,
        disabled: area.status === "upcoming",
      })),
    [],
  );

  const handleSimulatedSubmit = () => {
    setButtonLoading(true);
    window.setTimeout(() => {
      setButtonLoading(false);
      toast({
        title: "Simulated booking check complete",
        description: "No backend mutation occurred (Phase 01 frontend showcase).",
        variant: "success",
      });
    }, 900);
  };

  return (
    <div className="min-h-screen bg-canvas text-fg-primary">
      {/* Top Dev Header */}
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" aria-label="Back to Nearfix home">
              <NearfixLogo size="sm" />
            </Link>
            <span className="text-border-default" aria-hidden="true">
              /
            </span>
            <span className="text-sm font-medium text-fg-primary">
              UI Showcase
            </span>
            <Badge variant="brand">Dev Only</Badge>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ThemeSwitcher variant="segmented" />
            </div>
            <div className="sm:hidden">
              <ThemeSwitcher variant="compact" />
            </div>
            <LinkButton href="/customer/dashboard" variant="outline" size="sm">
                Dashboard
              </LinkButton>
          </div>
        </div>

        {/* Section Anchor Bar */}
        <div className="border-t border-border-subtle bg-subtle/50">
          <div className="mx-auto flex max-w-[1280px] items-center gap-4 overflow-x-auto px-4 py-2 text-xs font-medium text-fg-secondary sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-1 text-fg-muted hover:text-fg-primary"
            >
              <ArrowLeft size={13} aria-hidden={true} />
              <span>Public Shell</span>
            </Link>
            <span className="text-border-default" aria-hidden="true">
              |
            </span>
            {SHOWCASE_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="shrink-0 rounded-[var(--radius-sm)] px-2 py-1 transition-colors duration-150 hover:bg-surface hover:text-fg-primary"
              >
                {sec.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] space-y-16 px-4 py-10 sm:px-6 lg:px-8">
        {/* Intro */}
        <section className="flex flex-col justify-between gap-6 border-b border-border-subtle pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl font-medium text-fg-primary sm:text-4xl">
              Nearfix Design System &amp; Component Verification
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-fg-secondary sm:text-base">
              Visual and keyboard-accessibility testbed for Phase 01 tokens,
              Light/Dark/System theme persistence, English and Bangla
              typography, and all reusable UI primitives.
            </p>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-border-subtle bg-surface px-4 py-3 text-xs">
            <div className="flex items-center justify-between gap-6">
              <span className="text-fg-muted">Selected mode</span>
              <span className="font-mono font-medium text-fg-primary">
                {mounted ? theme : "..."}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between gap-6">
              <span className="text-fg-muted">Resolved theme</span>
              <span className="font-mono font-medium text-brand-ink">
                {mounted ? resolvedTheme : "..."}
              </span>
            </div>
          </div>
        </section>

        {/* 1. Colors */}
        <section id="tokens" className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-fg-primary">
              Color &amp; Surface Tokens
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Switch between Light, Dark, and System in the header to verify
              independent dark-surface tuning and WCAG AA contrast.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {COLOR_TOKENS.map((item) => (
              <div
                key={item.token}
                className="overflow-hidden rounded-[var(--radius-lg)] border border-border-subtle bg-surface"
              >
                <div
                  className={`h-16 w-full border-b border-border-subtle ${item.className}`}
                />
                <div className="p-3">
                  <p className="text-sm font-medium text-fg-primary">
                    {item.name}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-fg-muted">
                    {item.token}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Typography */}
        <section id="typography" className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-fg-primary">
              Typography — English &amp; Bangla
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Newsreader for editorial headings, Figtree for UI and body copy,
              Hind Siliguri for Bangla legibility, and JetBrains Mono for
              tabular pricing and booking codes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>English Editorial &amp; UI Scale</CardTitle>
                <CardDescription>Newsreader + Figtree + JetBrains Mono</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <span className="font-mono text-xs text-fg-muted">
                    Display H1 · Newsreader
                  </span>
                  <p className="mt-1 font-display text-3xl font-medium leading-tight text-fg-primary">
                    Dependable home repairs, scheduled on your time.
                  </p>
                </div>
                <div>
                  <span className="font-mono text-xs text-fg-muted">
                    Body · Figtree 16px / 1.6
                  </span>
                  <p className="mt-1 text-base leading-relaxed text-fg-secondary">
                    Book electrical, plumbing, appliance, and AC technicians
                    with clear scope notes before work begins.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 border-t border-border-subtle pt-3 font-mono text-sm tabular-nums text-fg-primary">
                  <span>Ref: NF-2026-0142</span>
                  <span>Estimate: ৳1,200–৳1,600</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Bangla Companion Typography</CardTitle>
                <CardDescription>Hind Siliguri (`lang=&quot;bn&quot;` · line-height 1.72)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div lang="bn">
                  <span className="font-mono text-xs text-fg-muted">
                    Bangla Headline · Hind Siliguri 600
                  </span>
                  <p className="mt-1 text-2xl font-semibold text-fg-primary">
                    সিলেটে নির্ভরযোগ্য হোম সার্ভিস ও রিপেয়ার বুকিং
                  </p>
                </div>
                <div lang="bn">
                  <span className="font-mono text-xs text-fg-muted">
                    Bangla Body · Hind Siliguri 400
                  </span>
                  <p className="mt-1 text-base text-fg-secondary">
                    এসি সার্ভিসিং, ইলেকট্রিক্যাল কাজ, প্লাম্বিং ও হোম ক্লিনিংয়ের
                    জন্য সময় নির্ধারণ করুন সহজেই।
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-border-subtle pt-3">
                  <Badge variant="neutral" lang="bn">জিন্দাবাজার</Badge>
                  <Badge variant="neutral" lang="bn">আম্বরখানা</Badge>
                  <Badge variant="neutral" lang="bn">উপশহর</Badge>
                  <Badge variant="brand" lang="bn">স্প্লিট এসি সার্ভিস</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 3. Buttons & Icon Buttons */}
        <section id="buttons" className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-fg-primary">
              Buttons &amp; Icon Buttons
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Variants, sizes, loading states, and disabled semantics.
            </p>
          </div>

          <Card>
            <CardContent className="space-y-6 pt-5">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Primary Action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Cancel Booking</Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
                <Button size="sm" leftIcon={<Plus size={14} aria-hidden={true} />}>
                  Small
                </Button>
                <Button size="md" leftIcon={<Wrench size={16} aria-hidden={true} />}>
                  Medium Default
                </Button>
                <Button size="lg">Large CTA</Button>
                <Button
                  variant="primary"
                  loading={buttonLoading}
                  onClick={handleSimulatedSubmit}
                >
                  {buttonLoading ? "Checking..." : "Test Loading State"}
                </Button>
                <Button disabled>Disabled</Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
                <IconButton aria-label="Notifications" variant="primary" size="sm">
                  <Bell size={16} aria-hidden={true} />
                </IconButton>
                <IconButton aria-label="Filter services" variant="outline" size="md">
                  <SlidersHorizontal size={18} aria-hidden={true} />
                </IconButton>
                <IconButton aria-label="Remove item" variant="ghost" size="lg">
                  <Trash size={18} aria-hidden={true} />
                </IconButton>
                <IconButton aria-label="Disabled icon action" variant="outline" disabled>
                  <Info size={18} aria-hidden={true} />
                </IconButton>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 4. Inputs, Search, Selects & Checkboxes */}
        <section id="forms" className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-fg-primary">
              Inputs, Search, Selects &amp; Checkboxes
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Accessible labels, hints, inline validation errors, and keyboard-operated controls.
            </p>
          </div>

          <Card>
            <CardContent className="grid grid-cols-1 gap-6 pt-5 md:grid-cols-2">
              <SearchField
                label="Search home services"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onClear={() => setSearchValue("")}
                hint="Try typing or clicking the clear icon."
              />

              <Select
                label="Service area (Sylhet sample)"
                value={selectedArea}
                onValueChange={setSelectedArea}
                options={areaOptions}
                hint="Keyboard navigable with Arrow keys and Enter."
              />

              <Input
                label="Phone number"
                placeholder="017XX-XXXXXX"
                required
                leftAdornment={<MapPin size={16} aria-hidden={true} />}
                hint="Used for arrival coordination only."
              />

              <Input
                label="Apartment & road address"
                defaultValue="House 12"
                error="Include road number and flat number for accurate arrival."
              />

              <Input
                label="Booking reference (read-only disabled)"
                defaultValue="NF-2026-0142"
                disabled
              />

              <div className="space-y-3 pt-1">
                <Checkbox
                  label="Send SMS arrival updates"
                  description="Receive a reminder 30 minutes before the technician arrives."
                  checked={checkedNotify}
                  onCheckedChange={(v) => setCheckedNotify(v === true)}
                />
                <Checkbox
                  label="I understand sample estimates exclude spare parts"
                  checked={checkedTerms}
                  onCheckedChange={(v) => setCheckedTerms(v === true)}
                  error={
                    !checkedTerms
                      ? "Check this box to test clearing an inline checkbox error."
                      : undefined
                  }
                />
                <Checkbox
                  label="Disabled option example"
                  disabled
                  defaultChecked={true}
                />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 5. Cards & Badges */}
        <section id="cards-badges" className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-fg-primary">
              Cards &amp; Badges
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Flat hairline cards and restrained semantic badges for service catalogs and booking status.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="brand" dot>Assigned</Badge>
            <Badge variant="secondary">Sylhet City</Badge>
            <Badge variant="success" dot>Completed</Badge>
            <Badge variant="warning" dot>Pending Slot</Badge>
            <Badge variant="danger" dot>Cancelled</Badge>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {MOCK_SAMPLE_SERVICES.map((service) => (
              <Card key={service.id} variant="interactive" className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="neutral">{service.category}</Badge>
                    <span className="text-xs text-fg-muted">
                      {formatDurationMinutes(service.durationMinutes)}
                    </span>
                  </div>
                  <CardTitle className="mt-2">{service.title}</CardTitle>
                  <p lang="bn" className="text-xs text-fg-muted">
                    {service.titleBn}
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <CardDescription>{service.summary}</CardDescription>
                  <p className="mt-3 text-xs text-fg-muted">
                    {service.pricingNote}
                  </p>
                </CardContent>
                <CardFooter>
                  <div>
                    <span className="block text-[11px] text-fg-muted">
                      Sample estimate
                    </span>
                    <span className="font-mono text-sm font-medium text-fg-primary tabular-nums">
                      {formatBDTRange(
                        service.estimatedMinBDT,
                        service.estimatedMaxBDT,
                      )}
                    </span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      toast({
                        title: `Selected ${service.title}`,
                        description: "Booking flow will be built in a later phase.",
                        variant: "info",
                      })
                    }
                  >
                    Preview
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>

        {/* 6. Dialogs & Drawers */}
        <section id="overlays" className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-fg-primary">
              Dialogs &amp; Drawers
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Focus-trapped modal dialogs and slide-over drawers with Escape close and measured scrim contrast.
            </p>
          </div>

          <Card>
            <CardContent className="flex flex-wrap items-center gap-3 pt-5">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="primary">Open Modal Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Confirm service inspection scope</DialogTitle>
                    <DialogDescription>
                      Technicians review the issue on site and confirm final
                      parts pricing before starting any repair.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogBody className="space-y-3">
                    <div className="rounded-[var(--radius-md)] border border-border-subtle bg-subtle p-3.5 text-sm">
                      <div className="flex justify-between">
                        <span className="text-fg-muted">Service</span>
                        <span className="font-medium text-fg-primary">
                          Split AC Master Servicing
                        </span>
                      </div>
                      <div className="mt-1.5 flex justify-between">
                        <span className="text-fg-muted">Sample estimate</span>
                        <span className="font-mono font-medium text-fg-primary tabular-nums">
                          ৳1,200–৳1,600
                        </span>
                      </div>
                    </div>
                  </DialogBody>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Close</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button
                        onClick={() =>
                          toast({
                            title: "Scope acknowledged",
                            description: "Modal closed and focus restored.",
                            variant: "success",
                          })
                        }
                      >
                        Acknowledge
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Drawer>
                <DrawerTrigger asChild>
                  <Button variant="outline">Open Side Drawer</Button>
                </DrawerTrigger>
                <DrawerContent side="right">
                  <DrawerHeader>
                    <DrawerTitle>Schedule preference (mock)</DrawerTitle>
                    <DrawerDescription>
                      Responsive right-side sheet with Escape and backdrop dismissal.
                    </DrawerDescription>
                  </DrawerHeader>
                  <DrawerBody className="space-y-4">
                    <Select
                      label="Sylhet area"
                      defaultValue="zindabazar"
                      options={areaOptions}
                    />
                    <Input
                      label="Preferred time window"
                      defaultValue="10:00 AM – 12:00 PM"
                      leftAdornment={<CalendarBlank size={16} aria-hidden={true} />}
                    />
                  </DrawerBody>
                  <DrawerFooter>
                    <DrawerClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DrawerClose>
                    <DrawerClose asChild>
                      <Button>Save Preference</Button>
                    </DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </CardContent>
          </Card>
        </section>

        {/* 7. Tabs, Breadcrumbs & Dropdown Menus */}
        <section id="navigation" className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-fg-primary">
              Tabs, Breadcrumbs &amp; Dropdown Menus
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Full keyboard arrow navigation across tabs and action menus.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Breadcrumbs &amp; Underline Tabs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <Breadcrumbs
                  items={[
                    { label: "Home", href: "/" },
                    { label: "Services", href: "/#services" },
                    { label: "AC Repair & Servicing" },
                  ]}
                />

                <Tabs defaultValue="included">
                  <TabsList variant="underline">
                    <TabsTrigger value="included" variant="underline">
                      Included
                    </TabsTrigger>
                    <TabsTrigger value="excluded" variant="underline">
                      Excluded
                    </TabsTrigger>
                    <TabsTrigger value="prep" variant="underline">
                      Preparation
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="included" className="text-sm text-fg-secondary">
                    Filter wash, indoor evaporator foam clean, outdoor condenser
                    rinse, and drain line flush.
                  </TabsContent>
                  <TabsContent value="excluded" className="text-sm text-fg-secondary">
                    Refrigerant refill, PCB repair, copper piping, or ladder
                    scaffolding above standard ceiling height.
                  </TabsContent>
                  <TabsContent value="prep" className="text-sm text-fg-secondary">
                    Keep water access nearby and clear fragile furniture directly
                    below the indoor AC unit.
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Segmented Tabs &amp; Dropdown Menu</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <Tabs defaultValue="upcoming">
                  <TabsList variant="segmented">
                    <TabsTrigger value="upcoming" variant="segmented">
                      Upcoming
                    </TabsTrigger>
                    <TabsTrigger value="past" variant="segmented">
                      Completed
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="upcoming" className="text-sm text-fg-secondary">
                    Showing scheduled visits assigned to Sylhet providers.
                  </TabsContent>
                  <TabsContent value="past" className="text-sm text-fg-secondary">
                    Showing completed service records and invoice summaries.
                  </TabsContent>
                </Tabs>

                <div className="flex items-center gap-3 border-t border-border-subtle pt-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        rightIcon={<DotsThreeVertical size={16} aria-hidden={true} />}
                      >
                        Booking Actions
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                      <DropdownMenuLabel>Ref NF-2026-0142</DropdownMenuLabel>
                      <DropdownMenuItem
                        onSelect={() =>
                          toast({
                            title: "Reschedule triggered",
                            description: "Simulated action from DropdownMenu.",
                          })
                        }
                      >
                        Reschedule time slot
                      </DropdownMenuItem>
                      <DropdownMenuCheckboxItem
                        checked={showSmsOption}
                        onCheckedChange={(checked) =>
                          setShowSmsOption(checked === true)
                        }
                      >
                        SMS arrival alerts
                      </DropdownMenuCheckboxItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        destructive
                        onSelect={() =>
                          toast({
                            title: "Booking cancelled (mock)",
                            variant: "error",
                          })
                        }
                      >
                        Cancel request
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 8. Tooltips & Toasts */}
        <section id="feedback" className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-medium text-fg-primary">
              Tooltips &amp; Toast Notifications
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Hover or keyboard-focus tooltip triggers, and test live-region toast variants.
            </p>
          </div>

          <Card>
            <CardContent className="flex flex-wrap items-center gap-3 pt-5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" leftIcon={<Info size={16} aria-hidden={true} />}>
                    Hover or focus for tooltip
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  Sample estimates cover technician inspection and standard labor in Sylhet.
                </TooltipContent>
              </Tooltip>

              <Button
                variant="secondary"
                onClick={() =>
                  toast({
                    title: "Technician assigned",
                    description: "Visit window confirmed for 10:00 AM – 12:00 PM.",
                    variant: "success",
                  })
                }
              >
                Success Toast
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  toast({
                    title: "Area availability note",
                    description: "Ambarkhana sample evening slots are limited today.",
                    variant: "info",
                  })
                }
              >
                Info Toast
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  toast({
                    title: "Reschedule window closing",
                    description: "Changes are best made at least 2 hours ahead.",
                    variant: "warning",
                  })
                }
              >
                Warning Toast
              </Button>
              <Button
                variant="destructive"
                onClick={() =>
                  toast({
                    title: "Could not save draft",
                    description: "Check your connection and try again.",
                    variant: "error",
                  })
                }
              >
                Error Toast
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* 9. Skeletons, Empty & Error States */}
        <section id="states" className="space-y-4 pb-8">
          <div>
            <h2 className="font-display text-2xl font-medium text-fg-primary">
              Skeleton Loaders, Empty &amp; Error States
            </h2>
            <p className="mt-1 text-sm text-fg-secondary">
              Consistent loading placeholders and direct, non-apologetic state handling.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <SkeletonCard />
            <Card>
              <CardHeader>
                <CardTitle>Inline text skeleton</CardTitle>
                <CardDescription>Respects prefers-reduced-motion.</CardDescription>
              </CardHeader>
              <CardContent>
                <SkeletonText lines={4} />
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <EmptyState
              title="No matching services in this area"
              description="Try clearing the search term or choosing another Sylhet area to browse available home services."
              action={<Button variant="outline">Clear filters</Button>}
            />

            <ErrorState
              title="Service schedule could not be loaded"
              description="The mock availability feed failed to respond. Retry to reload time slots for your selected Sylhet area."
              code="ERR-MOCK-SLOTS-503"
              action={
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    toast({
                      title: "Retry triggered",
                      description: "Simulated reload completed.",
                      variant: "info",
                    })
                  }
                >
                  Retry
                </Button>
              }
            />
          </div>
        </section>
      </main>
    </div>
  );
}
