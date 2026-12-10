import type { MetadataRoute } from 'next';
import { siteUrl,indexable } from '@/lib/redesign';
export default function robots():MetadataRoute.Robots{return indexable&&siteUrl?{rules:{userAgent:'*',allow:'/',disallow:'/api/'},sitemap:siteUrl+'/sitemap.xml'}:{rules:{userAgent:'*',disallow:'/'}};}
