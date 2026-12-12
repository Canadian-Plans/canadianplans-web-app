import type { Metadata } from 'next';
import Image from 'next/image';
import { SkipLink } from '@canadian-plans/ui';
import { contactAssets, contactCopy as copy } from '@content/contact';
import { siteChrome, siteFooter } from '@content/site-chrome';
import { Footer } from '@/components/shared/chrome';
import { SiteHeader } from '@/components/shared/site-header';
import { ContactMessageForm } from '@/components/contact/interactive';
import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('/contact', {
  title: copy.title,
  description: copy.description,
  robots: publicRobots('/contact'),
});

export default function ContactPage() {
  return (
    <>
      <SkipLink className="cp-contact-skip" href="#contact-main">
        {copy.skip}
      </SkipLink>
      <SiteHeader
        planHref="/pre-arrival-sim#plans"
        chatHref="#contact-options"
        content={siteChrome}
      />
      <main id="contact-main" tabIndex={-1}>
        <div className="cp-contact-main cp-figma-container">
          <section aria-labelledby="contact-title">
            <p className="cp-contact-eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="contact-title">{copy.hero.title}</h1>
            <p className="cp-contact-intro">{copy.hero.description}</p>
            <section
              id="contact-options"
              className="cp-contact-channels"
              aria-labelledby="contact-options-title"
            >
              <h2 id="contact-options-title">{copy.channels.title}</h2>
              <dl>
                {copy.channels.items.map((channel) => (
                  <div key={channel.id} className="cp-contact-channel">
                    <dt>
                      <span className="cp-contact-icon" aria-hidden="true">
                        <Image {...contactAssets.channels[channel.id]} alt="" unoptimized />
                      </span>
                      {channel.label}
                    </dt>
                    <dd>
                      {'href' in channel ? (
                        <a href={channel.href}>{channel.value}</a>
                      ) : (
                        channel.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </section>
          <ContactMessageForm />
        </div>
        <section className="cp-contact-support" aria-labelledby="contact-support-title">
          <div className="cp-figma-container">
            <p className="cp-contact-eyebrow">{copy.support.eyebrow}</p>
            <h2 id="contact-support-title">{copy.support.title}</h2>
            <div className="cp-contact-support-grid">
              <article id="track-order">
                <h3>{copy.support.active.title}</h3>
                <p>{copy.support.active.description}</p>
                <a href="/track">{copy.support.active.trackLabel}</a>
              </article>
              <article>
                <h3>{copy.support.guides.title}</h3>
                <p>{copy.support.guides.description}</p>
                <a href={copy.support.guides.href}>{copy.support.guides.label}</a>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer brand={siteChrome.brand} content={siteFooter} assets={contactAssets} brandHref="/" />
    </>
  );
}
