import { notFound } from 'next/navigation';
import Link from 'next/link';
import { services } from '@/lib/services';
import { seo, serviceLines, servicePageSlug } from '@/lib/redesign';
import { PageIntro, Section, Eyebrow, CTA } from '@/components/redesign/Shell';

interface Props { params: { slug: string } }
export function generateStaticParams() {
  return services.map(service => ({ slug: service.slug }));
}

function getService(slug: string) {
  const original = services.find(service => service.slug === slug);
  if (!original) return undefined;
  const updated = serviceLines.find(service => servicePageSlug(service.slug) === slug);
  return { title: updated?.name || original.title, description: updated?.description || original.description, features: updated?.features || original.features };
}

export function generateMetadata({ params }: Props) {
  const service = getService(params.slug);
  return service ? seo(service.title, service.description, '/services/' + params.slug) : {};
}

export default function ServicePage({ params }: Props) {
  const service = getService(params.slug);
  if (!service) notFound();
  return <>
    <PageIntro name="Services" code="ARTERIO / BIM SERVICES" title={service.title} description={service.description} />
    <Section><Eyebrow>WHAT WE OFFER</Eyebrow><h2>Deliverables and capabilities</h2>
      <p className="lede">Arterio BIM Solution works with project teams to agree scope, model requirements and deliverables.</p>
      <ul className="features">{service.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
      <Link className="text-link" href="/services">Explore all BIM services →</Link>
    </Section>
    <CTA title="Discuss your BIM requirements with Arterio." />
  </>;
}
