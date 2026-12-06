import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ProductGrid } from '@/components/storefront/ProductGrid';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ brandSlug: string }>;
}) {
  const { brandSlug } = await params;
  const supabase = await createClient();
  const { data: brand } = await supabase
    .from('brands')
    .select('name')
    .eq('slug', brandSlug)
    .eq('is_active', true)
    .maybeSingle();

  return {
    title: brand?.name ? `${brand.name} — Bransion` : 'Bransion',
  };
}

export default async function BrandPage({ params }: { params: Promise<{ brandSlug: string }> }) {
  const { brandSlug } = await params;
  const supabase = await createClient();

  const { data: brand } = await supabase
    .from('brands')
    .select('id, name, slug, description, logo_url, is_active')
    .eq('slug', brandSlug)
    .eq('is_active', true)
    .maybeSingle();

  if (!brand) notFound();

  const { data: products } = await supabase
    .from('products')
    .select(`*, brands(name, slug, logo_url), base_plain_apparel(name, main_image_url), sub_children_styles(style_title)`)
    .eq('brand_id', brand.id)
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  // Enrich products with parent brand — guarantees the ProductCard shows
  // the correct brand name and the correct /store/[slug] link, even if
  // the join returns null for any product.
  const enrichedProducts = (products ?? []).map((p: any) => ({
    ...p,
    brands: p.brands ?? {
      name: brand.name,
      slug: brand.slug,
      logo_url: brand.logo_url,
    },
  }));

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-8 flex items-center gap-4">
        {brand.logo_url && <img src={brand.logo_url} alt={brand.name} className="h-16 w-16 rounded-full object-cover border" />}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{brand.name}</h1>
          {brand.description && <p className="mt-1 text-sm text-muted-foreground max-w-2xl">{brand.description}</p>}
        </div>
      </div>
      <ProductGrid
        products={enrichedProducts as any}
        emptyMessage="This brand hasn't published any products yet. Check back soon."
        emptyCta={{ label: 'Browse all products', href: '/store' }}
      />
    </div>
  );
}