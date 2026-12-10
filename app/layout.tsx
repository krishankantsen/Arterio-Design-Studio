import './globals.css';
import type { Metadata } from 'next';
import { Header, Footer } from '@/components/redesign/Shell';
import { company, siteUrl, indexable } from '@/lib/redesign';

export const metadata: Metadata = {
  title: { default: 'Arterio BIM Solution | BIM & Scan to BIM Services', template: '%s | Arterio BIM Solution' },
  description: 'Arterio BIM Solution is a BIM modeling and digital engineering company in Indore, India, providing Scan to BIM, Revit modeling, structural detailing and MEP coordination.',
  metadataBase: new URL(siteUrl),
  robots: { index: indexable, follow: indexable },
  icons: { icon: '/bim-icon.svg' },
  applicationName: company.name,
};

// Connect the official website and business entity with stable identifiers.
// Alternate name reflects the short brand used in searches.
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': siteUrl + '/#website',
      url: siteUrl + '/',
      name: company.name,
      alternateName: 'Arterio',
      publisher: { '@id': siteUrl + '/#organization' },
      inLanguage: 'en',
    },
    {
      '@type': 'ProfessionalService',
      '@id': siteUrl + '/#organization',
      name: company.name,
      alternateName: 'Arterio',
      url: siteUrl + '/',
      logo: siteUrl + '/bim-icon.svg',
      telephone: company.phone,
      email: company.email,
      description: 'BIM modeling, Scan to BIM, Revit modeling and multidisciplinary BIM coordination.',
      address: { '@type': 'PostalAddress', addressLocality: 'Indore', addressRegion: 'Madhya Pradesh', addressCountry: 'IN', streetAddress: 'Vijay Nagar' },
      sameAs: ['https://in.linkedin.com/company/arteriodesignstudio'],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="redesign"><a className="skip-link" href="#main-content">Skip to content</a><Header/><main id="main-content">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}/></body></html>;
}
