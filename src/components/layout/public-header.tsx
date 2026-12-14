"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CaretDown,
  List,
  MapPin,
  ShieldCheck,
  User,
  Wrench,
} from "@phosphor-icons/react";
import { NearfixLogo } from "@/components/brand/nearfix-logo";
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

export function PublicHeader() {
  const pathname = usePathname();
  const { locale, pick } = useLanguage();
  const { selectedAreaId, setSelectedAreaId } = usePublicShell();

  const navLinks = React.useMemo(
    () => [
      { label: pick("Overview", "পরিচিতি"), href: "/#overview" },
      { label: pick("Services", "সার্ভিস"), href: "/services" },
      {
        label: pick("How It Works", "কীভাবে কাজ করে"),
        href: "/#how-it-works",
      },
      { label: pick("About", "আমাদের সম্পর্কে"), href: "/#why-nearfix" },
      {
        label: pick("Support & Contact", "সহায়তা ও যোগাযোগ"),
        href: "/support",
      },
    ],
    [pick],
  );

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

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-canvas/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-brand focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-on-brand"
      >
        {pick("Skip to main content", "মূল অংশে যান")}
      </a>

      <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-6 xl:px-8">
        {/* Left: Brand + Editorial Primary Navigation */}
        <div className="flex min-w-0 items-center gap-4 xl:gap-8">
          <Link
            href="/"
            aria-label={pick("Nearfix home", "Nearfix হোম")}
            className="shrink-0 rounded-[var(--radius-sm)]"
          >
            <NearfixLogo size="md" layout="compact" />
          </Link>

          <nav
            aria-label={pick("Primary navigation", "প্রধান নেভিগেশন")}
            className="hidden items-center gap-3.5 lg:flex xl:gap-6"
          >
            {navLinks.map((item) => {
              const isActive =
                (item.href === "/services" && pathname.startsWith("/services")) ||
                (item.href === "/support" &&
                  (pathname === "/support" || pathname === "/contact"));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "whitespace-nowrap text-[13px] font-medium transition-colors duration-150 xl:text-sm",
                    isActive
                      ? "text-fg-primary underline decoration-brand decoration-2 underline-offset-[6px]"
                      : "text-fg-secondary hover:text-fg-primary",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right: Sylhet Location Selector + Language + Theme + Login */}
        <div className="hidden shrink-0 items-center gap-1.5 lg:flex xl:gap-2.5">
          <div className="flex items-center gap-1 rounded-[var(--radius-md)] border border-border-subtle bg-surface pl-2 xl:gap-1.5 xl:pl-2.5">
            <MapPin
              size={14}
              weight="fill"
              className="shrink-0 text-brand"
              aria-hidden={true}
            />
            <Select
              aria-label={pick(
                "Select Sylhet sample neighborhood",
                "সিলেটের নমুনা এলাকা নির্বাচন করুন",
              )}
              value={selectedAreaId}
              onValueChange={setSelectedAreaId}
              options={areaOptions}
              className="h-8 w-[112px] border-0 bg-transparent pl-1 pr-1.5 text-xs font-medium shadow-none focus-visible:outline-none xl:w-[154px] xl:pr-2"
            />
          </div>

          <LanguageSwitcher />

          <ThemeSwitcher variant="compact" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                rightIcon={<CaretDown size={13} aria-hidden={true} />}
              >
                {pick("Login", "লগইন")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuLabel>
                {pick("Select your portal", "আপনার পোর্টাল বেছে নিন")}
              </DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href="/login/customer" className="flex items-center gap-2">
                  <User
                    size={15}
                    className="text-role-customer-fg"
                    aria-hidden={true}
                  />
                  <span>{pick("Customer Login", "কাস্টমার লগইন")}</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/login/provider" className="flex items-center gap-2">
                  <Wrench
                    size={15}
                    className="text-role-provider-fg"
                    aria-hidden={true}
                  />
                  <span>
                    {pick("Service Provider Login", "প্রোভাইডার লগইন")}
                  </span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/login/admin" className="flex items-center gap-2">
                  <ShieldCheck
                    size={15}
                    className="text-role-admin-fg"
                    aria-hidden={true}
                  />
                  <span>{pick("Admin Login", "অ্যাডমিন লগইন")}</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/services" className="text-fg-secondary">
                  {pick(
                    "Browse services without signing in",
                    "লগইন ছাড়াই সার্ভিস দেখুন",
                  )}
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Tablet & Mobile Compact Controls + Navigation Drawer */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
          <span className="hidden items-center gap-1 rounded-[var(--radius-md)] bg-subtle px-2.5 py-1 text-xs font-medium text-fg-secondary sm:inline-flex">
            <MapPin
              size={13}
              weight="fill"
              className="text-brand"
              aria-hidden={true}
            />
            <span>{pick("Sylhet", "সিলেট")}</span>
          </span>

          <LanguageSwitcher />

          <ThemeSwitcher variant="compact" />

          <Drawer>
            <DrawerTrigger asChild>
              <IconButton
                aria-label={pick("Open navigation menu", "নেভিগেশন মেনু খুলুন")}
                variant="outline"
                size="sm"
              >
                <List size={18} aria-hidden={true} />
              </IconButton>
            </DrawerTrigger>
            <DrawerContent side="right">
              <DrawerHeader>
                <DrawerTitle>
                  <NearfixLogo size="sm" layout="compact" />
                </DrawerTitle>
              </DrawerHeader>

              <DrawerBody className="flex flex-col gap-5">
                <nav
                  aria-label={pick("Mobile navigation", "মোবাইল নেভিগেশন")}
                  className="flex flex-col gap-1"
                >
                  <DrawerClose asChild>
                    <Link
                      href="/"
                      className="rounded-[var(--radius-md)] px-3 py-2.5 text-base font-medium text-fg-primary hover:bg-subtle"
                    >
                      {pick("Home", "হোম")}
                    </Link>
                  </DrawerClose>
                  {navLinks.map((item) => (
                    <DrawerClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        className="rounded-[var(--radius-md)] px-3 py-2.5 text-base font-medium text-fg-primary hover:bg-subtle"
                      >
                        {item.label}
                      </Link>
                    </DrawerClose>
                  ))}
                  <DrawerClose asChild>
                    <Link
                      href="/contact"
                      className="rounded-[var(--radius-md)] px-3 py-2.5 text-base font-medium text-fg-primary hover:bg-subtle"
                    >
                      {pick("Contact Details", "যোগাযোগের তথ্য")}
                    </Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link
                      href="/#faq"
                      className="rounded-[var(--radius-md)] px-3 py-2.5 text-base font-medium text-fg-primary hover:bg-subtle"
                    >
                      {pick("FAQ", "সাধারণ প্রশ্ন")}
                    </Link>
                  </DrawerClose>
                </nav>

                <div className="border-t border-border-subtle pt-4">
                  <Select
                    label={pick(
                      "Sylhet neighborhood (sample)",
                      "সিলেটের এলাকা (নমুনা)",
                    )}
                    value={selectedAreaId}
                    onValueChange={setSelectedAreaId}
                    options={areaOptions}
                  />
                  <p className="mt-1.5 text-[11px] text-fg-muted">
                    {pick(
                      "Sample location option — does not confirm live coverage.",
                      "প্রাথমিক নমুনা এলাকা — লাইভ সার্ভিস প্রাপ্যতা নিশ্চিত করে না।",
                    )}
                  </p>
                </div>

                <div className="border-t border-border-subtle pt-4">
                  <p className="mb-2 text-xs font-medium text-fg-muted">
                    {pick("Color theme", "থিম নির্বাচন")}
                  </p>
                  <ThemeSwitcher variant="segmented" />
                </div>
              </DrawerBody>

              <DrawerFooter className="flex-col items-stretch gap-2">
                <DrawerClose asChild>
                  <LinkButton href="/login/customer" className="w-full">
                    {pick("Customer Login", "কাস্টমার লগইন")}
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
                      {pick("Provider Login", "প্রোভাইডার")}
                    </LinkButton>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <LinkButton
                      href="/login/admin"
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      {pick("Admin Login", "অ্যাডমিন")}
                    </LinkButton>
                  </DrawerClose>
                </div>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
}
