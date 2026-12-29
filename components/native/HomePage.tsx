import content from "@/content/home.json";
import { siteConfig as config } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteChrome } from "@/components/site/SiteChrome";
import { HeroTool, Section, Points, Closing } from "@/components/Layout";
import { Md } from "@/components/site/markdown";
import { CostTool } from "./CostTool";

type Item = { title: string; body: string };
type Sec = { id: string; title: string; body?: string; items?: Item[]; steps?: Item[] };

function FreeTierItems({ items }: { items: Item[] }) {
  return (
    <dl className="free-tier">
      {items.map((item) => (
        <div key={item.title}><dt>{item.title}</dt><dd><Md text={item.body} /></dd></div>
      ))}
    </dl>
  );
}

function PriceTable({ table, ui }: { table: any; ui: Record<string, string> }) {
  const checked = [...new Set(table.rows.map((r: any) => r.observedAt).filter(Boolean))] as string[];
  return (
    <div className="ss-scroll">
      <table className="cost-table ss-price-table">
        <caption>{table.caption}</caption>
        <thead><tr>{table.columns.map((c: string) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {table.rows.map((row: any) => (
            <tr key={row.recordKey}>
              {row.cells.map((cell: string, i: number) => i === 0 ? (
                <th scope="row" key={i}>{row.sourceUrl ? <a href={row.sourceUrl} target="_blank" rel="noopener noreferrer">{cell}</a> : cell}</th>
              ) : <td key={i} className={i === 2 ? "num" : undefined}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function HomePage() {
  const ui = uiStringsFor(config.language);
  return (
    <SiteChrome>
      <HeroTool id="tool" title={content.h1} intro={content.description}>
        <CostTool ui={ui} />
      </HeroTool>
      {content.sections.map((raw) => {
        const s = raw as Sec;
        switch (s.id) {
          case "how-to-use":
            return (
              <Section key={s.id} id={s.id} title={s.title} lead={s.body}>
                <Points ordered items={(s.steps ?? []).map((x) => ({ title: x.title, text: x.body }))} />
              </Section>
            );
          case "list-prices":
            return (
              <Section key={s.id} id={s.id} title={s.title} lead={s.body} className="home-narrow">
                <PriceTable table={(s as any).table} ui={ui} />
              </Section>
            );
          case "free-tier":
            return (
              <Section key={s.id} id={s.id} title={s.title} lead={s.body}>
                <FreeTierItems items={s.items ?? []} />
              </Section>
            );
          case "closing":
            return (
              <Closing key={s.id} id={s.id} title={s.title} line={s.body}
                action={<a className="ss-primary ss-closing-link" href="#tool">{ui["home.closing.action"]}</a>} />
            );
          default:
            return (
              <Section key={s.id} id={s.id} title={s.title} lead={s.body} band={s.id === "limits"}>
                <Points items={(s.items ?? []).map((x) => ({ title: x.title, text: x.body }))} />
              </Section>
            );
        }
      })}
    </SiteChrome>
  );
}
