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
  items: AdminNavItem[];
}

const ADMIN_NAV_GROUPS: AdminNavGroup[] = [
  {
    groupLabel: "Operations",
    items: [
      { label: "Overview", href: "/admin/dashboard", Icon: ChartBar },
      { label: "Bookings", href: "/admin/bookings", Icon: CalendarCheck },
      {
        label: "Technician Assignment",
        href: "/admin/dispatch",
        Icon: UserCheck,
        badgeKey: "unassigned",
      },
    ],
  },
  {
    groupLabel: "People & Verification",
    items: [
      { label: "Customers", href: "/admin/customers", Icon: Users },
      { label: "Providers", href: "/admin/technicians", Icon: Wrench },
      {
        label: "Provider Verification",
        href: "/admin/verification",
        Icon: ShieldCheck,
        badgeKey: "verification",
      },
    ],
  },
  {
    groupLabel: "Catalog & Sylhet Areas",
    items: [
      { label: "Service Categories", href: "/admin/categories", Icon: SquaresFour },
      { label: "Services", href: "/admin/services", Icon: Tag },
      { label: "Sylhet Service Areas", href: "/admin/areas", Icon: MapPin },
    ],
  },
  {
    groupLabel: "Finance & Revenue",
    items: [
      { label: "Payments & Refunds", href: "/admin/payments", Icon: CreditCard },
      { label: "Commissions", href: "/admin/commissions", Icon: Percent },
    ],
  },
  {
    groupLabel: "Quality & Support",
    items: [
      { label: "Reviews & Moderation", href: "/admin/reviews", Icon: Star },
      {
        label: "Customer Complaints",
        href: "/admin/complaints",
        Icon: WarningOctagon,
        badgeKey: "complaints",
      },
      {
        label: "Support Tickets",
        href: "/admin/support",
        Icon: Lifebuoy,
        badgeKey: "disputes",
      },
    ],
  },
  {
    groupLabel: "Platform & Governance",
    items: [
      { label: "Website Content", href: "/admin/content", Icon: Article },
      {
        label: "Notifications",
        href: "/admin/notifications",
        Icon: Bell,
        badgeKey: "notifications",
      },
      { label: "Platform Settings", href: "/admin/settings", Icon: GearSix },
      { label: "Audit Logs", href: "/admin/audit-log", Icon: ClockCounterClockwise },
    ],
  },
];

const ROUTE_LABELS: Record<string, string> = {
  dashboard: "Overview",
  bookings: "Bookings",
  dispatch: "Technician Assignment",
  customers: "Customers",
  technicians: "Providers",
  verification: "Provider Verification",
  categories: "Service Categories",
  services: "Services & Pricing",
  areas: "Sylhet Service Areas",
  payments: "Payments & Refunds",
  commissions: "Commission Management",
  reviews: "Reviews & Moderation",
  complaints: "Customer Complaints",
  support: "Support Tickets",
  content: "Website Content",
  notifications: "Notifications",
  settings: "Platform Settings",
  "audit-log": "Audit Logs",
};

function buildAdminBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const isDashboard = pathname === "/admin" || pathname === "/admin/dashboard";
  const base: BreadcrumbItem[] = [
    { label: "Nearfix", href: "/" },
    {
      label: "Admin Ops",
      href: isDashboard ? undefined : "/admin/dashboard",
    },
  ];
  if (isDashboard) return base;

  const seg = pathname.replace(/^\/admin\/?/, "").split("/")[0];
  if (seg) {
    base.push({ label: ROUTE_LABELS[seg] ?? seg });
  }
  return base;
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);
  const {
    unassignedCount,
    pendingVerificationCount,
    openComplaintCount,
    openDisputeCount,
    unreadAdminNotificationCount,
  } = useAdminPortal();

  const breadcrumbs = React.useMemo(
    () => buildAdminBreadcrumbs(pathname),
    [pathname],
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
    <nav aria-label="Admin operations navigation" className="space-y-5">
      {ADMIN_NAV_GROUPS.map((group) => (
        <div key={group.groupLabel}>
          {!isCompact ? (
            <p className="mb-1.5 px-3 text-[11px] font-semibold tracking-wider text-fg-muted uppercase">
              {group.groupLabel}
            </p>
          ) : (
            <div className="mx-2 my-2 h-px bg-border-subtle" aria-hidden="true" />
          )}
          <div className="flex flex-col gap-0.5">
            {group.items.map(({ label, href, Icon, badgeKey }) => {
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);
              const count = getBadgeCount(badgeKey);

              const link = (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  title={isCompact ? label : undefined}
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
                      <span className="flex-1 truncate">{label}</span>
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
            <Badge variant="neutral" className="hidden xl:inline-flex">
              Demo Operations
            </Badge>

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
