'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
type Card={slug:string;title:string;tags:string[];filters:string[];image:string};
export function ProjectImage({src,alt}:{src:string;alt:string}){const [failed,setFailed]=useState(false);return <div className="project-image">{failed?<span>MODEL PREVIEW UNAVAILABLE</span>:<Image src={src} alt={alt} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" onError={()=>setFailed(true)}/>}</div>}
export default function ProjectGrid({items}:{items:Card[]}){const [filter,setFilter]=useState('All');return <><div className="filters" aria-label="Filter projects">{['All','Industrial','Commercial','Scan to BIM','MEP','Residential'].map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="grid3">{items.filter(p=>filter==='All'||p.filters.includes(filter)).map(p=><article className="project-card" key={p.slug}><Link href={'/portfolio/'+p.slug}><ProjectImage src={p.image} alt={p.title+' model preview'}/><div className="project-copy"><div className="micro">{p.tags.join(' · ')}</div><h3>{p.title}</h3><span className="text-link">View Project →</span></div></Link></article>)}</div></>}
