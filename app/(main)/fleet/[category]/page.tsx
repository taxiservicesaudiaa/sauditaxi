import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FleetCategoryView } from "@/components/fleet/FleetViews";
import { FLEET_CATEGORIES, FLEET_PATH, fleetCategoryPath, getFleetCategory } from "@/data/fleet";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return FLEET_CATEGORIES.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = getFleetCategory(category);
  if (!cat) return {};
  return buildMetadata({ title: cat.metaTitle.en, description: cat.metaDescription.en, path: fleetCategoryPath(cat.id) });
}

export default async function FleetCategoryRoute({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = getFleetCategory(category);
  if (!cat) notFound();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Our Fleet", path: FLEET_PATH },
    { name: cat.name.en, path: fleetCategoryPath(cat.id) },
  ];
  return <FleetCategoryView cat={cat} crumbs={crumbs} />;
}
