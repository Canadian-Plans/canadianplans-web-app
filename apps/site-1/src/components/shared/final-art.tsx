import Image from 'next/image';
import type { FinalArtworkAsset } from '@content/final-artwork';

/**
 * Final-frame artwork that fills its slot. The slot sets the size (and
 * `position: relative`, via `cp-final-art-slot`); the image covers or contains.
 * Art inside an `aria-hidden` slot is decorative, so it defaults to empty alt.
 */
export function FinalArt({
  asset,
  decorative = true,
  sizes = '(max-width: 768px) 100vw, 600px',
  priority = false,
}: {
  asset: FinalArtworkAsset;
  decorative?: boolean;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={decorative ? '' : asset.alt}
      sizes={sizes}
      priority={priority}
      className="cp-final-art"
      data-fit={asset.fit}
      data-figma-asset={asset.nodeId}
      unoptimized={asset.src.endsWith('.svg')}
    />
  );
}

/** A decorative stroke icon at its Figma size, centred in an icon badge. */
export function FinalIcon({ asset }: { asset: FinalArtworkAsset }) {
  return (
    <Image
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt=""
      className="cp-final-icon"
      data-figma-asset={asset.nodeId}
      unoptimized
    />
  );
}
