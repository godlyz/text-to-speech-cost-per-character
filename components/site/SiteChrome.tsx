"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";
import { Brand, Header, Footer } from "@/components/Layout";

export type SiteChromeProps = { children: ReactNode };

function Logo() {
  return <img className="brand-logo" src="/brand/logo.svg" alt="" width={32} height={32} />;
}

function Mark() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">
      <rect x="2" y="5" width="15" height="12" rx="2.5" fill="currentColor" />
      <path d="M8 17v3.5l4-3.5" fill="currentColor" />
      <path d="M9.5 8v6M7.5 9.5h3.2a1.3 1.3 0 010 2.6H8.3a1.3 1.3 0 000 2.6h3.2" stroke="#16333a" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SiteHeader({ config = siteConfig, currentPath }: { config?: typeof siteConfig; currentPath?: string }) {
  const ui = uiStringsFor(siteConfig.language);
  const path = usePathname() ?? currentPath ?? "";
  const links = (config.nav ?? []).map((l) => (
    <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link>
  ));
  return (
    <Header
      className="site-header"
      brand={<Brand name={config.brandName} logo={config.brandLogo ? <Logo /> : <Mark />} />}
      links={links}
      menuLabel={ui["chrome.menu"]}
    />
  );
}

export function SiteFooter({ config = siteConfig }: { config?: typeof siteConfig }) {
  return (
    <Footer className="site-footer" smallprint={siteConfig.footerNote ? <span>{config.footerNote}</span> : undefined}>
      <div className="site-footer-brand">
        <Brand name={config.brandName} logo={config.brandLogo ?? <Mark />} />
      </div>
      {(config.footerGroups ?? []).map((group) => (
        <nav className="site-footer-group" key={group.title} aria-label={group.title}>
          <h2 className="site-footer-title">{group.title}</h2>
          <ul className="site-footer-links">
            {group.links.map((l) => (<li key={l.href}><Link href={l.href}>{l.label}</Link></li>))}
          </ul>
        </nav>
      ))}
    </Footer>
  );
}

export function SiteChrome({ children }: SiteChromeProps) {
  const ui = uiStringsFor(siteConfig.language);
  return (
    <>
      <a className="ss-skip" href="#main">{ui["chrome.skip"]}</a>
      <SiteHeader config={siteConfig} />
      <main id="main">{children}</main>
      <SiteFooter config={siteConfig} />
    </>
  );
}
