import { portfolioItems } from './services';
import { projects } from './redesign';
import generatedMedia from './portfolio-media.json';

// Prefer preprocessed static images. Preserve the source URL for unavailable assets.
const media: Record<string, string> = generatedMedia;
const resolveImage = (url: string) => media[url] || url;

export const projectCards = projects.map(project => {
  const original = portfolioItems.find(item => item.id === project.id);
  const cover = original?.images?.[0] || original?.image || '/bim-icon.svg';
  const gallery = original?.images?.length ? original.images : [original?.image || '/bim-icon.svg'];
  return { ...project, image: resolveImage(cover), images: gallery.map(resolveImage) };
});
