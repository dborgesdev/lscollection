import type { Image } from '../types.ts'

export function Photo({ image, className, eager = false }: { image: Image; className?: string; eager?: boolean }) {
  return <img src={image.url} srcSet={image.url.replace('.webp', '-480.webp') + ' 480w, ' + image.url + ' ' + image.width + 'w'}
    sizes={image.sizes ?? '(max-width: 640px) 48vw, 30vw'} alt={image.alt} width={image.width} height={image.height}
    className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}
