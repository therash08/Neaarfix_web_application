"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarCheck,
  ChevronDown,
  Compass,
  Heart,
  Home,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  MapPin,
  Menu,
  PanelLeft,
  Plus,
  Receipt,
  Settings,
  Star,
  UserRound,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
import { useCustomerPortal } from "@/components/dashboard/customer-portal-context";
import { useDemoMarketplace } from "@/components/demo/demo-marketplace-provider";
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
import { DEMO_CUSTOMER_PRIMARY_ID } from "@/lib/demo-marketplace";
import { cn } from "@/lib/cn";

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "NF";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

type NavBadgeType = "active" | "unread" | "favorites";

interface CustomerNavItem {
  labelEn: string;
  labelBn: string;
  href: string;
  matchPrefix?: string;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  badgeType?: NavBadgeType;
}

interface CustomerNavGroup {
  id: string;
  headingEn: string;
  headingBn: string;
  items: CustomerNavItem[];
}

const CUSTOMER_NAV_GROUPS: CustomerNavGroup[] = [
  {
    id: "main",
    headingEn: "Main Menu",
    headingBn: "প্রধান মেনু",
    items: [
      {
        labelEn: "Dashboard",
        labelBn: "ড্যাশবোর্ড",
        href: "/customer/dashboard",
        Icon: LayoutDashboard,
      },
      {
        labelEn: "Explore Services",
        labelBn: "সকল সেবা দেখুন",
        href: "/services",
        matchPrefix: "/services",
        Icon: Compass,
      },
      {
        labelEn: "My Bookings",
        labelBn: "আমার বুকিং",
        href: "/customer/bookings",
        matchPrefix: "/customer/bookings",
        Icon: CalendarCheck,
        badgeType: "active",
      },
      {
        labelEn: "Saved Services",
        labelBn: "সংরক্ষিত সেবা",
        href: "/customer/favorites",
        Icon: Heart,
        badgeType: "favorites",
      },
    ],
  },
  {
    id: "account",
    headingEn: "Account",
    headingBn: "অ্যাকাউন্ট",
    items: [
      {
        labelEn: "My Addresses",
        labelBn: "আমার ঠিকানা",
        href: "/customer/addresses",
        Icon: MapPin,
      },
      {
        labelEn: "Payment History",
        labelBn: "পেমেন্ট ইতিহাস",
        href: "/customer/payments",
        Icon: Receipt,
      },
      {
        labelEn: "Reviews",
        labelBn: "রিভিউ ও মতামত",
        href: "/customer/reviews",
        Icon: Star,
      },
      {
        labelEn: "Notifications",
        labelBn: "বিজ্ঞপ্তি",
        href: "/customer/notifications",
        Icon: Bell,
        badgeType: "unread",
      },
      {
        labelEn: "Profile & Settings",
        labelBn: "প্রোফাইল ও সেটিংস",
        href: "/customer/profile",
        Icon: Settings,
      },
    ],
  },
  {
    id: "help",
    headingEn: "Help",
    headingBn: "সহায়তা",
    items: [
      {
        labelEn: "Customer Support",
        labelBn: "কাস্টমার সাপোর্ট",
        href: "/customer/support",
        Icon: LifeBuoy,
      },
    ],
  },
];

const MOBILE_BOTTOM_TABS = [
  {
    href: "/customer/dashboard",
    en: "Home",
    bn: "হোম",
    Icon: Home,
    badgeType: undefined as NavBadgeType | undefined,
  },
  {
    href: "/services",
    en: "Services",
    bn: "সেবা",
    Icon: Compass,
    badgeType: undefined as NavBadgeType | undefined,
  },
  {
    href: "/customer/bookings",
    en: "Bookings",
    bn: "বুকিং",
    Icon: CalendarCheck,
    badgeType: "active" as const,
  },
  {
    href: "/customer/favorites",
    en: "Saved",
    bn: "সংরক্ষিত",
    Icon: Heart,
    badgeType: "favorites" as const,
  },
  {
    href: "/customer/profile",
    en: "Profile",
    bn: "প্রোফাইল",
    Icon: UserRound,
    badgeType: undefined as NavBadgeType | undefined,
  },
];

function buildCustomerBreadcrumbs(
  pathname: string,
  pick: <T,>(en: T, bn: T) => T,
): BreadcrumbItem[] {
  const base: BreadcrumbItem[] = [
    { label: "NearFix", href: "/" },
    {
      label: pick("Dashboard", "ড্যাশবোর্ড"),
      href:
        pathname === "/customer/dashboard" ? undefined : "/customer/dashboard",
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
    addresses: pick("My Addresses", "আমার ঠিকানা"),
    payments: pick("Payment History", "পেমেন্ট ইতিহাস"),
    notifications: pick("Notifications", "বিজ্ঞপ্তি"),
    favorites: pick("Saved Services", "সংরক্ষিত সেবা"),
    reviews: pick("Reviews", "রিভিউ ও মতামত"),
    support: pick("Customer Support", "কাস্টমার সাপোর্ট"),
    profile: pick("Profile & Settings", "প্রোফাইল ও সেটিংস"),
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
  const { user, logout } = useAuth();
  const { profile, unreadCount } = useCustomerPortal();
  const { state: marketplace } = useDemoMarketplace();

  const activeCustomerId = user?.id ?? DEMO_CUSTOMER_PRIMARY_ID;
  const displayName = user?.fullName || profile.name;
  const displayEmail = user?.email || profile.email;

  const activeBookingCount = React.useMemo(
    () =>
      marketplace.bookings.filter(
        (b) =>
          (b.customerId === activeCustomerId ||
            (activeCustomerId === DEMO_CUSTOMER_PRIMARY_ID && !b.customerId)) &&
          (b.status === "Requested" ||
            b.status === "Quote Requested" ||
            b.status === "Confirmed" ||
            b.status === "In Progress"),
      ).length,
    [marketplace.bookings, activeCustomerId],
  );

  const sharedUnreadCount = React.useMemo(
    () =>
      marketplace.notifications.filter(
        (n) =>
          n.audienceRole === "customer" &&
          !n.read &&
          (!n.targetUserId || n.targetUserId === activeCustomerId),
      ).length,
    [marketplace.notifications, activeCustomerId],
  );

  const favoritesCount = marketplace.favoriteServiceIds.length;
  const effectiveUnreadCount = sharedUnreadCount || unreadCount;

  const breadcrumbs = React.useMemo(
    () => buildCustomerBreadcrumbs(pathname, pick),
    [pathname, pick],
  );

  const getBadgeCount = (badgeType?: NavBadgeType) => {
    if (badgeType === "unread") return effectiveUnreadCount;
    if (badgeType === "active") return activeBookingCount;
    if (badgeType === "favorites") return favoritesCount;
    return 0;
  };

  const handleLogout = async () => {
    toast({
      title: pick("Signing out", "সাইন আউট করা হচ্ছে"),
      description: pick(
        "Your local demo bookings stay saved in this browser.",
        "আপনার ডেমো বুকিংগুলো এই ব্রাউজারে সংরক্ষিত থাকবে।",
      ),
      variant: "info",
    });
    await logout("/login/customer");
  };

  const renderNavGroups = (isCompact: boolean, closeOnClick = false) => (
    <nav
      aria-label={pick(
        "Customer portal navigation",
        "কাস্টমার পোর্টাল নেভিগেশন",
      )}
      className="flex flex-col gap-5"
    >
      {CUSTOMER_NAV_GROUPS.map((group) => (
        <div key={group.id} className="space-y-1">
          {!isCompact ? (
            <p className="px-3 pb-1 text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#64748B] dark:text-fg-muted">
              {pick(group.headingEn, group.headingBn)}
            </p>
          ) : null}

          {group.items.map(
            ({ labelEn, labelBn, href, matchPrefix, Icon, badgeType }) => {
              const label = pick(labelEn, labelBn);
              const isActive = matchPrefix
                ? pathname === href || pathname.startsWith(`${matchPrefix}/`)
                : pathname === href ||
                  (href === "/customer/bookings" &&
                    pathname === "/customer/tracking");

              const badgeCount = getBadgeCount(badgeType);

              const linkEl = (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  title={isCompact ? label : undefined}
                  className={cn(
                    "group flex items-center gap-3 rounded-[12px] px-3 py-2.5 text-[13.5px] font-medium transition-all duration-150 motion-reduce:transition-none",
                    isActive
                      ? "bg-[#EFF6FF] font-semibold text-[#2563EB] shadow-[0_1px_2px_rgba(37,99,235,0.08)] dark:bg-brand-wash dark:text-brand-ink"
                      : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-fg-secondary dark:hover:bg-muted dark:hover:text-fg-primary",
                    isCompact && "justify-center px-2",
                  )}
                >
                  <span className="relative shrink-0">
                    <Icon
                      className={cn(
                        "h-[18px] w-[18px] transition-colors",
                        isActive
                          ? "text-[#2563EB] dark:text-brand-ink"
                          : "text-[#64748B] group-hover:text-[#0F172A] dark:text-fg-muted dark:group-hover:text-fg-primary",
                      )}
                      aria-hidden={true}
                    />
                    {isCompact && badgeCount > 0 ? (
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-[#2563EB]"
                      />
                    ) : null}
                  </span>
                  {!isCompact ? (
                    <>
                      <span className="flex-1 truncate">{label}</span>
                      {badgeCount > 0 ? (
                        <Badge
                          variant={
                            badgeType === "unread" || isActive
                              ? "brand"
                              : "neutral"
                          }
                        >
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

          {group.id === "help" ? (
            <button
              type="button"
              onClick={handleLogout}
              title={isCompact ? pick("Logout", "লগআউট") : undefined}
              className={cn(
                "flex w-full cursor-pointer items-center gap-3 rounded-[12px] px-3 py-2.5 text-[13.5px] font-medium text-rose-600 transition-colors duration-150 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/35",
                isCompact && "justify-center px-2",
              )}
            >
              <LogOut className="h-[18px] w-[18px] shrink-0" aria-hidden={true} />
              {!isCompact ? (
                <span className="flex-1 truncate text-left">
                  {pick("Logout", "লগআউট")}
                </span>
              ) : null}
            </button>
          ) : null}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-canvas dark:text-fg-primary">
      <a
        href="#dashboard-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[10px] focus:bg-[#2563EB] focus:px-3.5 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {pick("Skip to customer portal", "কাস্টমার পোর্টালে যান")}
      </a>

      {/* Desktop Collapsible Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-slate-200/80 bg-white transition-[width] duration-200 motion-reduce:transition-none dark:border-border-subtle dark:bg-nav lg:flex",
          collapsed ? "w-[76px]" : "w-[260px]",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200/80 px-4 dark:border-border-subtle">
          <Link
            href="/"
            aria-label={pick("NearFix home", "NearFix হোম")}
            className="min-w-0"
          >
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
            <PanelLeft className="h-[18px] w-[18px]" aria-hidden={true} />
          </IconButton>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4">
          {renderNavGroups(collapsed)}
        </div>

        {!collapsed ? (
          <div className="border-t border-slate-200/80 p-3.5 dark:border-border-subtle">
            <Link
              href="/customer/profile"
              className="flex items-center gap-3 rounded-[14px] bg-[#F8FAFC] p-2.5 transition-colors hover:bg-[#EFF6FF] dark:bg-surface dark:hover:bg-muted"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#2563EB]/12 text-xs font-bold text-[#2563EB] dark:bg-brand-wash dark:text-brand-ink">
                {profile.avatarPreviewUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatarPreviewUrl}
                    alt={displayName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  getInitials(displayName)
                )}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-semibold text-[#0F172A] dark:text-fg-primary">
                  {displayName}
                </span>
                <span className="block truncate text-[11px] text-[#64748B] dark:text-fg-muted">
                  {pick("Sylhet Customer · Demo", "সিলেট কাস্টমার · ডেমো")}
                </span>
              </span>
            </Link>
          </div>
        ) : null}
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-sm dark:border-border-subtle dark:bg-nav/95 sm:px-6">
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
                    <Menu className="h-[18px] w-[18px]" aria-hidden={true} />
                  </IconButton>
                </DrawerTrigger>
                <DrawerContent side="left">
                  <DrawerHeader>
                    <DrawerTitle>
                      <NearfixLogo size="sm" layout="compact" />
                    </DrawerTitle>
                  </DrawerHeader>
                  <DrawerBody className="space-y-5">
                    <div className="flex items-center justify-between gap-2 rounded-[12px] bg-[#F8FAFC] px-3 py-2 text-xs dark:bg-subtle sm:hidden">
                      <span className="font-medium text-[#64748B] dark:text-fg-secondary">
                        {pick("Language", "ভাষা")}
                      </span>
                      <LanguageSwitcher />
                    </div>
                    {renderNavGroups(false, true)}
                    <div className="border-t border-border-subtle pt-4">
                      <DrawerClose asChild>
                        <LinkButton
                          href="/book"
                          size="md"
                          className="w-full rounded-[12px] bg-[#2563EB] hover:bg-[#1E40AF]"
                          leftIcon={<Plus className="h-4 w-4" aria-hidden={true} />}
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
              <Link href="/customer/dashboard" aria-label="NearFix Customer">
                <NearfixLogo size="sm" layout="compact" />
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LinkButton
              href="/book"
              className="hidden rounded-[12px] bg-[#2563EB] hover:bg-[#1E40AF] sm:inline-flex"
              size="sm"
              leftIcon={<Plus className="h-4 w-4" aria-hidden={true} />}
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
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[12px] border border-slate-200 bg-white px-2.5 text-sm font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] dark:border-border-subtle dark:bg-surface dark:text-fg-primary dark:hover:bg-subtle"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#EFF6FF] text-[11px] font-bold text-[#2563EB] dark:bg-brand-wash dark:text-brand-ink">
                    {profile.avatarPreviewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={profile.avatarPreviewUrl}
                        alt={displayName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      getInitials(displayName)
                    )}
                  </span>
                  <span className="hidden max-w-[132px] truncate sm:inline">
                    {displayName}
                  </span>
                  <ChevronDown
                    className="h-3.5 w-3.5 text-[#64748B] dark:text-fg-muted"
                    aria-hidden={true}
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-fg-primary">
                      {displayName}
                    </span>
                    <span className="text-xs font-normal text-fg-muted">
                      {displayEmail}
                    </span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/customer/profile">
                    {pick("Profile & settings", "প্রোফাইল ও সেটিংস")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/customer/addresses">
                    {pick("My addresses", "আমার ঠিকানা")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/customer/favorites">
                    {pick("Saved services", "সংরক্ষিত সেবা")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/">
                    {pick("Return to public site", "হোমপেজে ফিরুন")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem destructive onSelect={handleLogout}>
                  <LogOut className="h-4 w-4" aria-hidden={true} />
                  <span>{pick("Logout", "লগআউট")}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main
          id="dashboard-main"
          className="mx-auto w-full max-w-[1360px] flex-1 px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:py-8"
        >
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation (Home, Services, Bookings, Saved, Profile) */}
      <nav
        aria-label={pick("Quick customer navigation", "মোবাইল নেভিগেশন")}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200/90 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm dark:border-border-default dark:bg-nav/95 lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {MOBILE_BOTTOM_TABS.map(({ href, en, bn, Icon, badgeType }) => {
            const isActive =
              href === "/customer/dashboard"
                ? pathname === "/customer/dashboard"
                : pathname === href ||
                  pathname.startsWith(`${href}/`) ||
                  (href === "/customer/bookings" &&
                    pathname === "/customer/tracking");
            const count = getBadgeCount(badgeType);

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative flex h-[60px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors duration-150",
                    isActive
                      ? "font-semibold text-[#2563EB] dark:text-brand-ink"
                      : "text-[#64748B] hover:text-[#0F172A] dark:text-fg-muted dark:hover:text-fg-primary",
                  )}
                >
                  <span className="relative">
                    <Icon className="h-5 w-5" aria-hidden={true} />
                    {count > 0 ? (
                      <span className="absolute -top-1 -right-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#2563EB] px-1 font-mono text-[10px] font-bold text-white">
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
