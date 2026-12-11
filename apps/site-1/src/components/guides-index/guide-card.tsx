import { guidesIndexCopy } from '@content/guides';
import type { GuideCard } from '@/lib/guides/library';
import { GuideCover } from '@/components/guides/cover';

export function GuideIndexCard({
  guide,
  featured = false,
}: {
  guide: GuideCard;
  featured?: boolean;
}) {
  const imageClass = featured ? 'cp-guides-featured-image' : 'cp-guides-card-image';
  const Heading = featured ? 'h2' : 'h3';
  return (
    <a
      href={guide.href}
      className={featured ? 'cp-guides-featured' : 'cp-guides-card'}
      data-guide-id={guide.id}
    >
      {guide.cover ? (
        <GuideCover
          cover={guide.cover}
          featured={featured}
          caption={guide.caption}
          className={imageClass}
        />
      ) : (
        <div className={imageClass} aria-hidden="true" />
      )}
      <div className="cp-guides-card-copy">
        <p className="cp-guides-card-category">
          {featured ? guidesIndexCopy.featuredPrefix : null}
          {guide.category}
        </p>
        <Heading>{guide.title}</Heading>
        {featured ? <p className="cp-guides-featured-description">{guide.description}</p> : null}
        <p className="cp-guides-card-detail">
          {featured ? guidesIndexCopy.featuredBy : null}
          {guide.detail}
        </p>
        <span className="cp-guides-card-read">
          {featured ? guidesIndexCopy.readFeatured : guidesIndexCopy.readGuide}
        </span>
      </div>
    </a>
  );
}
