"use client";

import { useMemo, useState } from "react";
import type { UiStrings } from "@/lib/ui-strings";
import { ToolFrame, Field, PrimaryAction } from "@/components/Layout";
import { ToolResults } from "@/components/ToolResults";

export type RateRow = { service: string; voice: string; price: number; sourceUrl: string };

const FREE_OPTIONS = [0, 10000, 100000, 500000, 1000000, 4000000, 5000000] as const;
const SAMPLE_TEXT = "Good evening, and thank you for joining us. Tonight we walk through the old town: the harbour wall, the market square and the clock tower that has kept the city's time for three hundred years. Along the way we will stop at the bakery on Mill Lane, where the ovens have run since dawn, and finish at the water steps just as the ferries come in. Bring comfortable shoes and a coat; the wind picks up after sunset and the walk takes about ten minutes at an easy pace. If you have questions, save them for the clock tower, where we gather at the end. The town is small, but every street has a story, and your guide has lived here long enough to know most of them by heart.";
// Rates: content/home.json list-prices (US$ per 1 million characters, checked 2026-12-29).
const RATES: RateRow[] = [
  { service: "Amazon Polly", voice: "Standard", price: 4, sourceUrl: "https://aws.amazon.com/polly/pricing/" },
  { service: "Google Cloud", voice: "Standard", price: 4, sourceUrl: "https://cloud.google.com/text-to-speech/pricing" },
  { service: "Deepgram", voice: "Aura-1", price: 15, sourceUrl: "https://deepgram.com/pricing" },
  { service: "Amazon Polly", voice: "Neural", price: 16, sourceUrl: "https://aws.amazon.com/polly/pricing/" },
  { service: "Google Cloud", voice: "WaveNet / Neural2", price: 16, sourceUrl: "https://cloud.google.com/text-to-speech/pricing" },
  { service: "Deepgram", voice: "Aura-2", price: 30, sourceUrl: "https://deepgram.com/pricing" },
  { service: "Amazon Polly", voice: "Generative", price: 30, sourceUrl: "https://aws.amazon.com/polly/pricing/" },
  { service: "Google Cloud", voice: "Studio", price: 100, sourceUrl: "https://cloud.google.com/text-to-speech/pricing" },
  { service: "ElevenLabs", voice: "Turbo / Flash", price: 50, sourceUrl: "https://elevenlabs.io/pricing/api" },
  { service: "ElevenLabs", voice: "Multilingual v2", price: 150, sourceUrl: "https://elevenlabs.io/pricing/api" },
  { service: "Amazon Polly", voice: "Long-Form", price: 100, sourceUrl: "https://aws.amazon.com/polly/pricing/" },
  { service: "Deepgram", voice: "Aura-2 TTS", price: 30, sourceUrl: "https://deepgram.com/pricing" },
];
const CHECKED = "2026-12-29";

function count(text: string) {
  return Array.from(text.trim()).length;
}
const SAMPLE_REPEATS = 30;
function money(n: number, raw = n) {
  if (n === 0) return raw > 0 ? "<$0.01" : "$0.00";
  return `${n.toFixed(2)}`;
}
function freeLabel(n: number, ui: UiStrings) {
  return ui[`tool.free.${n}`] ?? String(n);
}

export function CostTool({ ui }: { ui: UiStrings }) {
  const [text, setText] = useState("");
  const [repeats, setRepeats] = useState(1);
  const [free, setFree] = useState(0);
  const [run, setRun] = useState(false);
  const [error, setError] = useState("");
  const [before, setBefore] = useState<string | null>(null);
  const chars = useMemo(() => count(text), [text]);
  const ready = chars > 0 && repeats > 0;

  const rows = useMemo(() => {
    const monthly = chars * Math.max(1, repeats);
    const billable = Math.max(0, monthly - free);
    return RATES.map((r) => { const raw = (billable / 1e6) * r.price; return { ...r, raw, cost: Math.round(raw * 100) / 100 }; })
      .sort((a, b) => a.cost - b.cost || a.price - b.price);
  }, [chars, repeats, free]);

  function estimate() {
    if (!ready) { setError(ui["tool.error"]); setRun(false); return; }
    setError(""); setRun(true);
  }
  function trySample() {
    setBefore(text); setText(SAMPLE_TEXT); setRepeats(SAMPLE_REPEATS); setError(""); setRun(true);
  }
  function undoSample() {
    if (before !== null) setText(before);
    setBefore(null);
  }
  const state = error ? "error" : run && ready ? "success" : "idle";
  const monthly = chars * Math.max(1, repeats);
  const summary = ui["tool.result.summary"].replace("{chars}", chars.toLocaleString()).replace("{total}", monthly.toLocaleString());

  const result = run && ready ? (
    <div className="cost-result" data-tool-output>
      <h2 className="cost-title">{ui["tool.result.title"]}</h2>
      <p className="cost-summary">{summary} {free > 0 ? ui["tool.result.free"].replace("{free}", freeLabel(free, ui)).replace("{paid}", Math.max(0, monthly - free).toLocaleString()) : null}</p>
      <div className="ss-scroll"><table className="cost-table">
        <thead><tr><th scope="col">{ui["tool.result.service"]}</th><th scope="col">{ui["tool.result.voice"]}</th><th scope="col" className="num">{ui["tool.result.perMillion"]}</th><th scope="col" className="num">{ui["tool.result.perMonth"]}</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={`${r.service}-${r.voice}`} className="cost-row" style={{ animationDelay: `${i * 30}ms` }}>
              <th scope="row"><a href={r.sourceUrl} target="_blank" rel="noopener noreferrer">{r.service}</a></th>
              <td>{r.voice}</td>
              <td className="num">${r.price.toFixed(2)}</td>
              <td className="num cost-amount" style={{ "--w": `${rows[rows.length - 1].cost ? Math.max(0, (r.cost / rows[rows.length - 1].cost) * 100) : 0}%` } as React.CSSProperties}>
                <strong>{r.cost === 0 ? ui["tool.result.free"] : money(r.cost, r.raw)}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
      <p className="cost-checked">{ui["tool.result.checked"].replace("{date}", CHECKED)}</p>
      {before !== null ? <button type="button" className="ss-secondary cost-undo" onClick={undoSample}>{ui["tool.undo"]}</button> : null}
    </div>
  ) : null;

  return (
    <>
      <ToolFrame id="tool" label={ui["tool.label"]} state={state} error={error || undefined}
        input={
          <>
            <Field label={ui["tool.script"]} htmlFor="cost-script">
              <textarea id="cost-script" rows={9} placeholder={ui["tool.script.hint"]} value={text}
                onChange={(e) => { setText(e.target.value); setError(""); if (run) setRun(false); }} aria-invalid={error ? true : undefined} aria-describedby="cost-script-hint" />
            </Field>
            <div className="cost-hint"><output className="cost-count" htmlFor="cost-script">{chars.toLocaleString()} {ui["tool.chars"]}</output><p className="ss-hint" id="cost-script-hint">{error || ui["tool.script.hint"]}</p></div>
            <div className="cost-settings">
              <Field label={ui["tool.repeats"]} htmlFor="cost-repeats">
                <input id="cost-repeats" type="number" inputMode="numeric" min={1} max={100000} step={1} value={repeats} onChange={(e) => setRepeats(Math.max(0, Number(e.target.value) || 0))} />
              </Field>
              <details className="cost-more">
                <summary>{ui["tool.more"]}</summary>
                <Field label={ui["tool.free"]} htmlFor="cost-free">
                  <select id="cost-free" value={free} onChange={(e) => { setFree(Number(e.target.value)); if (run) setRun(false); }}>
                    {FREE_OPTIONS.map((n) => <option key={n} value={n}>{freeLabel(n, ui)}</option>)}
                  </select>
                </Field>
              </details>
            </div>
            <PrimaryAction onClick={estimate} aria-disabled={!ready || undefined}>{ui["tool.run"]}</PrimaryAction>
            {!ready ? <p className="ss-hint cost-wait">{ui["tool.notReady"]}</p> : null}
          </>
        }
        result={result}
      />
      <ToolResults
        title={ui["tool.sample.label"].replace("{n}", SAMPLE_TEXT.length.toLocaleString())} busy={false}
        labels={{ sample: ui["tool.sample"], before: "", result: ui["tool.result.result"], tryIt: ui["tool.sample.try"] }}
        samples={[{ id: "narration-7200", label: "7,200 characters × 1 run",
          result: <SampleTable ui={ui} /> }]}
        onTry={trySample}
      />
    </>
  );
}

function SampleTable({ ui }: { ui: UiStrings }) {
  const chars = count(SAMPLE_TEXT);
  const rows = RATES.map((r) => { const raw = (chars / 1e6) * r.price; return { ...r, raw, cost: Math.round(raw * 100) / 100 }; }).sort((a, b) => a.cost - b.cost || a.price - b.price);
  return (
    <div className="ss-scroll"><table className="cost-table cost-sample">
      <thead><tr><th scope="col">{ui["tool.result.service"]}</th><th scope="col">{ui["tool.result.voice"]}</th><th scope="col" className="num">{ui["tool.result.oneRun"]}</th></tr></thead>
      <tbody>{rows.slice(0, 5).map((r) => <tr key={r.voice}><th scope="row">{r.service}</th><td>{r.voice}</td><td className="num">{money(r.cost, r.raw)}</td></tr>)}</tbody>
    </table></div>
  );
}
