import type { MetadataRoute } from 'next';
import { siteUrl, indexable, routes, projects } from '@/lib/redesign';
import { services } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  const paths = ['/', ...routes.map(route => route[1]), ...services.map(service => '/services/' + service.slug), ...projects.map(project => '/portfolio/' + project.slug)];
  return Array.from(new Set(paths), path => ({ url: siteUrl + path }));
}
