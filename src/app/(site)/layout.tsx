import type { Metadata } from 'next';
import Link from 'next/link';
import './site.css';
import { Suspense } from 'react';
import Header from './Header';
import Progresso from './Progresso';
import Rastreio from './Rastreio';
import { Seta } from './icones';
import { CONTATOS, INSTAGRAM, WHATS } from '@/lib/site';
import { SITE } from '@/lib/bairros';

export const metadata: Metadata = {
  title: { default: 'Casal Corretor · Negócios Imobiliários', template: '%s · Casal Corretor' },
  description: 'Curadoria de lares com personalidade para quem vive São Paulo com estilo. Atendimento a dois, do primeiro contato às chaves.',
  robots: { index: true, follow: true },
  metadataBase: new URL(SITE),
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="s">
      <Suspense fallback={null}><Progresso /></Suspense>
      <Rastreio />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'RealEstateAgent', '@id': `${SITE}/#imobiliaria`,
        name: 'Casal Corretor · Negócios Imobiliários', url: SITE, logo: `${SITE}/logo-escura.svg`, image: `${SITE}/opengraph-image.jpg`,
        description: 'Curadoria de imóveis em São Paulo e no litoral, com atendimento a dois do primeiro contato às chaves.',
        telephone: '+55 ' + CONTATOS[1].tel, areaServed: ['São Paulo', 'Litoral de São Paulo'],
        address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressRegion: 'SP', addressCountry: 'BR' },
        sameAs: [INSTAGRAM],
        employee: CONTATOS.map((c) => ({ '@type': 'RealEstateAgent', name: c.nome, telephone: '+55 ' + c.tel, identifier: c.creci })),
      }) }} />
      <Header whats={WHATS} />
      {children}
      <footer className="s-foot">
        <div className="box">
          <div className="cols">
            <div className="c1">
              <img src="/logo-clara.svg" alt="Casal Corretor · Negócios Imobiliários" />
              <p>Curadoria de lares com personalidade para quem vive São Paulo com estilo.</p>
            </div>
            <div className="c2">
              <small>Navegue</small>
              <Link href="/imoveis?negocio=venda">Imóveis à venda</Link>
              <Link href="/imoveis?negocio=aluguel">Imóveis para alugar</Link>
              <Link href="/imoveis?negocio=terreno">Terrenos e retrofit</Link>
              <Link href="/sobre">Sobre nós</Link>
              <Link href="/contato">Contato</Link>
              <Link href="/parceiro" className="ouro">Seja corretor parceiro</Link>
            </div>
            <div className="c3">
              <small>Fale com a gente</small>
              {CONTATOS.map((c) => (
                <a key={c.wa} className="ct" href={`https://wa.me/${c.wa}`} target="_blank" rel="noreferrer">
                  <span><b>{c.nome}</b><span>{c.creci} · {c.tel}</span></span><i><Seta s={13} /></i>
                </a>
              ))}
              <a className="ig" href={INSTAGRAM} target="_blank" rel="noreferrer">@casalcorretoroficial</a>
            </div>
          </div>
          <div className="base"><span>© {new Date().getFullYear()} Casal Corretor · Negócios Imobiliários</span><span>Site por Sotaque</span></div>
        </div>
      </footer>
    </div>
  );
}
