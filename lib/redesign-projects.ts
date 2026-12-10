import { portfolioItems } from './services';
import { projects } from './redesign';
// Keep the original portfolio galleries, and prefer their existing project imagery.
export const projectCards = projects.map(p=>{const original=portfolioItems.find(i=>i.id===p.id);return {...p,image:original?.images?.[0]||original?.image||'/bim-icon.svg',images:original?.images?.length?original.images:[original?.image||'/bim-icon.svg']};});
