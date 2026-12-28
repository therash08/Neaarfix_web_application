"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  ChevronDown,
  LogOut,
  ShieldCheck,
  UserRound,
  Wrench,
} from "lucide-react";
import { MOTION_EASE } from "@/lib/motion/tokens";
import { AccountDropdown } from "@/components/auth/account-dropdown";
import { useAuth } from "@/components/auth/auth-provider";
import { BrandLogo } from "@/components/brand/brand-logo";
import { useLanguage } from "@/components/i18n/language-provider";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { ServiceSearch } from "@/components/landing/ServiceSearch";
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

const DESKTOP_NAV_ITEMS: readonly NavLinkDef[] = [
  { id: "services", labelKey: "navigation.services", href: "/services" },
  {
    id: "how-it-works",
    labelKey: "navigation.howItWorks",
    href: "/#how-it-works",
  },
  { id: "support", labelKey: "navigation.support", href: "/support" },
];

const ALL_NAV_ITEMS: readonly NavLinkDef[] = [
  { id: "home", labelKey: "navigation.home", href: "/" },
  { id: "services", labelKey: "navigation.services", href: "/services" },
  {
    id: "how-it-works",
    labelKey: "navigation.howItWorks",
    href: "/#how-it-works",
  },
  { id: "about", labelKey: "navigation.about", href: "/#about" },
  { id: "support", labelKey: "navigation.support", href: "/support" },
];

export function PublicHeader() {
  const pathname = usePathname();
  const { mode, t, pick } = useLanguage();
  const { user, capabilities, logout } = useAuth();
  const [activeHash, setActiveHash] = React.useState<string>("");
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const syncScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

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
      return (
        pathname === "/" &&
        activeHash !== "#how-it-works" &&
        activeHash !== "#about"
      );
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
    const hash = href.slice(1);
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
        ? user.providerApplication?.status ===
          ProviderApplicationStatus.APPROVED
          ? "/provider/dashboard"
          : "/provider/application-status"
        : "/customer/dashboard";

  // Keep strictly one primary search bar per viewport (services/search pages have their own full filter search)
  const pageHasDedicatedSearch =
    pathname === "/services" ||
    pathname.startsWith("/services/category/") ||
    pathname === "/search";

  return (
    <header
      data-scrolled={isScrolled ? "true" : "false"}
      className={cn(
        "sticky top-0 z-40 border-b bg-nav transition-[box-shadow,border-color] duration-200 ease-[var(--ease-quiet)]",
        isScrolled
          ? "border-border-default shadow-[var(--shadow-sm)]"
          : "border-border-subtle shadow-none",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[6px] focus:bg-brand-button focus:px-3.5 focus:py-2 focus:text-sm focus:font-medium focus:text-on-brand"
      >
        {pick("Skip to main content", "মূল অংশে যান")}
      </a>

      {/* DESKTOP HEADER (lg+): Clean 76px Marketplace Bar */}
      <div className="nf-container hidden h-[76px] items-center justify-between gap-6 xl:gap-7 lg:flex">
        {/* LEFT: Official NearFix Logo & Wordmark */}
        <Link
          href="/"
          aria-label={pick("NearFix home", "NearFix হোম")}
          onClick={() => setActiveHash("")}
          className="inline-flex shrink-0 items-center rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <BrandLogo variant="compact" placement="navbar-desktop" />
        </Link>

        {/* CENTER: Navigation Links + Location Selector + Header Search */}
        <div className="flex min-w-0 flex-1 items-center justify-between gap-4 xl:gap-5">
          <nav
            aria-label={pick("Primary navigation", "প্রধান নেভিগেশন")}
            className="flex shrink-0 items-center gap-4 xl:gap-5"
          >
            {DESKTOP_NAV_ITEMS.map((item) => {
              const active = isRouteActive(item);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  aria-current={active ? "page" : undefined}
                  lang={mode}
                  className={cn(
                    "relative inline-flex h-[76px] items-center text-[14.5px] whitespace-nowrap transition-colors duration-150",
                    mode === "bn" && "font-bangla text-[15px]",
                    active
                      ? "font-semibold text-fg-primary"
                      : "font-medium text-fg-secondary hover:text-fg-primary",
                  )}
                >
                  <span>{t(item.labelKey)}</span>
                  {active ? (
                    <motion.span
                      layoutId="desktop-nav-active-underline"
                      transition={MOTION_EASE.springIndicator}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-brand"
                    />
                  ) : null}
                </Link>
              );
            })}

            {/* Secondary Destinations Menu (About & Contact) */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  lang={mode}
                  className={cn(
                    "group inline-flex h-10 cursor-pointer items-center gap-1 rounded-[6px] px-1.5 text-[14.5px] font-medium text-fg-secondary transition-colors duration-150 hover:text-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    mode === "bn" && "font-bangla text-[15px]",
                  )}
                >
                  <span>{pick("More", "আরও")}</span>
                  <ChevronDown
                    className="h-3.5 w-3.5 text-fg-muted transition-transform duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-44 rounded-[10px] border border-border-default bg-surface p-1 shadow-[var(--shadow-sm)]"
              >
                <DropdownMenuItem asChild>
                  <Link
                    href="/#about"
                    onClick={(e) => handleAnchorClick(e, "/#about")}
                    className={cn(mode === "bn" && "font-bangla")}
                  >
                    {t("navigation.about")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/contact"
                    className={cn(mode === "bn" && "font-bangla")}
                  >
                    {t("navigation.supportContact")}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/services/rooms"
                    className={cn(mode === "bn" && "font-bangla")}
                  >
                    {pick("Browse by Room", "ঘর অনুযায়ী খুঁজুন")}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          {/* Location Selector + Header Search (when sufficient width) */}
          <div className="flex items-center gap-2.5">
            <LocationSelector variant="compact" />
            {!pageHasDedicatedSearch ? (
              <div className="hidden xl:block">
                <ServiceSearch variant="header" />
              </div>
            ) : null}
          </div>
        </div>

        {/* RIGHT: Language, Theme, Outlined Sign In or Account */}
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher variant="compact" />
          <ThemeSwitcher variant="compact" />

          {user ? (
            <AccountDropdown />
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "group inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-[8px] border border-border-default bg-surface px-3.5 text-[14px] font-medium text-fg-primary transition-[background-color,border-color,transform] duration-150 hover:border-border-strong hover:bg-subtle active:scale-[0.98] motion-reduce:active:scale-100",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                    mode === "bn" && "font-bangla",
                  )}
                >
                  <UserRound className="h-4 w-4 text-fg-secondary" aria-hidden="true" />
                  <span>{t("navigation.signIn")}</span>
                  <ChevronDown
                    className="h-3.5 w-3.5 text-fg-muted transition-transform duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-56 rounded-[10px] border border-border-default bg-surface p-1.5 shadow-[var(--shadow-md)]"
              >
                {capabilities.demoMode ? (
                  <div className="mb-1 flex items-center justify-between rounded-[6px] bg-subtle px-2.5 py-1.5 text-[11px] font-medium text-fg-secondary">
                    <span
                      lang={mode}
                      className={cn(mode === "bn" && "font-bangla")}
                    >
                      {t("navigation.choosePortal")}
                    </span>
                    <span className="rounded-[4px] bg-brand-soft px-1.5 py-0.5 text-[10px] font-semibold text-brand-ink">
                      {t("navigation.demoModeBadge")}
                    </span>
                  </div>
                ) : null}
                <DropdownMenuItem asChild>
                  <Link
                    href="/login/customer"
                    className={cn(
                      "flex items-center gap-2.5",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    <UserRound
                      className="h-4 w-4 text-fg-secondary"
                      aria-hidden="true"
                    />
                    <span>{t("navigation.customerLogin")}</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/login/provider"
                    className={cn(
                      "flex items-center gap-2.5",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    <Wrench
                      className="h-4 w-4 text-fg-secondary"
                      aria-hidden="true"
                    />
                    <span>{t("navigation.providerLogin")}</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/login/admin"
                    className={cn(
                      "flex items-center gap-2.5",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    <ShieldCheck
                      className="h-4 w-4 text-fg-secondary"
                      aria-hidden="true"
                    />
                    <span>{t("navigation.adminLogin")}</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link
                    href="/register"
                    className={cn(
                      "font-semibold text-brand-ink",
                      mode === "bn" && "font-bangla",
                    )}
                  >
                    {t("navigation.createAccount")}
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* MOBILE & TABLET HEADER (< lg): App-First Two-Row Structure */}
      <div className="nf-container lg:hidden">
        {/* Row 1: Logo + Current Location + Menu / Account Trigger */}
        <div className="flex h-[56px] items-center justify-between gap-2">
          <Link
            href="/"
            aria-label={pick("NearFix home", "NearFix হোম")}
            onClick={() => setActiveHash("")}
            className="inline-flex shrink-0 items-center rounded-[6px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <BrandLogo
              variant="compact"
              placement="navbar-mobile"
              className="max-w-[116px]"
            />
          </Link>

          <div className="flex min-w-0 flex-1 items-center justify-end gap-1">
            <LocationSelector
              variant="mobile-inline"
              className="max-w-[160px] sm:max-w-[220px]"
            />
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

        {/* Row 2: Full-Width Service Search (hidden on /services & /search to avoid duplicate search) */}
        {!pageHasDedicatedSearch ? (
          <div className="pb-3">
            <ServiceSearch variant="mobile-header" />
          </div>
        ) : null}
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
  const [open, setOpen] = React.useState(false);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <IconButton
          aria-label={
            open
              ? pick("Close navigation menu", "নেভিগেশন মেনু বন্ধ করুন")
              : pick("Open navigation menu", "নেভিগেশন মেনু খুলুন")
          }
          aria-expanded={open}
          variant="ghost"
          size="md"
          className="h-11 w-11 shrink-0 rounded-[8px] text-fg-primary active:scale-[0.96]"
        >
          {/* Animated 3-bar hamburger morphing smoothly to X */}
          <span
            aria-hidden="true"
            className="relative flex h-4 w-[18px] flex-col items-center justify-between"
          >
            <span
              className={cn(
                "block h-[1.8px] w-full rounded-full bg-current transition-transform duration-200 ease-[var(--ease-quiet)]",
                open && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-[1.8px] w-full rounded-full bg-current transition-opacity duration-150",
                open ? "opacity-0" : "opacity-100",
              )}
            />
            <span
              className={cn(
                "block h-[1.8px] w-full rounded-full bg-current transition-transform duration-200 ease-[var(--ease-quiet)]",
                open && "-translate-y-[7px] -rotate-45",
              )}
            />
          </span>
        </IconButton>
      </DrawerTrigger>

      <DrawerContent side="right" className="max-w-xs bg-nav">
        <DrawerHeader className="border-b border-border-subtle">
          <DrawerTitle>
            <BrandLogo variant="compact" placement="navbar-mobile" />
          </DrawerTitle>
        </DrawerHeader>

        <DrawerBody className="flex flex-col gap-5 py-4">
          {/* Navigation Links */}
          <nav
            aria-label={pick("Mobile navigation", "মোবাইল নেভিগেশন")}
            className="flex flex-col gap-0.5"
          >
            {ALL_NAV_ITEMS.map((item) => {
              const active = isRouteActive(item);
              return (
                <DrawerClose asChild key={item.id}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    aria-current={active ? "page" : undefined}
                    lang={mode}
                    className={cn(
                      "flex min-h-11 items-center rounded-[8px] px-3 text-[15px] transition-colors duration-150",
                      mode === "bn" && "font-bangla",
                      active
                        ? "bg-brand-soft font-semibold text-brand-ink"
                        : "font-medium text-fg-primary hover:bg-subtle",
                    )}
                  >
                    {t(item.labelKey)}
                  </Link>
                </DrawerClose>
              );
            })}
          </nav>

          {/* Language Switcher */}
          <div className="border-t border-border-subtle pt-4">
            <p
              className={cn(
                "mb-2 text-xs font-medium text-fg-muted",
                mode === "bn" && "font-bangla",
              )}
            >
              {pick("Language", "ভাষা")}
            </p>
            <LanguageSwitcher variant="drawer" />
          </div>

          {/* Theme Selector */}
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
              <div className="rounded-[8px] border border-border-subtle bg-surface px-3 py-2 text-xs">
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
                <LinkButton href="/login/customer" size="md" className="w-full">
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
