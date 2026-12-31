import type { Metadata } from "next";
import { FleetHubView } from "@/components/fleet/FleetViews";
import { FLEET_HUB, FLEET_PATH } from "@/data/fleet";
import { buildMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Our Fleet", path: FLEET_PATH },
];

export const metadata: Metadata = buildMetadata({
  title: FLEET_HUB.metaTitle.en,
  description: FLEET_HUB.metaDescription.en,
  path: FLEET_PATH,
});

export default function FleetHubRoute() {
  return <FleetHubView crumbs={crumbs} />;
}
