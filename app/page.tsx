import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { organizationSchema } from "@/lib/schema";
import Home from "@/components/Home";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata("/");

// Front page-i i WP-së ishte faqja "home", e servirur si "/"  dizajn bespoke, jo auto-widget
export default function Page() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <Home />
    </>
  );
}
