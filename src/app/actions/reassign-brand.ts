'use server';

import { revalidatePath } from 'next/cache';
import { createClient, serviceRoleClient } from '@/lib/supabase/server';

export async function reassignProductBrand(productId: string, newBrandId: string) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { ok: false as const, error: 'Not signed in' };

    const admin = serviceRoleClient();

    // Verify new brand belongs to user
    const { data: brand } = await admin
      .from('brands')
      .select('id, creator_id')
      .eq('id', newBrandId)
      .maybeSingle();

    if (!brand || brand.creator_id !== user.id) {
      return { ok: false as const, error: 'Brand not found or not yours' };
    }

    // Verify product belongs to user (via old brand)
    const { data: product } = await admin
      .from('products')
      .select('id, brand_id, brands(creator_id)')
      .eq('id', productId)
      .maybeSingle();

    type P = { id: string; brand_id: string; brands: { creator_id: string } | { creator_id: string }[] | null };
    const p = product as unknown as P | null;
    const b = p ? (Array.isArray(p.brands) ? p.brands[0] : p.brands) : null;

    if (!p || b?.creator_id !== user.id) {
      return { ok: false as const, error: 'Product not found or not yours' };
    }

    const { error } = await admin
      .from('products')
      .update({ brand_id: newBrandId })
      .eq('id', productId);

    if (error) throw error;

    revalidatePath('/products');
    revalidatePath('/store');
    return { ok: true as const };
  } catch (err) {
    return { ok: false as const, error: err instanceof Error ? err.message : 'Failed' };
  }
}