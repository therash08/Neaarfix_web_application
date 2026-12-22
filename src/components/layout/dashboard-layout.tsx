"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarCheck,
  CaretDown,
  Compass,
  GearSix,
  Heart,
  House,
  Lifebuoy,
  List,
  MagnifyingGlass,
  MapPin,
  Path,
  Plus,
  Receipt,
  SidebarSimple,
  SignOut,
  Star,
} from "@phosphor-icons/react";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import {
  DemoNotificationBell,
  DemoRoleSwitcher,
} from "@/components/demo/demo-role-switcher";
import { useLanguage } from "@/components/i18n/language-provider";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  LinkButton,
  useToast,
} from "@/components/ui";
import { cn } from "@/lib/cn";

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "NF";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

interface CustomerNavItem {
  labelEn: string;
  labelBn: string;
  shortEn?: string;
  shortBn?: string;
  href: string;
  matchPrefix?: string;
  Icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  badgeType?: "upcoming" | "unread" | "favorites";
}

const CUSTOMER_NAV_ITEMS: CustomerNavItem[] = [
  {
    labelEn: "Overview",
    labelBn: "ড্যাশবোর্ড",
    shortEn: "Home",
    shortBn: "হোম",
    href: "/customer/dashboard",
    Icon: House,
  },
  {
    labelEn: "Browse Services",
    labelBn: "সকল সেবা দেখুন",
    shortEn: "Services",
    shortBn: "সেবা",
    href: "/services",
    Icon: Compass,
  },
  {
    labelEn: "Search Services",
    labelBn: "সেবা খুঁজুন",
    shortEn: "Search",
    shortBn: "খুঁজুন",
    href: "/search",
    Icon: MagnifyingGlass,
  },
  {
    labelEn: "My Bookings",
    labelBn: "আমার বুকিং",
    shortEn: "Bookings",
    shortBn: "বুকিং",
    href: "/customer/bookings",
    matchPrefix: "/customer/bookings",
    Icon: CalendarCheck,
    badgeType: "upcoming",
  },
  {
    labelEn: "Booking Tracking",
    labelBn: "বুকিং ট্র্যাকিং",
    shortEn: "Track",
    shortBn: "ট্র্যাক",
    href: "/customer/tracking",
    Icon: Path,
  },
  {
    labelEn: "Saved Services",
    labelBn: "সংরক্ষিত সেবা",
    shortEn: "Saved",
    shortBn: "সংরক্ষিত",
    href: "/customer/favorites",
    Icon: Heart,
    badgeType: "favorites",
  },
  {
    labelEn: "Manage Addresses",
    labelBn: "ঠিকানা ব্যবস্থাপনা",
    href: "/customer/addresses",
    Icon: MapPin,
  },
  {
    labelEn: "Booking & Payment History",
    labelBn: "বুকিং ও পেমেন্ট ইতিহাস",
    href: "/customer/payments",
    Icon: Receipt,
  },
  {
    labelEn: "Notifications",
    labelBn: "বিজ্ঞপ্তি",
    href: "/customer/notifications",
    Icon: Bell,
    badgeType: "unread",
  },
  {
    labelEn: "Reviews",
    labelBn: "রিভিউ ও মতামত",
    href: "/customer/reviews",
    Icon: Star,
  },
  {
    labelEn: "Customer Support",
    labelBn: "কাস্টমার সাপোর্ট",
    href: "/customer/support",
    Icon: Lifebuoy,
  },
  {
    labelEn: "My Profile & Settings",
    labelBn: "প্রোফাইল ও সেটিংস",
    href: "/customer/profile",
    Icon: GearSix,
  },
];

const MOBILE_BOTTOM_TABS = [
  {
    href: "/customer/dashboard",
    en: "Overview",
    bn: "হোম",
    Icon: House,
    badgeType: undefined,
  },
  {
    href: "/customer/bookings",
    en: "Bookings",
    bn: "বুকিং",
    Icon: CalendarCheck,
    badgeType: "upcoming" as const,
  },
  {
    href: "/customer/tracking",
    en: "Track",
    bn: "ট্র্যাক",
    Icon: Path,
    badgeType: undefined,
  },
  {
    href: "/customer/favorites",
    en: "Favorites",
    bn: "পছন্দ",
    Icon: Heart,
    badgeType: "favorites" as const,
  },
  {
    href: "/book",
    en: "Book",
    bn: "বুক করুন",
    Icon: Plus,
    badgeType: undefined,
  },
];

function buildCustomerBreadcrumbs(
  pathname: string,
  pick: <T,>(en: T, bn: T) => T,
): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [
    { label: "Nearfix", href: "/" },
    {
      label: pick("Customer", "কাস্টমার"),
      href: pathname === "/customer/dashboard" ? undefined : "/customer/dashboard",
    },
  ];

  if (pathname === "/customer/dashboard") return base;

  const segments = pathname
    .replace(/^\/customer\/?/, "")
    .split("/")
    .filter(Boolean);

  const labelMap: Record<string, string> = {
    dashboard: pick("Dashboard", "ড্যাশবোর্ড"),
    bookings: pick("My Bookings", "আমার বুকিং"),
    tracking: pick("Booking Tracking", "বুকিং ট্র্যাকিং"),
    addresses: pick("Saved Addresses", "সংরক্ষিত ঠিকানা"),
    payments: pick("Payment History", "পেমেন্ট ইতিহাস"),
    notifications: pick("Notifications", "বিজ্ঞপ্তি"),
    favorites: pick("Favorites", "পছন্দের তালিকা"),
    reviews: pick("Reviews", "রিভিউ ও মতামত"),
    support: pick("Support", "সাপোর্ট"),
    profile: pick("Profile Settings", "প্রোফাইল সেটিংস"),
  };

  segments.forEach((seg, idx) => {
    const isLast = idx === segments.length - 1;
    const href = isLast
      ? undefined
      : `/customer/${segments.slice(0, idx + 1).join("/")}`;
    base.push({
      label: labelMap[seg] ?? decodeURIComponent(seg),
      href,
    });
  });

  return base;
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);
  const { pick } = useLanguage();
  const { toast } = useToast();
  const { profile, bookings, unreadCount, favoriteServiceIds } =
    useCustomerPortal();

  const upcomingCount = React.useMemo(
    () =>
      bookings.filter(
        (b) =>
          b.status === "requested" ||
          b.status === "assigned" ||
          b.status === "in-progress",
      ).length,
    [bookings],
  );

  const breadcrumbs = React.useMemo(
    () => buildCustomerBreadcrumbs(pathname, pick),
    [pathname, pick],
  );

  const getBadgeCount = (badgeType?: CustomerNavItem["badgeType"]) => {
    if (badgeType === "unread") return unreadCount;
    if (badgeType === "upcoming") return upcomingCount;
    if (badgeType === "favorites") return favoriteServiceIds.length;
    return 0;
  };

  const renderNavLinks = (isCompact: boolean, closeOnClick = false) => (
    <nav
      aria-label={pick(
        "Customer portal navigation",
        "কাস্টমার পোর্টাল নেভিগেশন",
      )}
      className="flex flex-col gap-1"
    >
      {CUSTOMER_NAV_ITEMS.map(
        ({ labelEn, labelBn, href, matchPrefix, Icon, badgeType }) => {
          const label = pick(labelEn, labelBn);
          const isActive = matchPrefix
            ? pathname === href || pathname.startsWith(`${matchPrefix}/`)
            : pathname === href;

          const badgeCount = getBadgeCount(badgeType);

          const linkEl = (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              title={isCompact ? label : undefined}
              className={cn(
                "flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors duration-150",
                isActive
                  ? "bg-surface text-brand-ink shadow-[var(--shadow-xs)]"
                  : "text-fg-secondary hover:bg-surface/70 hover:text-fg-primary",
                isCompact && "justify-center px-2",
              )}
            >
              <span className="relative shrink-0">
                <Icon size={18} aria-hidden={true} />
                {isCompact && badgeType === "unread" && badgeCount > 0 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-brand"
                  />
                ) : null}
              </span>
              {!isCompact ? (
                <>
                  <span className="flex-1 truncate">{label}</span>
                  {badgeCount > 0 ? (
                    <Badge variant={badgeType === "unread" ? "brand" : "neutral"}>
                      {badgeCount}
                    </Badge>
                  ) : null}
                </>
              ) : null}
            </Link>
          );

          return closeOnClick ? (
            <DrawerClose asChild key={href}>
              {linkEl}
            </DrawerClose>
          ) : (
            linkEl
          );
        },
      )}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-canvas text-fg-primary">
      <a
        href="#dashboard-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-on-brand"
      >
        {pick("Skip to customer portal", "কাস্টমার পোর্টালে যান")}
      </a>

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-border-subtle bg-subtle transition-[width] duration-150 lg:flex",
          collapsed ? "w-[72px]" : "w-64",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border-subtle px-4">
          <Link href="/" aria-label="Nearfix home">
            <NearfixLogo size="sm" layout="compact" showMarkOnly={collapsed} />
          </Link>
          <IconButton
            aria-label={
              collapsed
                ? pick("Expand sidebar", "সাইডবার প্রসারিত করুন")
                : pick("Collapse sidebar", "সাইডবার সংকুচিত করুন")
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
          <div className="border-t border-border-subtle p-4">
            <Link
              href="/customer/profile"
              className="flex items-center gap-2.5 rounded-[var(--radius-md)] transition-colors hover:opacity-85"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-subtle text-xs font-semibold text-brand-ink">
                {profile.avatarPreviewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatarPreviewUrl}
                    alt={profile.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  getInitials(profile.name)
                )}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-semibold text-fg-primary">
                  {profile.name}
                </span>
                <span className="block truncate text-[11px] text-fg-muted">
                  {pick("Sylhet Customer · Demo", "সিলেট কাস্টমার · ডেমো")}
                </span>
              </span>
            </Link>
          </div>
        ) : null}
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border-subtle bg-canvas/95 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {/* Mobile Sidebar Drawer */}
            <div className="lg:hidden">
              <Drawer>
                <DrawerTrigger asChild>
                  <IconButton
                    aria-label={pick(
                      "Open customer navigation",
                      "কাস্টমার মেনু খুলুন",
                    )}
                    variant="outline"
                    size="sm"
                  >
                    <List size={18} aria-hidden={true} />
                  </IconButton>
                </DrawerTrigger>
                <DrawerContent side="left">
                  <DrawerHeader>
                    <DrawerTitle>
                      <NearfixLogo size="sm" layout="compact" />
                    </DrawerTitle>
                  </DrawerHeader>
                  <DrawerBody className="space-y-5">
                    <div className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] bg-subtle px-3 py-2 text-xs sm:hidden">
                      <span className="font-medium text-fg-secondary">
                        {pick("Language", "ভাষা")}
                      </span>
                      <LanguageSwitcher />
                    </div>
                    {renderNavLinks(false, true)}
                    <div className="border-t border-border-subtle pt-4">
                      <DrawerClose asChild>
                        <LinkButton
                          href="/book"
                          size="md"
                          className="w-full"
                          leftIcon={<Plus size={15} aria-hidden={true} />}
                        >
                          {pick("Book a service", "সার্ভিস বুক করুন")}
                        </LinkButton>
                      </DrawerClose>
                    </div>
                  </DrawerBody>
                </DrawerContent>
              </Drawer>
            </div>

            <div className="hidden sm:block">
              <Breadcrumbs items={breadcrumbs} />
            </div>
            <div className="shrink-0 sm:hidden">
              <Link href="/customer/dashboard" aria-label="Nearfix Customer">
                <NearfixLogo size="sm" layout="compact" />
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LinkButton
              href="/book"
              className="hidden sm:inline-flex"
              size="sm"
              leftIcon={<Plus size={14} aria-hidden={true} />}
            >
              {pick("Book service", "সার্ভিস বুক করুন")}
            </LinkButton>

            <DemoRoleSwitcher currentRole="customer" />
            <DemoNotificationBell
              role="customer"
              allHref="/customer/notifications"
            />
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <ThemeSwitcher variant="compact" />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label={pick("Customer account menu", "অ্যাকাউন্ট মেনু")}
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-border-subtle bg-surface px-2.5 text-sm font-medium text-fg-primary transition-colors duration-150 hover:bg-subtle"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-subtle text-[11px] font-semibold text-brand-ink">
                    {profile.avatarPreviewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={profile.avatarPreviewUrl}
                        alt={profile.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      getInitials(profile.name)
                    )}
                  </span>
                  <span className="hidden max-w-[140px] truncate sm:inline">
                    {profile.name}
                  </span>
                  <CaretDown
                    size={14}
                    className="text-fg-muted"
                    aria-hidden={true}
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-fg-primary">
                      {profile.name}
                    </span>
                    <span className="text-xs font-normal text-fg-muted">
                      {profile.email}
                    </span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/customer/profile">
                    {pick("Profile settings", "প্রোফাইল সেটিংস")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/customer/addresses">
                    {pick("Saved addresses", "সংরক্ষিত ঠিকানা")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/customer/favorites">
                    {pick("Favorites", "পছন্দের তালিকা")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/">
                    {pick("Return to public site", "হোমপেজে ফিরুন")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  destructive
                  onSelect={() =>
                    toast({
                      title: pick(
                        "Simulated sign out",
                        "সিমুলেটেড সাইন আউট",
                      ),
                      description: pick(
                        "No live auth session exists in this frontend prototype.",
                        "এই ফ্রন্টএন্ড প্রোটোটাইপে কোনো লাইভ সেশন নেই।",
                      ),
                      variant: "info",
                    })
                  }
                >
                  <SignOut size={15} aria-hidden={true} />
                  <span>{pick("Sign out (demo)", "সাইন আউট (ডেমো)")}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main
          id="dashboard-main"
          className="mx-auto w-full max-w-[1200px] flex-1 px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:py-8"
        >
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label={pick("Quick customer navigation", "মোবাইল নেভিগেশন")}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border-default bg-surface/95 backdrop-blur-sm lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {MOBILE_BOTTOM_TABS.map(({ href, en, bn, Icon, badgeType }) => {
            const isActive =
              href === "/customer/dashboard"
                ? pathname === "/customer/dashboard"
                : pathname === href || pathname.startsWith(`${href}/`);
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
                  <span className="truncate">{pick(en, bn)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
