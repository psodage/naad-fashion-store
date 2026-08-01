import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories } from "@/data/mock-categories";
import { getProductsByCategory } from "@/data/mock-products";
import { CategoryPageClient } from "./category-client";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: `${category.name} | नाद - The Fashion Store`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();
  const categoryProducts = getProductsByCategory(slug);

  return <CategoryPageClient category={category} products={categoryProducts} />;
}
