"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  HelpCircle,
  Home,
  ListChecks,
  LogIn,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  User,
  UserPlus,
  Wrench,
} from "lucide-react";
import { motion } from "motion/react";
import { AccountDropdown } from "@/components/auth/account-dropdown";
import { useAuth } from "@/components/auth/auth-provider";
import { BrandLogo } from "@/components/brand/brand-logo";
import { BilingualText } from "@/components/i18n/bilingual-text";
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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  LinkButton,
  Select,
} from "@/components/ui";
import { MOCK_SERVICE_AREAS } from "@/data/mock-areas";
import { cn } from "@/lib/cn";
import { usePublicShell } from "./public-shell-context";

const PRIMARY_NAV_ITEMS = [
  { id: "home", en: "Home", bn: "হোম", href: "/", Icon: Home },
  {
    id: "services",
    en: "Services",
    bn: "সেবাসমূহ",
    href: "/services",
    Icon: Wrench,
  },
  {
    id: "how-it-works",
    en: "How It Works",
    bn: "কীভাবে কাজ করে",
    href: "/#how-it-works",
    Icon: ListChecks,
  },
  {
    id: "provider",
    en: "Become a Provider",
    bn: "সেবাদাতা হোন",
    href: "/register/provider",
    Icon: Briefcase,
  },
] as const;

export function PublicHeader() {
  const pathname = usePathname();
  const { locale, pick } = useLanguage();
  const { user, logout } = useAuth();
  const { selectedAreaId, setSelectedAreaId } = usePublicShell();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const areaOptions = React.useMemo(
    () =>
      MOCK_SERVICE_AREAS.map((area) => ({
        value: area.id,
        label:
          locale === "bn"
            ? `${area.nameBn}, সিলেট`
            : `${area.name}, Sylhet`,
      })),
    [locale],
  );

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-200",
        scrolled
          ? "border-border-subtle bg-surface/92 shadow-[var(--shadow-sm)] backdrop-blur-md"
          : "border-border-subtle/80 bg-surface/98 backdrop-blur-sm",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-brand focus:px-3.5 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-brand"
      >
        <BilingualText en="Skip to main content" bn="মূল অংশে যান" />
      </a>

      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 xl:h-[80px] xl:px-8">
        {/* Left: Official NearFix Logo */}
        <Link
          href="/"
          aria-label={pick("NearFix home", "NearFix হোম")}
          className="inline-flex shrink-0 items-center rounded-[var(--radius-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span className="hidden xl:inline-flex">
            <BrandLogo variant="compact" placement="navbar-desktop" />
          </span>
          <span className="inline-flex xl:hidden">
            <BrandLogo variant="compact" placement="navbar-mobile" />
          </span>
        </Link>

        {/* Center: Bilingual Primary Navigation (xl+ to prevent Bengali overlap at 1024px) */}
        <nav
          aria-label={pick("Primary navigation", "প্রধান নেভিগেশন")}
          className="hidden items-center gap-1 xl:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "nearfix-nav-link relative rounded-[var(--radius-md)] px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150",
                  active
                    ? "text-brand-ink"
                    : "text-fg-secondary hover:bg-brand-wash/60 hover:text-fg-primary",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nearfix-active-nav-pill"
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 -z-10 rounded-[var(--radius-md)] bg-brand-wash"
                  />
                ) : null}
                <BilingualText en={item.en} bn={item.bn} bothLayout="nav" />
              </Link>
            );
          })}
        </nav>

        {/* Right: Sylhet Location, Language, Theme, Login & Create Account (xl+) */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <div className="flex items-center gap-1 rounded-[var(--radius-md)] border border-border-default bg-canvas pl-2.5 transition-colors hover:border-brand/50">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-brand"
              aria-hidden="true"
            />
            <Select
              aria-label={pick(
                "Select Sylhet neighborhood",
                "সিলেটের এলাকা নির্বাচন করুন",
              )}
              value={selectedAreaId}
              onValueChange={setSelectedAreaId}
              options={areaOptions}
              className="h-9 w-[142px] border-0 bg-transparent pl-1 pr-2 text-xs font-semibold text-fg-primary shadow-none focus-visible:outline-none"
            />
          </div>

          <LanguageSwitcher />

          <ThemeSwitcher variant="compact" />

          {user ? (
            <AccountDropdown />
          ) : (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="md"
                    className="h-9 px-3.5 text-xs font-semibold"
                    rightIcon={<ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    <BilingualText en="Login" bn="লগইন" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60">
                  <DropdownMenuLabel>
                    <BilingualText
                      en="Choose your portal"
                      bn="আপনার পোর্টাল বেছে নিন"
                    />
                  </DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link href="/login" className="flex items-center gap-2">
                      <LogIn className="h-4 w-4 text-brand" aria-hidden="true" />
                      <BilingualText en="All Login Options" bn="সকল লগইন অপশন" />
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/login/customer" className="flex items-center gap-2">
                      <User
                        className="h-4 w-4 text-role-customer-fg"
                        aria-hidden="true"
                      />
                      <BilingualText en="Customer Login" bn="কাস্টমার লগইন" />
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/login/provider" className="flex items-center gap-2">
                      <Wrench
                        className="h-4 w-4 text-role-provider-fg"
                        aria-hidden="true"
                      />
                      <BilingualText
                        en="Provider Login"
                        bn="প্রোভাইডার লগইন"
                      />
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/login/admin" className="flex items-center gap-2">
                      <ShieldCheck
                        className="h-4 w-4 text-role-admin-fg"
                        aria-hidden="true"
                      />
                      <BilingualText en="Admin Login" bn="অ্যাডমিন লগইন" />
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <LinkButton
                href="/register"
                size="md"
                className="h-9 rounded-full px-4 text-xs font-semibold"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                <BilingualText en="Create Account" bn="অ্যাকাউন্ট খুলুন" />
              </LinkButton>
            </>
          )}
        </div>

        {/* Tablet & Mobile Controls (< xl) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:hidden">
          <span className="hidden items-center gap-1.5 rounded-full border border-brand-border bg-brand-wash px-2.5 py-1 text-xs font-semibold text-brand-ink md:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <BilingualText en="Sylhet" bn="সিলেট" />
          </span>

          <div className="hidden md:inline-flex">
            <LanguageSwitcher />
          </div>

          <div className="hidden md:inline-flex">
            <ThemeSwitcher variant="compact" />
          </div>

          <LinkButton
            href="/login/customer"
            variant="outline"
            size="sm"
            className="hidden md:inline-flex"
          >
            <BilingualText en="Login" bn="লগইন" />
          </LinkButton>

          <Drawer>
            <DrawerTrigger asChild>
              <IconButton
                aria-label={pick("Open navigation menu", "নেভিগেশন মেনু খুলুন")}
                variant="outline"
                size="md"
                className="h-10 w-10"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </IconButton>
            </DrawerTrigger>

            <DrawerContent side="right" className="max-w-sm">
              <DrawerHeader>
                <DrawerTitle>
                  <BrandLogo variant="compact" placement="navbar-mobile" />
                </DrawerTitle>
              </DrawerHeader>

              <DrawerBody className="flex flex-col gap-5">
                <nav
                  aria-label={pick("Mobile navigation", "মোবাইল নেভিগেশন")}
                  className="flex flex-col gap-1"
                >
                  {PRIMARY_NAV_ITEMS.map(({ id, en, bn, href, Icon }) => {
                    const active = isRouteActive(href);
                    return (
                      <DrawerClose asChild key={id}>
                        <Link
                          href={href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-semibold transition-colors",
                            active
                              ? "bg-brand-wash text-brand-ink"
                              : "text-fg-primary hover:bg-subtle",
                          )}
                        >
                          <Icon
                            className={cn(
                              "h-4 w-4 shrink-0",
                              active ? "text-brand" : "text-fg-muted",
                            )}
                            aria-hidden="true"
                          />
                          <BilingualText
                            en={en}
                            bn={bn}
                            bothLayout="nav"
                          />
                        </Link>
                      </DrawerClose>
                    );
                  })}

                  <div className="my-1.5 border-t border-border-subtle" />

                  <DrawerClose asChild>
                    <Link
                      href="/support"
                      className="flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg-primary"
                    >
                      <HelpCircle className="h-4 w-4 text-fg-muted" aria-hidden="true" />
                      <BilingualText en="Help & Support" bn="সহায়তা ও যোগাযোগ" />
                    </Link>
                  </DrawerClose>

                  <DrawerClose asChild>
                    <Link
                      href="/updates"
                      className="flex items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-sm font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg-primary"
                    >
                      <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
                      <BilingualText en="What's New" bn="নতুন কী" />
                    </Link>
                  </DrawerClose>
                </nav>

                {/* Location selector */}
                <div className="border-t border-border-subtle pt-4">
                  <Select
                    label={pick(
                      "Sylhet neighborhood",
                      "সিলেটের এলাকা নির্বাচন",
                    )}
                    value={selectedAreaId}
                    onValueChange={setSelectedAreaId}
                    options={areaOptions}
                  />
                </div>

                {/* Language & Theme controls inside Mobile Drawer (no duplicate mobile switchers) */}
                <div className="space-y-4 border-t border-border-subtle pt-4">
                  <div>
                    <p className="mb-2 text-xs font-semibold text-fg-secondary">
                      <BilingualText
                        en="Language"
                        bn="ভাষা"
                        bothLayout="inline"
                      />
                    </p>
                    <LanguageSwitcher variant="drawer" />
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold text-fg-secondary">
                      <BilingualText
                        en="Theme"
                        bn="থিম"
                        bothLayout="inline"
                      />
                    </p>
                    <ThemeSwitcher variant="segmented" />
                  </div>
                </div>
              </DrawerBody>

              <DrawerFooter className="flex-col items-stretch gap-2.5">
                {user ? (
                  <>
                    <div className="rounded-[var(--radius-md)] border border-border-subtle bg-canvas px-3 py-2 text-xs">
                      <p className="font-bold text-fg-primary">{user.fullName}</p>
                      <p className="text-fg-muted">{user.email}</p>
                    </div>
                    <DrawerClose asChild>
                      <LinkButton
                        href={
                          user.role === "ADMIN"
                            ? "/admin/dashboard"
                            : user.role === "PROVIDER"
                              ? user.providerApplication?.status === "APPROVED"
                                ? "/provider/dashboard"
                                : "/provider/application-status"
                              : "/customer/dashboard"
                        }
                        size="md"
                        className="w-full"
                      >
                        <BilingualText tKey="auth.myDashboard" bothLayout="inline" />
                      </LinkButton>
                    </DrawerClose>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => void logout("/")}
                      className="w-full text-danger-fg"
                    >
                      <BilingualText tKey="auth.logout" bothLayout="inline" />
                    </Button>
                  </>
                ) : (
                  <>
                    <DrawerClose asChild>
                      <LinkButton
                        href="/register"
                        size="md"
                        className="w-full rounded-full"
                        leftIcon={<UserPlus className="h-4 w-4" aria-hidden="true" />}
                      >
                        <BilingualText en="Create Account" bn="অ্যাকাউন্ট খুলুন" />
                      </LinkButton>
                    </DrawerClose>
                    <div className="grid grid-cols-2 gap-2">
                      <DrawerClose asChild>
                        <LinkButton
                          href="/login"
                          variant="outline"
                          size="sm"
                          className="w-full"
                          leftIcon={<LogIn className="h-3.5 w-3.5" aria-hidden="true" />}
                        >
                          <BilingualText en="Login" bn="লগইন" />
                        </LinkButton>
                      </DrawerClose>
                      <DrawerClose asChild>
                        <LinkButton
                          href="/login/provider"
                          variant="outline"
                          size="sm"
                          className="w-full"
                        >
                          <BilingualText en="Provider" bn="প্রোভাইডার" />
                        </LinkButton>
                      </DrawerClose>
                    </div>
                    <DrawerClose asChild>
                      <Link
                        href="/login/admin"
                        className="pt-1 text-center text-xs font-medium text-fg-muted hover:text-fg-primary hover:underline"
                      >
                        <BilingualText en="Admin Portal Login" bn="অ্যাডমিন পোর্টাল লগইন" />
                      </Link>
                    </DrawerClose>
                  </>
                )}
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
