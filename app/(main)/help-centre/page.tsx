import type { Metadata } from "next";
import { HelpCentrePage } from "@/components/help/HelpCentrePage";
import { HELP_EN, HELP_PATH } from "@/data/help-centre";
import { buildMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: HELP_EN.crumb, path: HELP_PATH },
];

export const metadata: Metadata = buildMetadata({
  title: HELP_EN.metaTitle,
  description: HELP_EN.metaDescription,
  path: HELP_PATH,
});

export default function HelpCentreRoute() {
  return <HelpCentrePage crumbs={crumbs} />;
}
