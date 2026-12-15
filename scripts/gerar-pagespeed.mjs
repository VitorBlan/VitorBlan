// Gera dist/pagespeed.svg a partir do relatório JSON do Lighthouse (report.json)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const url = process.argv[2] ?? "";
const report = JSON.parse(readFileSync("report.json", "utf8"));
const cats = [
  ["performance", "Performance"],
  ["accessibility", "Accessibility"],
  ["best-practices", "Best Practices"],
  ["seo", "SEO"],
];
const scores = cats.map(([id, label]) => ({
  label,
  score: Math.round((report.categories?.[id]?.score ?? 0) * 100),
}));
const cor = s => (s >= 90 ? "#18b663" : s >= 50 ? "#fb8c00" : "#e53935");
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const W = 960, H = 190, R = 25, C = 2 * Math.PI * R;
const colW = (W - 40) / 4;
const gauges = scores.map((s, i) => {
  const cx = 20 + colW * i + colW / 2, cy = 112;
  const dash = (s.score / 100) * C;
  return `
  <g>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${cor(s.score)}" stroke-opacity=".18" stroke-width="5"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${cor(s.score)}" stroke-width="5" stroke-linecap="round"
      stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>
    <text x="${cx}" y="${cy + 5}" text-anchor="middle" class="score" fill="${cor(s.score)}">${s.score}</text>
    <text x="${cx}" y="${cy + 46}" text-anchor="middle" class="label">${s.label}</text>
  </g>`;
}).join("");

const data = new Date().toLocaleString("pt-BR", { timeZone: "America/Cuiaba" });
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <style>
    text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif}
    .title{font-size:18px;fill:#58a6ff}
    .sub{font-size:14px;fill:#c9d1d9}
    .score{font-size:16px;font-weight:600}
    .label{font-size:14px;fill:#c9d1d9}
    .foot{font-size:10px;fill:#8b949e;font-style:italic}
  </style>
  <rect width="${W}" height="${H}" rx="8" fill="#0d1117"/>
  <g transform="translate(14,16)" fill="#c9d1d9">
    <path d="M14.064 0h.186C15.216 0 16 .784 16 1.75v.186a8.752 8.752 0 0 1-2.564 6.186l-.458.459c-.314.314-.641.616-.979.904v3.207c0 .608-.315 1.172-.833 1.49l-2.774 1.707a.749.749 0 0 1-1.11-.418l-.954-3.102a1.214 1.214 0 0 1-.145-.125L3.754 9.816a1.218 1.218 0 0 1-.124-.145L.528 8.717a.749.749 0 0 1-.418-1.11l1.71-2.774A1.748 1.748 0 0 1 3.31 4h3.204c.288-.338.59-.665.904-.979l.459-.458A8.749 8.749 0 0 1 14.064 0ZM8.938 3.623h-.002l-.458.458c-.76.76-1.437 1.598-2.02 2.5l-1.5 2.317 2.143 2.143 2.317-1.5c.902-.583 1.74-1.26 2.499-2.02l.459-.458a7.25 7.25 0 0 0 2.123-5.127V1.75a.25.25 0 0 0-.25-.25h-.186a7.249 7.249 0 0 0-5.125 2.123ZM3.56 14.56c-.732.732-2.334 1.045-3.005 1.148a.234.234 0 0 1-.201-.064.234.234 0 0 1-.064-.201c.103-.671.416-2.273 1.15-3.003a1.502 1.502 0 1 1 2.12 2.12Zm6.94-3.935c-.088.06-.177.118-.266.175l-2.35 1.521.548 1.783 1.949-1.2a.25.25 0 0 0 .119-.213ZM3.678 8.116 5.2 5.766c.058-.09.117-.178.176-.266H3.309a.25.25 0 0 0-.213.119l-1.2 1.95ZM12 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"/>
  </g>
  <text x="40" y="30" class="title">PageSpeed Insights</text>
  <g transform="translate(14,44)" fill="#c9d1d9">
    <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z"/>
  </g>
  <text x="40" y="57" class="sub">${esc(url)}</text>
  ${gauges}
  <text x="${W - 14}" y="${H - 10}" text-anchor="end" class="foot">Gerado com Lighthouse em ${data}</text>
</svg>
`;
mkdirSync("dist", { recursive: true });
writeFileSync("dist/pagespeed.svg", svg);
console.log("dist/pagespeed.svg gerado:", scores.map(s => `${s.label} ${s.score}`).join(" | "));
