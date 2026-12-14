import type { Metadata } from "next";
import { ContactPageClient } from "@/components/support/contact-page-client";

export const metadata: Metadata = {
  title: "Contact Nearfix — Sylhet, Bangladesh",
  description:
    "Contact Rasidul Hoque Chowdhury at Nearfix in Sylhet, Bangladesh by phone (01610624584), email (therash792@gmail.com), or through the accessible contact form.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
