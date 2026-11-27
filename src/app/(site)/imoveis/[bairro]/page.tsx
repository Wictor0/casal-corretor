import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { acharBairro, SITE } from '@/lib/bairros';
import Lista from '../Lista';

export const dynamic = 'force-dynamic';
type P = { params: Promise<{ bairro: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

const nomeLocal = (b: { bairro: string; cidade: string | null }) => (b.cidade && b.cidade !== b.bairro ? `${b.bairro}, ${b.cidade}` : b.bairro);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const b = await acharBairro((await params).bairro);
  if (!b) return { title: 'Imóveis' };
  const desc = `${b.n} ${b.n === 1 ? 'imóvel selecionado' : 'imóveis selecionados'} em ${nomeLocal(b)}: apartamentos, casas e oportunidades com curadoria e atendimento a dois do Casal Corretor.`;
  return {
    title: `Imóveis em ${nomeLocal(b)}`,
    description: desc,
    alternates: { canonical: `/imoveis/${b.slug}` },
    openGraph: { title: `Imóveis em ${nomeLocal(b)} · Casal Corretor`, description: desc, url: `/imoveis/${b.slug}`, type: 'website', locale: 'pt_BR' },
  };
}

export default async function Bairro({ params, searchParams }: P) {
  const b = await acharBairro((await params).bairro);
  if (!b) notFound();
  const sp = { ...(await searchParams), local: b.bairro };
  const migalhas = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Imóveis', item: `${SITE}/imoveis` },
      { '@type': 'ListItem', position: 3, name: b.bairro, item: `${SITE}/imoveis/${b.slug}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(migalhas) }} />
      <Lista sp={sp} cabeca={{
        h1: <>Imóveis em <span className="ser">{b.bairro}</span></>,
        p: `Uma seleção de ${b.n === 1 ? 'imóvel' : 'imóveis'} em ${nomeLocal(b)}, escolhidos a dedo pelo Casal Corretor. Use os filtros para refinar a busca.`,
      }} />
    </>
  );
}
