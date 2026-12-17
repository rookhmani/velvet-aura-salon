import { useEffect } from 'react';
import { Flower2 } from 'lucide-react';

const files = import.meta.glob('./assets/images/*.{webp,png,jpg,jpeg}', { eager: true, import: 'default' });
const find = (name) => Object.entries(files).find(([path]) => path.split('/').pop().replace(/\.\w+$/, '') === name)?.[1];

export function ImageSlot({ name, alt, ratio = '4/3', arch = false, eager = false }) {
  const src = find(name);
  const shape = arch ? 'rounded-t-full rounded-b-3xl' : 'rounded-3xl';
  return (
    <div className={`w-full overflow-hidden ${shape}`} style={{ aspectRatio: ratio }}>
      {src ? (
        <img src={src} alt={alt} width="1200" height="900" loading={eager ? 'eager' : 'lazy'} decoding="async" className="block h-full w-full object-cover object-top transition duration-700 hover:scale-105" />
      ) : (
        <div role="img" aria-label={alt} className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-blush to-champagne p-6 text-center text-deeprose">
          <Flower2 size={36} aria-hidden="true" />
          <span className="font-display italic">{alt}</span>
        </div>
      )}
    </div>
  );
}

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = `${title} | Velvet Aura`;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.head.appendChild(document.createElement('meta'));
      tag.name = 'description';
    }
    tag.content = description;
  }, [title, description]);
}
