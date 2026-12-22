"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Briefcase,
  CalendarBlank,
  CalendarCheck,
  CheckCircle,
  ClipboardText,
  Clock,
  CurrencyDollarSimple,
  FileText,
  GearSix,
  House,
  List,
  MapPin,
  SidebarSimple,
  SlidersHorizontal,
  Star,
  Tag,
  Tray,
  Wrench,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
import {
  DemoNotificationBell,
  DemoRoleSwitcher,
} from "@/components/demo/demo-role-switcher";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useLanguage } from "@/components/i18n/language-provider";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import {
  Badge,
  Breadcrumbs,
  type BreadcrumbItem,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  IconButton,
  useToast,
} from "@/components/ui";
import { useTechnicianPortal } from "./technician-portal-context";

type BadgeType = "requests" | "assigned" | "active" | "notifications";

interface ProviderNavItem {
  label: string;
  labelBn: string;
  shortLabel?: string;
  shortLabelBn?: string;
  href: string;
  Icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  badgeType?: BadgeType;
}

interface ProviderNavGroup {
  title: string;
  titleBn: string;
  items: ProviderNavItem[];
}

const PROVIDER_NAV_GROUPS: ProviderNavGroup[] = [
  {
    title: "Work Queue",
    titleBn: "কাজের তালিকা",
    items: [
      {
        label: "Overview",
        labelBn: "ওভারভিউ",
        shortLabel: "Home",
        shortLabelBn: "হোম",
        href: "/provider/dashboard",
        Icon: House,
      },
      {
        label: "Available Jobs",
        labelBn: "উপলব্ধ কাজ",
        shortLabel: "Available",
        shortLabelBn: "উপলব্ধ",
        href: "/provider/requests",
        Icon: Tray,
        badgeType: "requests",
      },
      {
        label: "Assigned Jobs",
        labelBn: "নির্ধারিত কাজ",
        shortLabel: "Assigned",
        shortLabelBn: "নির্ধারিত",
        href: "/provider/assigned",
        Icon: CalendarCheck,
        badgeType: "assigned",
      },
      {
        label: "Active Jobs",
        labelBn: "চলমান কাজ",
        shortLabel: "Active",
        shortLabelBn: "চলমান",
        href: "/provider/active",
        Icon: ClipboardText,
        badgeType: "active",
      },
      {
        label: "Completed Jobs",
        labelBn: "সম্পন্ন কাজ",
        href: "/provider/completed",
        Icon: CheckCircle,
      },
    ],
  },
  {
    title: "Schedule & Setup",
    titleBn: "সময়সূচি ও সেটআপ",
    items: [
      {
        label: "Work Schedule",
        labelBn: "কাজের সময়সূচি",
        shortLabel: "Schedule",
        shortLabelBn: "সময়সূচি",
        href: "/provider/schedule",
        Icon: Clock,
      },
      {
        label: "Availability",
        labelBn: "প্রাপ্যতা",
        href: "/provider/availability",
        Icon: SlidersHorizontal,
      },
      {
        label: "Working Areas",
        labelBn: "কর্ম এলাকা",
        href: "/provider/areas",
        Icon: MapPin,
      },
      {
        label: "My Services",
        labelBn: "আমার সার্ভিস",
        href: "/provider/services",
        Icon: Briefcase,
      },
      {
        label: "Pricing",
        labelBn: "মূল্য তালিকা",
        href: "/provider/pricing",
        Icon: Tag,
      },
    ],
  },
  {
    title: "Finance & Account",
    titleBn: "আয় ও অ্যাকাউন্ট",
    items: [
      {
        label: "Earnings",
        labelBn: "আয়ের হিসাব",
        shortLabel: "Earnings",
        shortLabelBn: "আয়",
        href: "/provider/earnings",
        Icon: CurrencyDollarSimple,
      },
      {
        label: "Customer Reviews",
        labelBn: "গ্রাহক রিভিউ",
        href: "/provider/reviews",
        Icon: Star,
      },
      {
        label: "Verification Profile",
        labelBn: "ভেরিফিকেশন প্রোফাইল",
        href: "/provider/verification",
        Icon: FileText,
      },
      {
        label: "Notifications",
        labelBn: "নোটিফিকেশন",
        href: "/provider/notifications",
        Icon: Bell,
        badgeType: "notifications",
      },
      {
        label: "Settings",
        labelBn: "সেটিংস",
        href: "/provider/settings",
        Icon: GearSix,
      },
    ],
  },
];

const MOBILE_BOTTOM_NAV: ProviderNavItem[] = [
  PROVIDER_NAV_GROUPS[0].items[0],
  PROVIDER_NAV_GROUPS[0].items[1],
  PROVIDER_NAV_GROUPS[0].items[3],
  PROVIDER_NAV_GROUPS[1].items[0],
  PROVIDER_NAV_GROUPS[2].items[0],
];

function buildProviderBreadcrumbs(
  pathname: string,
  pick: (en: string, bn: string) => string,
): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [
    { label: "Nearfix", href: "/" },
    {
      label: pick("Provider Portal", "প্রোভাইডার পোর্টাল"),
      href:
        pathname === "/provider/dashboard" ? undefined : "/provider/dashboard",
    },
  ];
  if (pathname === "/provider/dashboard") return base;

  const segments = pathname
    .replace(/^\/provider\/?/, "")
    .split("/")
    .filter(Boolean);

  const labelMap: Record<string, { en: string; bn: string }> = {
    dashboard: { en: "Overview", bn: "ওভারভিউ" },
    requests: { en: "Job Requests", bn: "কাজের অনুরোধ" },
    assigned: { en: "Assigned Jobs", bn: "নির্ধারিত কাজ" },
    active: { en: "Active Jobs", bn: "চলমান কাজ" },
    completed: { en: "Completed Jobs", bn: "সম্পন্ন কাজ" },
    jobs: { en: "Jobs", bn: "কাজ" },
    schedule: { en: "Work Schedule", bn: "কাজের সময়সূচি" },
    availability: { en: "Availability", bn: "প্রাপ্যতা" },
    areas: { en: "Service Areas", bn: "সিলেট এলাকা" },
    services: { en: "My Services", bn: "আমার সার্ভিস" },
    pricing: { en: "Pricing", bn: "মূল্য তালিকা" },
    earnings: { en: "Earnings", bn: "আয়ের হিসাব" },
    reviews: { en: "Customer Reviews", bn: "গ্রাহক রিভিউ" },
    verification: { en: "Verification Profile", bn: "ভেরিফিকেশন প্রোফাইল" },
    notifications: { en: "Notifications", bn: "নোটিফিকেশন" },
    settings: { en: "Settings", bn: "সেটিংস" },
  };

  segments.forEach((seg, idx) => {
    const isLast = idx === segments.length - 1;
    const href =
      isLast || seg === "jobs"
        ? undefined
        : `/provider/${segments.slice(0, idx + 1).join("/")}`;
    const mapped = labelMap[seg];
    base.push({
      label: mapped ? pick(mapped.en, mapped.bn) : decodeURIComponent(seg),
      href,
    });
  });

  return base;
}

export function TechnicianLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { pick } = useLanguage();
  const [collapsed, setCollapsed] = React.useState(false);
  const { toast } = useToast();
  const {
    profile,
    pendingRequestCount,
    assignedQueueCount,
    activeJobCount,
    unreadNotificationCount,
    toggleOnDuty,
  } = useTechnicianPortal();

  const breadcrumbs = React.useMemo(
    () => buildProviderBreadcrumbs(pathname, pick),
    [pathname, pick],
  );

  const getBadgeCount = (badgeType?: BadgeType) => {
    if (badgeType === "requests") return pendingRequestCount;
    if (badgeType === "assigned") return assignedQueueCount;
    if (badgeType === "active") return activeJobCount;
    if (badgeType === "notifications") return unreadNotificationCount;
    return 0;
  };

  const renderNavLinks = (isCompact: boolean, closeOnClick = false) => (
    <nav
      aria-label={pick(
        "Service provider portal navigation",
        "সার্ভিস প্রোভাইডার নেভিগেশন",
      )}
      className="flex flex-col gap-5"
    >
      {PROVIDER_NAV_GROUPS.map((group) => (
        <div key={group.title} className="space-y-1">
          {!isCompact ? (
            <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-fg-muted uppercase">
              {pick(group.title, group.titleBn)}
            </p>
          ) : null}
          {group.items.map(({ label, labelBn, href, Icon, badgeType }) => {
            const isActive =
              pathname === href || pathname.startsWith(`${href}/`);
            const count = getBadgeCount(badgeType);
            const displayLabel = pick(label, labelBn);

            const link = (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                title={isCompact ? displayLabel : undefined}
                className={cn(
                  "flex min-h-[42px] items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors duration-150",
                  isActive
                    ? "bg-brand-subtle text-brand-ink"
                    : "text-fg-secondary hover:bg-muted/70 hover:text-fg-primary",
                  isCompact && "justify-center px-2",
                )}
              >
                <span className="relative shrink-0">
                  <Icon size={19} aria-hidden={true} />
                  {isCompact && count > 0 ? (
                    <span
                      aria-hidden="true"
                      className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-brand"
                    />
                  ) : null}
                </span>
                {!isCompact ? (
                  <>
                    <span className="flex-1 truncate">{displayLabel}</span>
                    {count > 0 ? (
                      <Badge
                        variant={
                          badgeType === "requests" ||
                          badgeType === "notifications"
                            ? "warning"
                            : "brand"
                        }
                      >
                        {count}
                      </Badge>
                    ) : null}
                  </>
                ) : null}
              </Link>
            );

            return closeOnClick ? (
              <DrawerClose asChild key={href}>
                {link}
              </DrawerClose>
            ) : (
              link
            );
          })}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-canvas text-fg-primary">
      <a
        href="#provider-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-on-brand"
      >
        {pick("Skip to provider workspace", "প্রোভাইডার কাজের অংশে যান")}
      </a>

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-border-subtle bg-subtle transition-[width] duration-150 lg:flex",
          collapsed ? "w-[74px]" : "w-64",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border-subtle px-4">
          <Link href="/" aria-label="Nearfix home">
            <NearfixLogo size="sm" showMarkOnly={collapsed} />
          </Link>
          <IconButton
            aria-label={
              collapsed
                ? pick("Expand sidebar", "সাইডবার বড় করুন")
                : pick("Collapse sidebar", "সাইডবার ছোট করুন")
            }
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed((prev) => !prev)}
          >
            <SidebarSimple size={17} aria-hidden={true} />
          </IconButton>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          {renderNavLinks(collapsed)}
        </div>

        {!collapsed ? (
          <div className="border-t border-border-subtle p-4 text-xs">
            <p className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.07em] text-role-provider-fg">
              <Wrench size={11} aria-hidden={true} />
              <span>{pick("Sylhet Provider", "সিলেট প্রোভাইডার")}</span>
            </p>
            <p className="mt-1 font-semibold text-fg-primary">{profile.name}</p>
            <p className="font-mono text-[11px] text-fg-muted">
              {profile.badgeCode} ·{" "}
              {pick(profile.dispatchHub, profile.dispatchHubBn)}
            </p>
          </div>
        ) : null}
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-border-subtle bg-canvas/95 px-4 backdrop-blur-sm sm:gap-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {/* Mobile Full Menu Drawer Trigger */}
            <div className="lg:hidden">
              <Drawer>
                <DrawerTrigger asChild>
                  <IconButton
                    aria-label={pick(
                      "Open provider menu",
                      "প্রোভাইডার মেনু খুলুন",
                    )}
                    variant="outline"
                    size="md"
                  >
                    <List size={20} aria-hidden={true} />
                  </IconButton>
                </DrawerTrigger>
                <DrawerContent side="left">
                  <DrawerHeader>
                    <DrawerTitle>
                      <div className="flex items-center gap-2">
                        <NearfixLogo size="sm" />
                        <span className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-role-provider-border bg-role-provider-bg px-2 py-0.5 text-xs font-semibold text-role-provider-fg">
                          {pick("Provider", "প্রোভাইডার")}
                        </span>
                      </div>
                    </DrawerTitle>
                  </DrawerHeader>
                  <DrawerBody className="space-y-4">
                      <div className="rounded-[var(--radius-md)] border border-border-subtle bg-subtle/60 p-3 text-xs">
                        <p className="font-semibold text-fg-primary">
                          {profile.name}
                        </p>
                        <p className="font-mono text-fg-muted">
                          {profile.badgeCode} ·{" "}
                          {pick(profile.tradeTitle, profile.tradeTitleBn)}
                        </p>
                        <p className="mt-0.5 text-fg-secondary">
                          {pick(profile.dispatchHub, profile.dispatchHubBn)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border-subtle px-3 py-2 text-xs">
                        <span className="font-medium text-fg-secondary">
                          {pick("Language", "ভাষা")}
                        </span>
                        <LanguageSwitcher />
                      </div>
                    {renderNavLinks(false, true)}
                    <div className="border-t border-border-subtle pt-4">
                      <DrawerClose asChild>
                        <Link
                          href="/"
                          className="block rounded-[var(--radius-md)] px-3 py-2 text-xs font-medium text-fg-muted hover:bg-subtle hover:text-fg-primary"
                        >
                          {pick(
                            "Return to Nearfix public site",
                            "Nearfix মূল সাইটে ফিরুন",
                          )}
                        </Link>
                      </DrawerClose>
                    </div>
                  </DrawerBody>
                </DrawerContent>
              </Drawer>
            </div>

            <div className="hidden min-w-0 sm:block">
              <Breadcrumbs items={breadcrumbs} />
            </div>
            <div className="flex min-w-0 items-center gap-1.5 sm:hidden">
              <NearfixLogo size="sm" showMarkOnly />
              <span className="truncate font-display text-sm font-semibold text-fg-primary">
                {pick("Provider", "প্রোভাইডার")}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <DemoRoleSwitcher currentRole="provider" />
            <DemoNotificationBell
              role="provider"
              allHref="/provider/notifications"
            />
            {/* Large-target On-Duty Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={profile.onDuty}
              onClick={() => {
                toggleOnDuty();
                toast({
                  title: profile.onDuty
                    ? pick(
                        "Switched to Off Duty (Demo)",
                        "অফ ডিউটি চালু হয়েছে (ডেমো)",
                      )
                    : pick(
                        "On Duty — Ready for Sylhet requests (Demo)",
                        "অন ডিউটি — সিলেট কাজের অনুরোধের জন্য প্রস্তুত (ডেমো)",
                      ),
                  variant: profile.onDuty ? "warning" : "success",
                });
              }}
              className={cn(
                "inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] border px-3 text-xs font-semibold transition-colors duration-150",
                profile.onDuty
                  ? "border-success-border bg-success-bg text-success-fg"
                  : "border-border-default bg-subtle text-fg-secondary",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 rounded-full",
                  profile.onDuty ? "bg-success-solid" : "bg-fg-muted",
                )}
              />
              <span>
                {profile.onDuty
                  ? pick("On Duty", "অন ডিউটি")
                  : pick("Off Duty", "অফ ডিউটি")}
              </span>
            </button>

            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <ThemeSwitcher variant="compact" />
          </div>
        </header>

        {/* Bottom padding clears mobile bottom navigation bar */}
        <main
          id="provider-main"
          className="mx-auto w-full max-w-[1180px] flex-1 px-4 pt-5 pb-24 sm:px-6 lg:px-8 lg:py-8"
        >
          {children}
        </main>
      </div>

      {/* Mobile Field Bottom Navigation Bar (Large 56px Thumb Targets) */}
      <nav
        aria-label={pick(
          "Quick provider navigation",
          "দ্রুত প্রোভাইডার নেভিগেশন",
        )}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border-default bg-surface/95 backdrop-blur-sm lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {MOBILE_BOTTOM_NAV.map(
            ({
              label,
              labelBn,
              shortLabel,
              shortLabelBn,
              href,
              Icon,
              badgeType,
            }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);
              const count = getBadgeCount(badgeType);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors duration-150",
                      isActive
                        ? "text-brand-ink"
                        : "text-fg-muted hover:text-fg-primary",
                    )}
                  >
                    <span className="relative">
                      <Icon size={20} aria-hidden={true} />
                      {count > 0 ? (
                        <span className="absolute -top-1 -right-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 font-mono text-[10px] font-semibold text-on-brand">
                          {count}
                        </span>
                      ) : null}
                    </span>
                    <span className="truncate">
                      {pick(shortLabel ?? label, shortLabelBn ?? labelBn)}
                    </span>
                  </Link>
                </li>
              );
            },
          )}
        </ul>
      </nav>
    </div>
  );
}

export { CalendarBlank };
