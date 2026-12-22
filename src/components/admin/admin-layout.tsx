"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Article,
  Bell,
  CalendarCheck,
  CaretDown,
  ChartBar,
  ClipboardText,
  ClockCounterClockwise,
  CreditCard,
  GearSix,
  Lifebuoy,
  List,
  MapPin,
  Percent,
  ShieldCheck,
  SidebarSimple,
  SquaresFour,
  Star,
  Tag,
  UserCheck,
  Users,
  WarningOctagon,
  Wrench,
} from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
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
} from "@/components/ui";
import { useAdminPortal } from "./admin-portal-context";

interface AdminNavItem {
  label: string;
  labelBn: string;
  href: string;
  Icon: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
  badgeKey?:
    | "unassigned"
    | "verification"
    | "complaints"
    | "disputes"
    | "notifications";
}

interface AdminNavGroup {
  groupLabel: string;
  groupLabelBn: string;
  items: AdminNavItem[];
}

const ADMIN_NAV_GROUPS: AdminNavGroup[] = [
  {
    groupLabel: "Operations",
    groupLabelBn: "অপারেশনস",
    items: [
      { label: "Overview", labelBn: "সংক্ষিপ্ত বিবরণ", href: "/admin/dashboard", Icon: ChartBar },
      { label: "Manage Bookings", labelBn: "বুকিং পরিচালনা", href: "/admin/bookings", Icon: CalendarCheck },
      {
        label: "Technician Assignment",
        labelBn: "সেবাদাতা নির্ধারণ",
        href: "/admin/dispatch",
        Icon: UserCheck,
        badgeKey: "unassigned",
      },
    ],
  },
  {
    groupLabel: "People & Verification",
    groupLabelBn: "ব্যবহারকারী ও যাচাইকরণ",
    items: [
      { label: "Manage Customers", labelBn: "গ্রাহক পরিচালনা", href: "/admin/customers", Icon: Users },
      { label: "Manage Providers", labelBn: "সেবাদাতা পরিচালনা", href: "/admin/technicians", Icon: Wrench },
      {
        label: "Provider Applications",
        labelBn: "সেবাদাতার আবেদনসমূহ",
        href: "/admin/providers/applications",
        Icon: ClipboardText,
      },
      {
        label: "Security & Invitations",
        labelBn: "নিরাপত্তা ও আমন্ত্রণ",
        href: "/admin/security",
        Icon: ShieldCheck,
      },
      {
        label: "Provider Verification",
        labelBn: "সেবাদাতা যাচাইকরণ",
        href: "/admin/verification",
        Icon: ShieldCheck,
        badgeKey: "verification",
      },
    ],
  },
  {
    groupLabel: "Catalog & Sylhet Areas",
    groupLabelBn: "ক্যাটালগ ও সিলেট এলাকা",
    items: [
      { label: "Manage Categories", labelBn: "বিভাগ পরিচালনা", href: "/admin/categories", Icon: SquaresFour },
      { label: "Manage Services", labelBn: "সেবা পরিচালনা", href: "/admin/services", Icon: Tag },
      { label: "Service Enquiries", labelBn: "সেবার অনুরোধ", href: "/admin/enquiries", Icon: ClipboardText },
      { label: "Sylhet Service Areas", labelBn: "সিলেট সেবার এলাকা", href: "/admin/areas", Icon: MapPin },
    ],
  },
  {
    groupLabel: "Finance & Revenue",
    groupLabelBn: "পেমেন্ট ও কমিশন",
    items: [
      { label: "Payments", labelBn: "পেমেন্ট", href: "/admin/payments", Icon: CreditCard },
      { label: "Pricing & Commissions", labelBn: "মূল্য ও কমিশন", href: "/admin/commissions", Icon: Percent },
    ],
  },
  {
    groupLabel: "Quality & Support",
    groupLabelBn: "মান ও সহায়তা",
    items: [
      { label: "Reviews & Moderation", labelBn: "রিভিউ পরিচালনা", href: "/admin/reviews", Icon: Star },
      {
        label: "Complaints",
        labelBn: "অভিযোগ",
        href: "/admin/complaints",
        Icon: WarningOctagon,
        badgeKey: "complaints",
      },
      {
        label: "Support Tickets",
        labelBn: "সাপোর্ট টিকেট",
        href: "/admin/support",
        Icon: Lifebuoy,
        badgeKey: "disputes",
      },
    ],
  },
  {
    groupLabel: "Platform & Governance",
    groupLabelBn: "প্ল্যাটফর্ম ও সেটিংস",
    items: [
      { label: "Website Content", labelBn: "ওয়েবসাইট কনটেন্ট", href: "/admin/content", Icon: Article },
      {
        label: "Notifications",
        labelBn: "বিজ্ঞপ্তি",
        href: "/admin/notifications",
        Icon: Bell,
        badgeKey: "notifications",
      },
      { label: "Settings", labelBn: "সেটিংস", href: "/admin/settings", Icon: GearSix },
      { label: "Reports & Audit Logs", labelBn: "রিপোর্ট ও অডিট লগ", href: "/admin/audit-log", Icon: ClockCounterClockwise },
    ],
  },
];

const ROUTE_LABELS: Record<string, { en: string; bn: string }> = {
  dashboard: { en: "Overview", bn: "সংক্ষিপ্ত বিবরণ" },
  bookings: { en: "Manage Bookings", bn: "বুকিং পরিচালনা" },
  dispatch: { en: "Technician Assignment", bn: "সেবাদাতা নির্ধারণ" },
  customers: { en: "Manage Customers", bn: "গ্রাহক পরিচালনা" },
  technicians: { en: "Manage Providers", bn: "সেবাদাতা পরিচালনা" },
  verification: { en: "Provider Verification", bn: "সেবাদাতা যাচাইকরণ" },
  categories: { en: "Manage Categories", bn: "বিভাগ পরিচালনা" },
  services: { en: "Manage Services", bn: "সেবা পরিচালনা" },
  enquiries: { en: "Service Enquiries", bn: "সেবার অনুরোধ" },
  areas: { en: "Sylhet Service Areas", bn: "সিলেট সেবার এলাকা" },
  payments: { en: "Payments", bn: "পেমেন্ট" },
  commissions: { en: "Commissions", bn: "কমিশন" },
  reviews: { en: "Reviews & Moderation", bn: "রিভিউ পরিচালনা" },
  complaints: { en: "Complaints", bn: "অভিযোগ" },
  support: { en: "Support Tickets", bn: "সাপোর্ট টিকেট" },
  content: { en: "Website Content", bn: "ওয়েবসাইট কনটেন্ট" },
  notifications: { en: "Notifications", bn: "বিজ্ঞপ্তি" },
  settings: { en: "Settings", bn: "সেটিংস" },
  "audit-log": { en: "Audit Logs", bn: "অডিট লগ" },
};

function buildAdminBreadcrumbs(
  pathname: string,
  pick: <T,>(en: T, bn: T) => T,
): BreadcrumbItem[] {
  const isDashboard = pathname === "/admin" || pathname === "/admin/dashboard";
  const base: BreadcrumbItem[] = [
    { label: "NearFix", href: "/" },
    {
      label: pick("Admin Ops", "অ্যাডমিন প্যানেল"),
      href: isDashboard ? undefined : "/admin/dashboard",
    },
  ];
  if (isDashboard) return base;

  const seg = pathname.replace(/^\/admin\/?/, "").split("/")[0];
  if (seg) {
    const entry = ROUTE_LABELS[seg];
    base.push({ label: entry ? pick(entry.en, entry.bn) : seg });
  }
  return base;
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { pick } = useLanguage();
  const [collapsed, setCollapsed] = React.useState(false);
  const {
    unassignedCount,
    pendingVerificationCount,
    openComplaintCount,
    openDisputeCount,
    unreadAdminNotificationCount,
  } = useAdminPortal();

  const breadcrumbs = React.useMemo(
    () => buildAdminBreadcrumbs(pathname, pick),
    [pathname, pick],
  );

  const getBadgeCount = (key?: AdminNavItem["badgeKey"]) => {
    if (key === "unassigned") return unassignedCount;
    if (key === "verification") return pendingVerificationCount;
    if (key === "complaints") return openComplaintCount;
    if (key === "disputes") return openDisputeCount;
    if (key === "notifications") return unreadAdminNotificationCount;
    return 0;
  };

  const renderNavGroups = (isCompact: boolean, closeOnClick = false) => (
    <nav aria-label={pick("Admin operations navigation", "অ্যাডমিন নেভিগেশন")} className="space-y-5">
      {ADMIN_NAV_GROUPS.map((group) => (
        <div key={group.groupLabel}>
          {!isCompact ? (
            <p className="mb-1.5 px-3 text-[11px] font-semibold tracking-wider text-fg-muted uppercase">
              {pick(group.groupLabel, group.groupLabelBn)}
            </p>
          ) : (
            <div className="mx-2 my-2 h-px bg-border-subtle" aria-hidden="true" />
          )}
          <div className="flex flex-col gap-0.5">
            {group.items.map(({ label, labelBn, href, Icon, badgeKey }) => {
              const displayLabel = pick(label, labelBn);
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);
              const count = getBadgeCount(badgeKey);

              const link = (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  title={isCompact ? displayLabel : undefined}
                  className={cn(
                    "flex min-h-[38px] items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-1.5 text-sm font-medium transition-colors duration-150",
                    isActive
                      ? "bg-surface text-brand-ink shadow-[var(--shadow-xs)]"
                      : "text-fg-secondary hover:bg-surface/70 hover:text-fg-primary",
                    isCompact && "justify-center px-2 py-2",
                  )}
                >
                  <span className="relative shrink-0">
                    <Icon size={17} aria-hidden={true} />
                    {isCompact && count > 0 ? (
                      <span
                        aria-hidden="true"
                        className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-warning-solid"
                      />
                    ) : null}
                  </span>
                  {!isCompact ? (
                    <>
                      <span className="flex-1 truncate">{displayLabel}</span>
                      {count > 0 ? (
                        <Badge
                          variant={
                            badgeKey === "unassigned" ||
                            badgeKey === "complaints" ||
                            badgeKey === "disputes"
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
        </div>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-canvas text-fg-primary">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-on-brand"
      >
        Skip to admin console
      </a>

      {/* Collapsible Desktop Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-border-subtle bg-subtle transition-[width] duration-150 lg:flex",
          collapsed ? "w-[68px]" : "w-64",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border-subtle px-4">
          <Link href="/admin/dashboard" aria-label="Nearfix Admin Operations">
            <div className="flex items-center gap-2">
              <NearfixLogo size="sm" showMarkOnly={collapsed} />
              {!collapsed ? (
                <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-role-admin-border bg-role-admin-bg px-1.5 py-0.5 text-[11px] font-semibold text-role-admin-fg">
                  Ops
                </span>
              ) : null}
            </div>
          </Link>
          <IconButton
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed((prev) => !prev)}
          >
            <SidebarSimple size={17} aria-hidden={true} />
          </IconButton>
        </div>

        <div className="flex-1 overflow-y-auto px-2.5 py-4">
          {renderNavGroups(collapsed)}
        </div>

        {!collapsed ? (
          <div className="border-t border-border-subtle p-3.5 text-xs">
            <p className="font-semibold text-fg-primary">Arif Chowdhury</p>
            <p className="text-[11px] text-fg-muted">
              Sylhet Ops Lead · Demo Mode
            </p>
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
                    aria-label="Open admin navigation"
                    variant="outline"
                    size="sm"
                  >
                    <List size={18} aria-hidden={true} />
                  </IconButton>
                </DrawerTrigger>
                <DrawerContent side="left">
                  <DrawerHeader>
                    <DrawerTitle>
                      <div className="flex items-center gap-2">
                        <NearfixLogo size="sm" />
                        <span className="inline-flex items-center rounded-[var(--radius-sm)] border border-role-admin-border bg-role-admin-bg px-2 py-0.5 text-xs font-semibold text-role-admin-fg">
                          Ops
                        </span>
                      </div>
                    </DrawerTitle>
                  </DrawerHeader>
                  <DrawerBody>{renderNavGroups(false, true)}</DrawerBody>
                </DrawerContent>
              </Drawer>
            </div>

            <Breadcrumbs items={breadcrumbs} />
          </div>

          <div className="flex items-center gap-2">
            <DemoRoleSwitcher currentRole="admin" />
            <DemoNotificationBell role="admin" allHref="/admin/notifications" />

            <LanguageSwitcher />
            <ThemeSwitcher variant="compact" />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[var(--radius-md)] border border-border-default bg-surface px-2.5 text-xs font-medium text-fg-primary hover:bg-subtle"
                >
                  <ClipboardText
                    size={15}
                    className="text-fg-muted"
                    aria-hidden={true}
                  />
                  <span className="hidden sm:inline">Switch Surface</span>
                  <CaretDown
                    size={13}
                    className="text-fg-muted"
                    aria-hidden={true}
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Nearfix Portals</DropdownMenuLabel>
                <DropdownMenuItem asChild>
                  <Link href="/">Public Website</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/customer/dashboard">Customer Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/provider/dashboard">Provider Portal</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/admin/notifications">Admin Notifications</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/admin/audit-log">View Audit Log</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main
          id="admin-main"
          className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
