import { prepareImageRetry } from './lazy-media.ts';

function isInactiveLanguageImage(image: HTMLImageElement): boolean {
  if (typeof image.closest !== 'function') return false;
  const lang = document.documentElement?.getAttribute?.('data-lang') === 'it' ? 'it' : 'en';
  if (lang === 'it') return Boolean(image.closest('.lang-en'));
  return Boolean(image.closest('.lang-it'));
}

/** Load a carousel's images before its automatic movement brings them into view. */
export function loadCarouselImages(container: ParentNode) {
  container.querySelectorAll<HTMLImageElement>('img').forEach(image => {
    if (isInactiveLanguageImage(image)) return;
    if (image.hasAttribute('data-carousel-image-managed')) return;
    image.setAttribute('data-carousel-image-managed', '');

    if (!image.hasAttribute('data-animated-image')) prepareImageRetry(image);
    image.loading = 'eager';
  });
}
