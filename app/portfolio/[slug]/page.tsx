import { notFound } from 'next/navigation';
import { projectCards } from '@/lib/redesign-projects';
import { seo } from '@/lib/redesign';
import { PageIntro, Section, CTA, Eyebrow } from '@/components/redesign/Shell';
import { ProjectImage } from '@/components/redesign/ProjectGrid';
export function generateStaticParams(){return projectCards.map(p=>({slug:p.slug}));}
export function generateMetadata({params}:{params:{slug:string}}){const p=projectCards.find(p=>p.slug===params.slug);return p?seo(p.title,p.description,'/portfolio/'+p.slug):{};}
export default function Project({params}:{params:{slug:string}}){const p=projectCards.find(p=>p.slug===params.slug);if(!p)notFound();return <><PageIntro name="Portfolio" code={p.tags.join(' · ')} title={p.title} description={p.description}/><Section><Eyebrow>PROJECT GALLERY</Eyebrow><div className="grid3">{p.images.map((src,i)=><ProjectImage key={src+i} src={src} alt={p.title+' gallery image '+(i+1)}/>)}</div></Section><CTA title="Discuss a similar project with our BIM team."/></>}
