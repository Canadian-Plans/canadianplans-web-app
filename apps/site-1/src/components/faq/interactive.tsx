'use client';

import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import { Input } from '@canadian-plans/ui';
import { CpButton, CpFaqAccordion } from '@canadian-plans/ui/canadian-plans';
import { faqCopy, faqGroups, type HelpFaqGroup } from '@content/faq';
import { filterFaqGroup, normalizeFaqSearch } from '@/lib/faq-content';

interface SearchContext {
  readonly query: string;
  readonly setQuery: (value: string) => void;
}
const Context = createContext<SearchContext | null>(null);
function useFaqSearch() {
  const value = useContext(Context);
  if (!value) throw new Error('FAQ search provider missing');
  return value;
}
export function FaqSearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('');
  return <Context value={{ query, setQuery }}>{children}</Context>;
}
export function FaqSearchControls() {
  const { query, setQuery } = useFaqSearch();
  const input = useRef<HTMLInputElement>(null);
  const count = faqGroups.reduce(
    (sum, group) => sum + filterFaqGroup(group, query).items.length,
    0,
  );
  const searching = Boolean(normalizeFaqSearch(query));
  return (
    <div className="cp-faq-page-search-area">
      <form
        className="cp-faq-page-search"
        role="search"
        aria-label={faqCopy.controls.searchLabel}
        onSubmit={(event) => {
          event.preventDefault();
          document.getElementById('faq-results')?.focus();
        }}
      >
        <Input
          id="faq-page-search"
          ref={input}
          type="search"
          aria-label={faqCopy.controls.searchLabel}
          aria-controls="faq-results"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={faqCopy.controls.searchPlaceholder}
          maxLength={160}
          autoComplete="off"
        />
        <CpButton type="submit">{faqCopy.controls.searchAction}</CpButton>
      </form>
      <div className={searching ? 'cp-faq-page-search-feedback' : 'sr-only'}>
        <p role="status">
          {count} {count === 1 ? faqCopy.controls.resultsSingular : faqCopy.controls.resultsPlural}
        </p>
        {searching ? (
          <CpButton
            tone="outline"
            onClick={() => {
              setQuery('');
              input.current?.focus();
            }}
          >
            {faqCopy.controls.clear}
          </CpButton>
        ) : null}
      </div>
    </div>
  );
}
export function FaqTopicNavigation() {
  const { setQuery } = useFaqSearch();
  return (
    <nav className="cp-faq-page-topics" aria-labelledby="faq-topics-title">
      <h2 id="faq-topics-title">{faqCopy.controls.topicsTitle}</h2>
      <ul>
        {faqGroups.map((group) => (
          <li key={group.id}>
            <a
              href={`#${group.id}`}
              onClick={() => {
                setQuery('');
                requestAnimationFrame(() => {
                  const target = document.getElementById(group.id);
                  target?.scrollIntoView();
                  target?.focus({ preventScroll: true });
                });
              }}
            >
              {group.topic}
              <span aria-hidden="true">{group.items.length}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export function FaqFilteredGroup({
  group,
  initiallyOpen,
}: {
  group: HelpFaqGroup;
  initiallyOpen: boolean;
}) {
  const { query } = useFaqSearch();
  const filtered = filterFaqGroup(group, query);
  const search = normalizeFaqSearch(query);
  if (!filtered.items.length) return null;
  return (
    <section
      id={group.id}
      className="cp-faq-page-group"
      tabIndex={-1}
      aria-labelledby={`${group.id}-title`}
    >
      <h2 id={`${group.id}-title`}>{group.heading.title.join(' ')}</h2>
      {group.heading.description ? <p>{group.heading.description}</p> : null}
      <CpFaqAccordion
        key={search}
        items={filtered.items}
        name={group.id}
        defaultOpenId={initiallyOpen || search ? filtered.items[0]?.id : undefined}
        symbols={faqCopy.controls}
      />
    </section>
  );
}
export function FaqEmptyState() {
  const { query, setQuery } = useFaqSearch();
  if (faqGroups.some((group) => filterFaqGroup(group, query).items.length)) return null;
  return (
    <section className="cp-faq-page-empty cp-container">
      <h2>{faqCopy.controls.emptyTitle}</h2>
      <p>{faqCopy.controls.emptyDescription}</p>
      <CpButton
        tone="outline"
        onClick={() => {
          setQuery('');
          document.getElementById('faq-page-search')?.focus();
        }}
      >
        {faqCopy.controls.clear}
      </CpButton>
      <CpButton asChild>
        <a href={faqCopy.final.primary.href}>{faqCopy.final.primary.label}</a>
      </CpButton>
    </section>
  );
}
