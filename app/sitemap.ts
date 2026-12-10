import type { MetadataRoute } from 'next';
import { siteUrl,indexable,routes,projects } from '@/lib/redesign';
export default function sitemap():MetadataRoute.Sitemap{if(!siteUrl||!indexable)return [];return ['/',...routes.map(r=>r[1]),...projects.map(p=>'/portfolio/'+p.slug)].map(path=>({url:siteUrl+path}));}
