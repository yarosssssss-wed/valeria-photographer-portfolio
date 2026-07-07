import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { Gallery } from "@/components/Gallery";
import { getAllCategorySlugs, getCategoryBySlug } from "@/lib/data";

export async function generateStaticParams() {
  const slugs = await getAllCategorySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: `${category.title} — Валерия`,
    description: category.description ?? undefined,
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <>
      <div className="px-5 pb-8 pt-6 md:px-12 md:pb-8 md:pt-12">
        <SectionLabel>Портфолио</SectionLabel>
        <h1 className="mt-2.5 font-display text-[28px] leading-[0.97]">{category.title}</h1>
        {category.description && (
          <p className="mt-2.5 max-w-[520px] font-mono text-sm leading-[1.75] text-viridian/85">
            {category.description}
          </p>
        )}
      </div>
      <Gallery
        images={category.images.map((img) => ({
          id: img.id,
          alt: img.alt,
          caption: img.caption,
          width: img.width,
          height: img.height,
        }))}
      />
    </>
  );
}
