// The site's own visual recipe, written by the design stage and owned by the
// site's engineer from then on. PageRenderer links it in every page's <head>.
// The page's geometry is the platform's layout kit (app/frame.css); the site's
// look is this recipe and the styles its engineer writes. Rules that fetch,
// execute or cover the page are not allowed in it.
export const recipeStyles: string = ":root{--background:#16333a;--surface:#1f434c;--text:#eef4f2;--accent:#f0b35a;--secondary:#8fb3b8;--radius:14px}\nbody{font-feature-settings:\"tnum\" 1}\n.ss-tool{background:var(--surface);color:var(--text)}\n.ss-tool [role=progressbar],.cost-bar{background:var(--accent)}\nbutton.ss-primary:hover{filter:brightness(1.08)}\nbutton.ss-primary:active{filter:brightness(0.9)}\n:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.cost-row{animation:row-in 160ms ease-out both}\n@keyframes row-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@media (prefers-reduced-motion: reduce){.cost-row{animation:none}}";
