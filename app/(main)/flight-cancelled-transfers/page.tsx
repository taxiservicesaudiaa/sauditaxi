import type { Metadata } from "next";
import { FlightCancelledView } from "@/components/flight/FlightCancelledView";
import { FC_EN, FC_PATH } from "@/data/flight-cancelled";
import { buildMetadata } from "@/lib/seo";

const crumbs = [
  { name: "Home", path: "/" },
  { name: FC_EN.crumb, path: FC_PATH },
];

export const metadata: Metadata = buildMetadata({
  title: FC_EN.metaTitle,
  description: FC_EN.metaDescription,
  path: FC_PATH,
});

export default function FlightCancelledRoute() {
  return <FlightCancelledView crumbs={crumbs} />;
}
