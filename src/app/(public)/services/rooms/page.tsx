import * as React from "react";
import type { Metadata } from "next";
import { RoomBrowserClient } from "@/components/services/room-browser-client";
import type { RoomId } from "@/types/domain";

export const metadata: Metadata = {
  title: "Explore Home Services by Room in Sylhet",
  description:
    "Discover household repair, cleaning, plumbing, electrical, and maintenance services across 11 home spaces in Sylhet — Kitchen, Bathroom, Bedroom, Living Room, Dining Room, Balcony, Rooftop, Garage, Staircase, Garden, and Entire Home.",
  alternates: { canonical: "/services/rooms" },
};

export default async function ServicesByRoomPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;
  return <RoomBrowserClient initialRoomId={room as RoomId | undefined} />;
}
