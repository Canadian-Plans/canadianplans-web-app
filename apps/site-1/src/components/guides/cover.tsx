import Image from 'next/image';
import { CpImageSlot } from '@canadian-plans/ui/canadian-plans';
import { guideCardArtwork } from '@content/final-artwork';
import type { GuideCoverContent } from '@content/guide-covers';
import { guideAssets, guideCopy, guidesIndexAssets } from '@content/guides';
import { FinalArt } from '@/components/shared/final-art';
import './cover.css';

export function GuideCover({
  cover,
  caption,
  className,
  featured = false,
  slug,
}: {
  /** From the guide library (src/lib/guides); absent shows the placeholder. */
  cover: GuideCoverContent | undefined;
  caption: string;
  className: string;
  featured?: boolean;
  /** Guide slug: without a cover, shows that guide's Final Degsin artwork. */
  slug?: string;
}) {
  const fallbackArt = slug ? guideCardArtwork[slug] : undefined;
  if (!cover && fallbackArt) {
    return (
      <div className={`${className} cp-final-art-slot`} aria-hidden="true">
        <FinalArt asset={fallbackArt} sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
    );
  }
  if (!cover) {
    return (
      <CpImageSlot
        className={className}
        icon={featured ? guidesIndexAssets.featured : guideAssets.imageLight}
        label={guideCopy.imageLabel}
        caption={caption}
        tone={featured ? 'on-blue' : 'light'}
      />
    );
  }
  // The article's own cover spans the container (75rem) on desktop; cards sit in columns.
  const articleCover =
    className === 'cp-guide-header-image' || className === 'cp-guide-mobile-image';
  return (
    <div className={`cp-guide-cover ${className}`}>
      <Image
        src={cover.src}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        sizes={
          articleCover ? '(min-width: 1248px) 1200px, 100vw' : '(min-width: 1024px) 50vw, 100vw'
        }
        loading={featured || className === 'cp-guide-header-image' ? 'eager' : 'lazy'}
      />
    </div>
  );
}
