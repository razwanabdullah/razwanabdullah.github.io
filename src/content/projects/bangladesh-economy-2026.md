---
title: Bangladesh Economy 2026 Dashboard
summary: Record remittances of $35.56 bn, but one in three bank loans is bad and private credit is at a record low. An interactive dashboard on Bangladesh's economy in 2026 and what forecasters expect for FY27, with every figure sourced.
domain: Data and analytics
stack: [JavaScript, D3.js, Python, Public data]
order: 4
links:
  demo: /projects/bangladesh-economy-2026-dashboard/
image:
  src: /projects/bdecon-overview.jpg
  alt: The Overview tab of the dashboard. Cards show 4.14% GDP growth in FY26, 7.97% inflation in November 2026, $35.56 bn of remittances and 33.8% non-performing loans, above a GDP bar chart and a reserves line chart.
  caption: The Overview tab. Every chart has tooltips, and the shading marks the change of government in February 2026.
metrics:
  - { value: '$35.56 bn', label: 'record remittances, FY26' }
  - { value: '3.2–4.3%', label: 'FY27 growth forecasts vs a 6.5% target' }
snippet:
  file: dashboard.js
  code: |
    dash.calc('fc_range', {
      inputs: ['fc'],
      fn: (forecasts) => {
        const g = pick(forecasts, 'Forecast GDP growth');
        return [{ metric: 'gdp',
                  lo: Math.min(...g), hi: Math.max(...g) }];
      }
    });
architecture:
  - { name: 'News and official releases', detail: 'Bangladesh Bank, BBS, EPB, IMF, World Bank, ADB, rating agencies' }
  - { name: 'Python', detail: 'Tidy CSVs with a source link on every row' }
  - { name: '3 datasets', detail: '71 indicators, 20 forecasts, 3 credit ratings' }
  - { name: 'D3.js charts', detail: 'Lines, bars, tooltips, election shading, toggles' }
  - { name: 'Seven-tab dashboard', detail: 'Growth, prices, external, banks, budget, outlook, findings' }
---

## The question

2026 was a confusing year for Bangladesh's economy. The headlines said record remittances, stable reserves and falling inflation. Bankers and businesses talked about bad loans, energy shortages and no new investment. I wanted to see both sides in one place, and check how the year looked before and after the February election.

Open the [interactive dashboard](/projects/bangladesh-economy-2026-dashboard/) to explore it yourself.

## The dashboard

Seven tabs, each answering one question. Every analysis tab has four headline cards, charts with tooltips, and a toggle that shades the interim government period (to 16 Feb 2026) against the BNP government that followed.

### Prices and rates: is inflation beaten?

<figure class="shot"><div class="frame"><img src="/projects/bdecon-prices.jpg?v=2" alt="The Prices and rates tab. Cards show 7.97% inflation, an 8.63% 12-month average, 7.71% wage growth and a 9.5% policy rate, above an inflation line against the 7.5% target and a step chart of the policy rate." loading="lazy" decoding="async" /></div><figcaption>Inflation fell below 8% for the first time in 52 months, but wages are still rising more slowly than prices.</figcaption></figure>

### External sector: where did the dollars come from?

<figure class="shot"><div class="frame"><img src="/projects/bdecon-external.jpg?v=2" alt="The External sector tab. Cards show $35.56 bn of remittances, $48.00 bn of exports, $13.09 bn of exports in Q1 FY27 and $34.15 bn of gross reserves, above a reserves line chart and a remittances and exports bar chart." loading="lazy" decoding="async" /></div><figcaption>Record remittances held reserves near $34 bn while exports stood still.</figcaption></figure>

### Banks and markets: why isn't anyone borrowing?

<figure class="shot"><div class="frame"><img src="/projects/bdecon-banks.jpg?v=2" alt="The Banks and markets tab. Cards show a 33.8% NPL ratio, Tk 6.27 trn of bad loans, 4.17% private credit growth and the DSEX at 5,571, above line charts of credit growth, NPLs and the DSEX." loading="lazy" decoding="async" /></div><figcaption>One in three bank loans is non-performing, and private credit growth hit a record low of 4.17%. Stocks rallied anyway.</figcaption></figure>

### FY27 outlook: what do forecasters expect?

<figure class="shot"><div class="frame"><img src="/projects/bdecon-outlook.jpg?v=2" alt="The FY27 outlook tab. Cards show international growth forecasts of 3.2–4.3% against a 6.5% government target and inflation forecasts of 8.6–10.9%, above a forecasts bar chart with a growth and inflation toggle, a credit ratings table, and lists of risks and upside factors." loading="lazy" decoding="async" /></div><figcaption>The IMF, World Bank, ADB, Fitch and Moody's expect 3.2–4.3% growth in FY27, well below the 6.5% target.</figcaption></figure>

## What the data shows

| Indicator | Latest |
| --- | --- |
| GDP growth, FY26 | 4.14% (BBS provisional); 3.4% (World Bank) |
| Inflation, Nov 2026 | 7.97% |
| Remittances, FY26 | $35.56 bn, up 17.3% |
| Gross reserves, 14 Dec 2026 | $34.15 bn |
| Non-performing loans, Sep 2026 | 33.8% of loans |
| Private credit growth, Sep 2026 | 4.17% |
| FY27 growth forecasts | 3.2–4.3% vs a 6.5% target |

## How it's built

I collected every figure from official releases and the news reports that carried them, and kept them in tidy CSVs: one row per figure, with its date, unit and source link. The dashboard reads those files and draws every chart in D3.js. The forecast range on the outlook tab is calculated from the institutions' forecasts rather than typed in, so it updates if a forecast changes.

## Decisions I made

- **Before and after, not cause and effect.** The election shading shows when things changed, not why. Some trends, like record remittances, started under the interim government.
- **Every number has a source.** Each row links to the page it came from, and the dashboard lists all 53 links.
- **Forecasts side by side with targets.** Official targets are shown as darker bars next to independent forecasts, so the gap is visible at a glance.
- **Public data only.** No bank or employer data is used.

*Data: Bangladesh Bank, BBS, EPB, Finance Division, IMF, World Bank, ADB, Fitch, Moody's and S&P, via news reports, Dec 2025–Dec 2026.*
