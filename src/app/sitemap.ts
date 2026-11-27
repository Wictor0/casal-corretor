import type { MetadataRoute } from 'next';
import { and, eq, ne } from 'drizzle-orm';
import { db, t } from '@/db';
import { slugImovel } from '@/lib/codigo';
import { listarBairros } from '@/lib/bairros';

export const dynamic = 'force-dynamic';
const BASE = (process.env.APP_URL || 'https://casalcorretoroficial.com.br').replace(/\/$/, '');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const imoveis = await db.select({ codigo: t.imoveis.codigo, tipo: t.imoveis.tipo, bairro: t.imoveis.bairro, updatedAt: t.imoveis.updatedAt })
    .from(t.imoveis).where(and(eq(t.imoveis.visivel, true), ne(t.imoveis.status, 'vendido')));
  const bairros = await listarBairros();
  return [
    { url: BASE, changeFrequency: 'daily' as const, priority: 1 },
    { url: BASE + '/imoveis', changeFrequency: 'daily' as const, priority: 0.9 },
    ...bairros.map((b) => ({ url: `${BASE}/imoveis/${b.slug}`, lastModified: b.atualizado, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...['/sobre', '/contato', '/parceiro'].map((p) => ({ url: BASE + p, changeFrequency: 'monthly' as const, priority: 0.5 })),
    ...imoveis.map((i) => ({ url: `${BASE}/imovel/${slugImovel(i)}`, lastModified: i.updatedAt, changeFrequency: 'weekly' as const, priority: 0.8 })),
  ];
}
