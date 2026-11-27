import { and, eq, ne, sql } from 'drizzle-orm';
import { cache } from 'react';
import { db, t } from '@/db';

export const SITE = (process.env.APP_URL || 'https://casalcorretoroficial.com.br').replace(/\/$/, '');
export const slugBairro = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Bairros com pelo menos um imóvel no ar (cada um vira uma página /imoveis/<bairro> para o Google)
export const listarBairros = cache(async () => {
  const r = await db.select({ bairro: t.imoveis.bairro, cidade: sql<string>`min(${t.imoveis.cidade})`, n: sql<number>`count(*)`.mapWith(Number), atualizado: sql<Date>`max(${t.imoveis.updatedAt})` })
    .from(t.imoveis)
    .where(and(eq(t.imoveis.visivel, true), ne(t.imoveis.status, 'vendido'), sql`coalesce(trim(${t.imoveis.bairro}), '') <> ''`))
    .groupBy(t.imoveis.bairro);
  return r.map((x) => ({ ...x, bairro: x.bairro!.trim(), slug: slugBairro(x.bairro!) }));
});

export async function acharBairro(slug: string) {
  return (await listarBairros()).find((b) => b.slug === slug) ?? null;
}
