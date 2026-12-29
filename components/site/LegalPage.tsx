import type { PageContent as ContentPage } from "@/lib/content";
import { siteConfig as config } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteChrome } from "./SiteChrome";
import { Section } from "@/components/Layout";
import { Md } from "./markdown";

// A legal page: one reading column, each approved section under its own heading, in copy order.
export function LegalPage({ content }: { content: ContentPage }) {
  const ui = uiStringsFor(config.language);
  return (
    <SiteChrome>
      <article className="legal-page">
        <Section level={1} title={content.h1} lead={content.heroText || undefined} className="legal-intro">
        </Section>
        {content.sections.map((section) => (
          <Section key={section.id} id={section.id} title={section.title}>
            {section.body ? <p><Md text={section.body} /></p> : null}
            {section.items?.length ? (
              <ul className="legal-items">
                {section.items.map((item, i) => (
                  <li key={i}><strong>{item.title}</strong> <Md text={item.body} /></li>
                ))}
              </ul>
            ) : null}
          </Section>
        ))}
        <Section title={ui["legal.contact.title"]} className="legal-contact">
          <p>{ui["legal.contact.body"]} <a href="/contact/">{ui["legal.contact.link"]}</a>.</p>
        </Section>
      </article>
    </SiteChrome>
  );
}
