import type { Metadata } from 'next';
import { acharBairro, slugBairro } from '@/lib/bairros';
import Lista from './Lista';

export const dynamic = 'force-dynamic';
type SP = Promise<Record<string, string | string[] | undefined>>;

// Filtros viram variações da mesma página para o Google; só o filtro de bairro aponta para a página própria do bairro.
export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const chaves = Object.keys(sp).filter((k) => sp[k]);
  const local = typeof sp.local === 'string' ? sp.local : '';
  const b = local && chaves.length === 1 ? await acharBairro(slugBairro(local)) : null;
  return {
    title: 'Imóveis à venda e para alugar em São Paulo',
    description: 'Apartamentos, casas, terrenos e retrofit em São Paulo e no litoral, com curadoria e atendimento a dois do Casal Corretor.',
    alternates: { canonical: b ? `/imoveis/${b.slug}` : '/imoveis' },
  };
}

export default async function Imoveis({ searchParams }: { searchParams: SP }) {
  return <Lista sp={await searchParams} />;
}
