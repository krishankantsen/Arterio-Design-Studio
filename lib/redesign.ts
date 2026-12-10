import type { Metadata } from 'next';

export const company = { name: 'Arterio BIM Solution', phone: '+91 8085193131', email: 'arteriobimsolution@gmail.com', address: 'Vijay Nagar, Indore, India', hours: 'Mon–Fri, 10AM–8PM IST · global coordination on request' };
export const routes = [['Services','/services'],['Portfolio','/portfolio'],['Process','/process'],['About','/about'],['Contact','/contact']] as const;
// Verified production domain; override for future domain changes.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.arteriobimsolution.com').replace(/\/$/, '');
export const indexable = process.env.NODE_ENV === 'production' && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
export function seo(title: string, description: string, path: string): Metadata {
  return { title, description, ...(siteUrl ? { alternates: { canonical: siteUrl + path } } : {}), robots: { index: indexable, follow: indexable }, openGraph: { title: title + ' | ' + company.name, description, type: 'website', ...(siteUrl ? {url: siteUrl + path} : {}), siteName: company.name }, twitter: { card: 'summary', title, description } };
}
export const serviceLines = [
{slug:'architectural-bim-modeling',name:'Architectural BIM Modeling',badge:'LOD 300 / 350',description:'Detailed 3D architectural models, plans, sections, elevations and as-built documentation.',features:['Detailed 3D modeling','LOD 300 & 350 development','Floor plans, sections & elevations','Interior & exterior BIM documentation','As-built modeling','Construction drawing extraction']},
{slug:'structural-bim-modeling',name:'Structural BIM & Steel Detailing',badge:'LOD 350',description:'Steel, RCC and concrete models, with rebar and connection detailing for coordinated documentation.',features:['Structural steel modeling','RCC & concrete modeling','Rebar detailing','Shop drawing preparation','Connection detailing (LOD 350)','Fabrication-level documentation']},
{slug:'mep-bim-services',name:'MEP BIM Coordination',badge:'CLASH-FREE',description:'HVAC, plumbing, fire, electrical and cable tray modeling with clash detection and coordination drawings.',features:['HVAC modeling & coordination','Plumbing & firefighting modeling','Electrical & cable tray modeling','Clash detection & resolution','MEP shop & coordination drawings']},
{slug:'scan-to-bim',name:'Scan to BIM',badge:'POINT CLOUD',description:'Point cloud to BIM for existing conditions, retrofits, industrial plants, equipment and piping.',features:['Point cloud to BIM conversion','Existing condition modeling','Retrofit & renovation BIM','Industrial plant modeling','Equipment & piping modeling','As-built documentation']},
{slug:'bim-coordination-management',name:'BIM Coordination & Management',badge:'4D / 5D',description:'Navisworks clash detection, BEP support, model QA, sequencing and quantity take-off.',features:['Navisworks clash detection','BIM Execution Plan (BEP) support','Model validation & quality checks','Interdisciplinary coordination','4D construction sequencing','5D quantity take-off']},
{slug:'revit-advanced-bim',name:'Revit & Advanced BIM Support',badge:'FM-READY',description:'Revit families, parametric components, BIM standards setup and facility-management-ready models.',features:['Revit family creation','Parametric component development','LOD 350 detailed modeling','Custom BIM standards setup','Data-rich model integration','Facility-management-ready models']}
];
export const stages = [
{title:'Scope & LOD definition',short:'Scope & LOD',description:'Agree deliverables, LOD, standards and timeline, aligned to your BIM Execution Plan.',input:'Project brief, contract scope, BEP',output:'Agreed scope, LOD matrix, schedule'},
{title:'Data intake',short:'Data intake',description:'Receive and check point clouds, drawings and existing models before modeling starts.',input:'Point clouds, CAD drawings, existing models',output:'Data audit and clarifications list'},
{title:'Modeling',short:'Modeling',description:'Build discipline models in Revit to the agreed LOD using approved templates and standards.',input:'Approved scope and data',output:'Architectural, structural and MEP models'},
{title:'Clash detection & QA',short:'Clash & QA',description:'Navisworks clash runs and model validation checks help catch conflicts before site.',input:'Discipline models',output:'Clash reports, resolved model, QA checklist'},
{title:'Delivery & support',short:'Delivery',description:'Hand over model and drawing sets, with support for revisions and coordination.',input:'Final review comments',output:'RVT, NWC, IFC, DWG and PDF sets'}
];
export const projects = [
{slug:'bim-modeling',id:1,title:'BIM Modeling',tags:['Industrial','LOD 350','Revit'],filters:['Industrial'],description:'BIM modeling and coordinated construction documentation.'},
{slug:'scan-to-bim-modeling',id:2,title:'Scan to BIM Modeling',tags:['Scan to BIM','As-built','Point cloud'],filters:['Industrial','Scan to BIM'],description:'Existing-condition modeling from point cloud data, including piping and equipment.'},
{slug:'revit-modeling',id:3,title:'Revit Modeling',tags:['Revit','Families','LOD 300'],filters:['Industrial','MEP'],description:'Revit modeling and parametric content development.'},
{slug:'commercial-building',id:5,title:'Commercial Building',tags:['Commercial','MEP coordination'],filters:['Commercial','MEP'],description:'Commercial building models and multidisciplinary coordination.'},
{slug:'executive-office',id:4,title:'Executive Office',tags:['Commercial','Architectural BIM'],filters:['Commercial'],description:'Architectural modeling for office spaces.'},
{slug:'residential-project',id:6,title:'Residential Project',tags:['Residential','LOD 300'],filters:['Residential'],description:'Residential architectural modeling and documentation.'}
];

// Keep existing indexed service URLs stable across the redesign.
export function servicePageSlug(slug: string): string {
  if (slug === 'scan-to-bim') return 'scan-to-bim-services';
  if (slug === 'revit-advanced-bim') return 'revit-advanced-bim-support';
  return slug;
}
