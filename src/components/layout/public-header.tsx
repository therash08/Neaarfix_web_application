"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LogOut, Menu, ShieldCheck, UserRound, Wrench } from "lucide-react";
import { AccountDropdown } from "@/components/auth/account-dropdown";
import { useAuth } from "@/components/auth/auth-provider";
import { BrandLogo } from "@/components/brand/brand-logo";
import { useLanguage } from "@/components/i18n/language-provider";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  LinkButton,
} from "@/components/ui";
import type { TranslationKey } from "@/i18n";
import { ProviderApplicationStatus, UserRole } from "@/lib/auth/types";
import { cn } from "@/lib/cn";
import { LocationSelector } from "./location-selector";

interface NavLinkDef {
  id: string;
  labelKey: TranslationKey;
  href: string;
}

const PRIMARY_NAV_ITEMS: readonly NavLinkDef[] = [
  { id: "home", labelKey: "navigation.home", href: "/" },
  { id: "services", labelKey: "navigation.services", href: "/services" },
  {
    id: "how-it-works",
    labelKey: "navigation.howItWorks",
    href: "/#how-it-works",
  },
  { id: "about", labelKey: "navigation.about", href: "/#about" },
  {
    id: "support",
    labelKey: "navigation.support",
    href: "/support",
  },
];

export function PublicHeader() {
  const pathname = usePathname();
  const { mode, t, pick } = useLanguage();
  const { user, capabilities, logout } = useAuth();
  const [activeHash, setActiveHash] = React.useState<string>("");

  React.useEffect(() => {
    const syncHash = () => {
      setActiveHash(window.location.hash || "");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  const isRouteActive = (item: NavLinkDef) => {
    if (item.id === "home") {
      return pathname === "/" && activeHash !== "#how-it-works" && activeHash !== "#about";
    }
    if (item.id === "how-it-works") {
      return pathname === "/" && activeHash === "#how-it-works";
    }
    if (item.id === "about") {
      return pathname === "/" && activeHash === "#about";
    }
    if (item.id === "services") {
      return (
        pathname === "/services" ||
        pathname.startsWith("/services/") ||
        pathname === "/search"
      );
    }
    if (item.id === "support") {
      return (
        pathname === "/contact" ||
        pathname === "/support" ||
        pathname.startsWith("/contact/") ||
        pathname.startsWith("/support/")
      );
    }
    return pathname === item.href;
  };

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("/#")) return;
    const hash = href.slice(1); // "#how-it-works" | "#about"
    if (pathname === "/") {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        event.preventDefault();
        window.history.replaceState(null, "", hash);
        setActiveHash(hash);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const dashboardHref =
    user?.role === UserRole.ADMIN
      ? "/admin/dashboard"
      : user?.role === UserRole.PROVIDER
        ? user.providerApplication?.status === ProviderApplicationStatus.APPROVED
          ? "/provider/dashboard"
          : "/provider/application-status"
        : "/customer/dashboard";

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-nav">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[6px] focus:bg-brand focus:px-3.5 focus:py-2 focus:text-sm focus:font-medium focus:text-on-brand"
      >
        {pick("Skip to main content", "মূল অংশে যান")}
      </a>

      <div className="nf-container flex h-[60px] items-center justify-between gap-3 lg:h-16">
        {/* Left: Official NearFix Logo (110px–140px compact width) */}
        <Link
          href="/"
          aria-label={pick("NearFix home", "NearFix হোম")}
          onClick={() => setActiveHash("")}
          className="inline-flex shrink-0 items-center rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <BrandLogo
            variant="compact"
            placement="navbar-mobile"
            className="max-w-[132px]"
          />
        </Link>

        {/* Center: Clean Text Navigation (Desktop lg+) */}
        <nav
          aria-label={pick("Primary navigation", "প্রধান নেভিগেশন")}
          className="hidden items-center gap-5 xl:gap-6 lg:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isRouteActive(item);
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                aria-current={active ? "page" : undefined}
                lang={mode}
                className={cn(
                  "relative inline-flex h-16 items-center text-[14px] whitespace-nowrap transition-colors duration-150",
                  mode === "bn" && "font-bangla text-[14.5px]",
                  active
                    ? "font-medium text-fg-primary"
                    : "font-normal text-fg-secondary hover:text-fg-primary",
                )}
              >
                <span>{t(item.labelKey)}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-gradient-to-r from-brand to-accent-sky transition-opacity duration-200",
                    active ? "opacity-100" : "opacity-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Compact Functional Controls (Desktop lg+) */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-2.5">
          {/* Location Selector on xl+ (1280px+); tucked inside drawer at 1024px to prevent crowding */}
          <div className="hidden xl:block">
            <LocationSelector variant="compact" />
          </div>

          <LanguageSwitcher variant="compact" />

          <div className="hidden xl:block">
            <ThemeSwitcher variant="compact" />
          </div>

          {user ? (
            <AccountDropdown />
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-[11px] bg-brand-button px-4 text-sm font-semibold text-white shadow-[0_2px_6px_rgba(23,61,101,0.16)] transition-[background-color,transform,box-shadow] duration-[180ms] hover:-translate-y-[1px] hover:bg-brand-button-hover active:scale-[0.97]",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  <span>{t("navigation.signIn")}</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-90" aria-hidden="true" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 rounded-[12px] border border-border-default bg-surface p-1.5 shadow-[var(--shadow-md)]"
              >
                {capabilities.demoMode ? (
                  <div className="mb-1 flex items-center justify-between rounded-[8px] bg-subtle px-2.5 py-1.5 text-[11px] font-medium text-fg-secondary">
                    <span lang={mode} className={cn(mode === "bn" && "font-bangla")}>
                      {t("navigation.choosePortal")}
                    </span>
                    <span className="rounded-full bg-pastel-yellow px-2 py-0.5 text-[10px] font-semibold text-[#B45309] dark:text-[#FCD34D]">
                      {t("navigation.demoModeBadge")}
                    </span>
                  </div>
                ) : null}
                <DropdownMenuItem asChild>
                  <Link
                    href="/login/customer"
                    className={cn("flex items-center gap-2.5", mode === "bn" && "font-bangla")}
                  >
                    <UserRound className="h-4 w-4 text-role-customer-fg" aria-hidden="true" />
                    <span>{t("navigation.customerLogin")}</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/login/provider"
                    className={cn("flex items-center gap-2.5", mode === "bn" && "font-bangla")}
                  >
                    <Wrench className="h-4 w-4 text-role-provider-fg" aria-hidden="true" />
                    <span>{t("navigation.providerLogin")}</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/login/admin"
                    className={cn("flex items-center gap-2.5", mode === "bn" && "font-bangla")}
                  >
                    <ShieldCheck className="h-4 w-4 text-role-admin-fg" aria-hidden="true" />
                    <span>{t("navigation.adminLogin")}</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link
                    href="/register"
                    className={cn(
                      "font-semibold text-brand",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {t("navigation.createAccount")}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* At 1024px–1279px (lg only), offer drawer trigger for Location & Theme */}
          <div className="xl:hidden">
            <MobileNavDrawer
              pathname={pathname}
              isRouteActive={isRouteActive}
              handleAnchorClick={handleAnchorClick}
              dashboardHref={dashboardHref}
              user={user}
              logout={logout}
            />
          </div>
        </div>

        {/* Mobile & Tablet Header Controls (< lg): Compact Location (sm+), Language Switcher, Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <div className="hidden sm:block">
            <LocationSelector variant="compact" />
          </div>
          <LanguageSwitcher variant="compact" />
          <MobileNavDrawer
            pathname={pathname}
            isRouteActive={isRouteActive}
            handleAnchorClick={handleAnchorClick}
            dashboardHref={dashboardHref}
            user={user}
            logout={logout}
          />
        </div>
      </div>
    </header>
  );
}

interface MobileNavDrawerProps {
  pathname: string;
  isRouteActive: (item: NavLinkDef) => boolean;
  handleAnchorClick: (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => void;
  dashboardHref: string;
  user: ReturnType<typeof useAuth>["user"];
  logout: ReturnType<typeof useAuth>["logout"];
}

function MobileNavDrawer({
  isRouteActive,
  handleAnchorClick,
  dashboardHref,
  user,
  logout,
}: MobileNavDrawerProps) {
  const { mode, t, pick } = useLanguage();

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <IconButton
          aria-label={pick("Open navigation menu", "নেভিগেশন মেনু খুলুন")}
          variant="outline"
          size="sm"
          className="h-9 w-9 rounded-[6px]"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
        </IconButton>
      </DrawerTrigger>

      <DrawerContent side="right" className="max-w-xs bg-nav">
        <DrawerHeader className="border-b border-border-subtle">
          <DrawerTitle>
            <BrandLogo variant="compact" placement="navbar-mobile" />
          </DrawerTitle>
        </DrawerHeader>

        <DrawerBody className="flex flex-col gap-5 py-4">
          {/* Clean Vertical Navigation Links */}
          <nav
            aria-label={pick("Mobile navigation", "মোবাইল নেভিগেশন")}
            className="flex flex-col gap-0.5"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isRouteActive(item);
              return (
                <DrawerClose asChild key={item.id}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    aria-current={active ? "page" : undefined}
                    lang={mode}
                    className={cn(
                      "flex min-h-11 items-center rounded-[6px] px-3 text-[15px] transition-colors duration-150",
                      mode === "bn" && "font-bangla",
                      active
                        ? "bg-muted font-medium text-brand-ink"
                        : "font-normal text-fg-primary hover:bg-muted/70",
                    )}
                  >
                    {t(item.labelKey)}
                  </Link>
                </DrawerClose>
              );
            })}
          </nav>

          {/* Selected Location */}
          <div className="border-t border-border-subtle pt-4">
            <p
              className={cn(
                "mb-2 text-xs font-medium text-fg-muted",
                mode === "bn" && "font-bangla",
              )}
            >
              {t("navigation.selectLocation")}
            </p>
            <LocationSelector variant="full" />
          </div>

          {/* Theme Selector (Note: Language switcher stays single in the header — never duplicated) */}
          <div className="border-t border-border-subtle pt-4">
            <p
              className={cn(
                "mb-2 text-xs font-medium text-fg-muted",
                mode === "bn" && "font-bangla",
              )}
            >
              {pick("Appearance", "থিম")}
            </p>
            <ThemeSwitcher variant="segmented" />
          </div>
        </DrawerBody>

        <DrawerFooter className="flex-col items-stretch gap-2 border-t border-border-subtle bg-nav">
          {user ? (
            <>
              <div className="rounded-[6px] border border-border-subtle bg-surface px-3 py-2 text-xs">
                <p className="truncate font-medium text-fg-primary">
                  {user.fullName}
                </p>
                <p className="truncate text-fg-muted">{user.email}</p>
              </div>
              <DrawerClose asChild>
                <LinkButton href={dashboardHref} size="md" className="w-full">
                  {t("navigation.dashboard")}
                </LinkButton>
              </DrawerClose>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void logout("/")}
                leftIcon={<LogOut className="h-3.5 w-3.5" aria-hidden="true" />}
                className="w-full text-danger-fg"
              >
                {t("navigation.logout")}
              </Button>
            </>
          ) : (
            <>
              <DrawerClose asChild>
                <LinkButton
                  href="/login/customer"
                  size="md"
                  className="w-full"
                >
                  {t("navigation.customerLogin")}
                </LinkButton>
              </DrawerClose>
              <div className="grid grid-cols-2 gap-2">
                <DrawerClose asChild>
                  <LinkButton
                    href="/login/provider"
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    {t("navigation.providerLogin")}
                  </LinkButton>
                </DrawerClose>
                <DrawerClose asChild>
                  <LinkButton
                    href="/register"
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    {t("navigation.createAccount")}
                  </LinkButton>
                </DrawerClose>
              </div>
              <DrawerClose asChild>
                <Link
                  href="/login/admin"
                  className={cn(
                    "pt-1 text-center text-xs text-fg-muted transition-colors hover:text-fg-primary hover:underline",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  {t("navigation.adminLogin")}
                </Link>
              </DrawerClose>
            </>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
