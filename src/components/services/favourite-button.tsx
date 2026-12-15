"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Heart, Loader2 } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { useLanguage } from "@/components/i18n/language-provider";
import { useToast } from "@/components/ui";
import { cn } from "@/lib/cn";

const FAV_SYNC_EVENT = "nearfix:favourites-updated";

let cachedFavourites: Set<string> | null = null;
let cachedForUserId: string | null = null;
let inflightFetch: Promise<Set<string>> | null = null;

async function fetchUserFavourites(userId: string): Promise<Set<string>> {
  if (cachedFavourites && cachedForUserId === userId) {
    return cachedFavourites;
  }
  if (inflightFetch) return inflightFetch;

  inflightFetch = fetch("/api/favourites", { credentials: "include" })
    .then(async (res) => {
      if (!res.ok) return new Set<string>();
      const data = (await res.json()) as { serviceIds?: string[] };
      const set = new Set(data.serviceIds ?? []);
      cachedFavourites = set;
      cachedForUserId = userId;
      return set;
    })
    .catch(() => new Set<string>())
    .finally(() => {
      inflightFetch = null;
    });

  return inflightFetch;
}

export function broadcastFavouritesUpdate(ids: string[], userId: string) {
  cachedFavourites = new Set(ids);
  cachedForUserId = userId;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(FAV_SYNC_EVENT, { detail: ids }));
  }
}

export function useSavedFavourites() {
  const { user, loading: authLoading } = useAuth();
  const [favouriteIds, setFavouriteIds] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (authLoading) return;
    if (!user) {
      cachedFavourites = null;
      cachedForUserId = null;
      setFavouriteIds([]);
      return;
    }

    let cancelled = false;
    setLoading(true);
    fetchUserFavourites(user.id).then((set) => {
      if (!cancelled) {
        setFavouriteIds(Array.from(set));
        setLoading(false);
      }
    });

    const onSync = (event: Event) => {
      const detail = (event as CustomEvent<string[]>).detail;
      if (Array.isArray(detail)) setFavouriteIds(detail);
    };
    window.addEventListener(FAV_SYNC_EVENT, onSync);
    return () => {
      cancelled = true;
      window.removeEventListener(FAV_SYNC_EVENT, onSync);
    };
  }, [user, authLoading]);

  return { favouriteIds, loading, user };
}

export interface FavouriteButtonProps {
  serviceId: string;
  serviceTitle: string;
  size?: "sm" | "md";
  showLabel?: boolean;
  className?: string;
}

export function FavouriteButton({
  serviceId,
  serviceTitle,
  size = "sm",
  showLabel = false,
  className,
}: FavouriteButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { pick } = useLanguage();
  const { toast } = useToast();
  const { favouriteIds, user } = useSavedFavourites();

  const [busy, setBusy] = React.useState(false);
  const isSaved = favouriteIds.includes(serviceId);

  const handleClick = async (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (busy) return;

    if (!user) {
      toast({
        title: pick("Sign in to save favourites", "পছন্দের সেবা সংরক্ষণে লগইন করুন"),
        description: pick(
          "Sign in as a customer to keep your saved services across devices.",
          "আপনার পছন্দের সেবা সংরক্ষণ করতে গ্রাহক হিসেবে লগইন করুন।",
        ),
        variant: "info",
      });
      const next = encodeURIComponent(pathname || "/services");
      router.push(`/login/customer?next=${next}`);
      return;
    }

    setBusy(true);
    try {
      const res = await fetch(
        isSaved
          ? `/api/favourites?serviceId=${encodeURIComponent(serviceId)}`
          : "/api/favourites",
        {
          method: isSaved ? "DELETE" : "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: isSaved ? undefined : JSON.stringify({ serviceId }),
        },
      );
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        toast({
          title: pick("Could not update favourite", "হালনাগাদ করা যায়নি"),
          description: err.error ?? pick("Please try again.", "আবার চেষ্টা করুন।"),
          variant: "error",
        });
        return;
      }
      const data = (await res.json()) as { serviceIds?: string[] };
      if (data.serviceIds) {
        broadcastFavouritesUpdate(data.serviceIds, user.id);
      }
      toast({
        title: isSaved
          ? pick("Removed from favourites", "পছন্দের তালিকা থেকে সরানো হয়েছে")
          : pick("Saved to favourites", "পছন্দের তালিকায় সংরক্ষিত হয়েছে"),
        description: serviceTitle,
        variant: "success",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.button
      type="button"
      whileTap={prefersReduced ? undefined : { scale: 0.9 }}
      onClick={handleClick}
      disabled={busy}
      aria-pressed={isSaved}
      aria-label={
        isSaved
          ? pick(`Remove ${serviceTitle} from favourites`, `${serviceTitle} পছন্দের তালিকা থেকে সরান`)
          : pick(`Save ${serviceTitle} to favourites`, `${serviceTitle} পছন্দের তালিকায় রাখুন`)
      }
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
        size === "sm" ? "h-9 min-w-9 px-2.5 text-xs" : "h-11 min-w-11 px-3.5 text-sm",
        isSaved
          ? "border-rose-300 bg-rose-50 text-rose-600 dark:border-rose-800 dark:bg-rose-950/80 dark:text-rose-300"
          : "border-border-subtle bg-surface/95 text-fg-secondary hover:border-rose-300 hover:text-rose-600",
        className,
      )}
    >
      {busy ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <Heart
          className={cn("h-4 w-4", isSaved && "fill-current")}
          aria-hidden="true"
        />
      )}
      {showLabel ? (
        <span className="font-semibold">
          {isSaved
            ? pick("Saved", "সংরক্ষিত")
            : pick("Save", "পছন্দ")}
        </span>
      ) : null}
    </motion.button>
  );
}
