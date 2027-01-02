# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
_(none yet)_

## Product decisions
- 2027-01-02 · Cloudflare zone created for text-to-speech-cost-per-character.com (zone id 25699a89e07018edc26a3eb26c6692c5, status pending) with assigned nameservers reza.ns.cloudflare.com and tom.ns.cloudflare.com; SSL strict, Always  — why: Domain setup request: zone did not exist in owner Cloudflare account; created zone and applied required HTTPS settings without adding routes, DNS records, Email Routing, or changing site/wrangler config until zone becomes active. (from run_d760a612-e7d)

## Open issues
_(none yet)_

## Lessons
- 2026-12-29 · 首页冻结文案没有问答区块：设计里不要再放 faq 节点，正文按「步骤、比价表与免费额度、解读与边界、回到工具」走。 — why: 本轮页面树放了 faq，但冻结区块只有 how-to-use、list-prices、free-tier、how-to-read、limits、closing，问答无内容可渲染。 (from run_2240c311-772-design)
