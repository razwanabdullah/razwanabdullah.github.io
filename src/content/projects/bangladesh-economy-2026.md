---
title: Bangladesh Economy 2026 Dashboard
summary: Record remittances of $35.56 bn, but one in three bank loans is bad and private credit is at a record low. An interactive dashboard on Bangladesh's economy in 2026 and what forecasters expect for FY27, with every figure sourced.
domain: Data and analytics
stack: [Python, pytest, D3.js, GitHub Actions]
order: 5
links:
  demo: /projects/bangladesh-economy-2026-dashboard/
  repo: https://github.com/razwanabdullah/bangladesh-economy-2026
image:
  src: /projects/bdecon-overview.jpg
  alt: The Overview tab of the dashboard. Cards show 4.14% GDP growth in FY26, 7.97% inflation in November 2026, $35.56 bn of remittances and 33.8% non-performing loans, above a GDP bar chart and a reserves line chart.
  caption: The Overview tab. Every chart has tooltips, and the shading marks the change of government in February 2026.
metrics:
  - { value: '$35.56 bn', label: 'record remittances, FY26' }
  - { value: '3.2–4.3%', label: 'FY27 growth forecasts vs a 6.5% target' }
snippet:
  file: tests/test_data.py
  code: |
    def test_every_row_cites_a_reference():
        ids = {r["id"] for r in rows("references.csv")}
        for name in FILES + ["credit_ratings.csv"]:
            for r in rows(name):
                assert r["ref"] in ids, r
architecture:
  - { name: 'News and official releases', detail: 'Bangladesh Bank, BBS, EPB, IMF, World Bank, ADB, rating agencies' }
  - { name: 'Python pipeline', detail: 'Tidy CSVs, 52 numbered references, build script' }
  - { name: '3 datasets', detail: '71 indicators, 20 forecasts, 3 credit ratings' }
  - { name: '14 pytest checks', detail: 'Every figure numeric, dated, sourced and cited; on GitHub Actions' }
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

It's a Python project. I collected every figure from official releases and the news reports that carried them, and Python scripts keep them in tidy CSVs: one row per figure, with its date, unit, source link and a reference number. A build script embeds the data into the page, where D3.js draws the charts, and 14 pytest checks run on GitHub Actions to confirm that every figure is numeric, dated, sourced and cited, and that the dashboard matches the data. The forecast range on the outlook tab is calculated from the institutions' forecasts rather than typed in.

The code, data and tests are on [GitHub](https://github.com/razwanabdullah/bangladesh-economy-2026).

## Decisions I made

- **Before and after, not cause and effect.** The election shading shows when things changed, not why. Some trends, like record remittances, started under the interim government.
- **Every number has a citation.** Each figure is numbered against a list of 52 references, and each chart's tooltip shows that number.
- **Forecasts side by side with targets.** Official targets are shown as darker bars next to independent forecasts, so the gap is visible at a glance.
- **Public data only.** No bank or employer data is used.

## References

Figures are cited as reported by these outlets from Bangladesh Bank, BBS, EPB, the Finance Division, the IMF, the World Bank, ADB, Fitch, Moody's and S&P. All pages accessed 19 December 2026.

1. Asia News Network. *Bangladesh Bank injects US$400m into banks in a week through currency swaps*. [asianews.network](https://asianews.network/?p=318632). Accessed 19 December 2026.
2. Bangladesh Sangbad Sangstha (BSS). *Bangladesh records historic $3.75b remittance inflow in March*. [bssnews.net](https://www.bssnews.net/business/373618). Accessed 19 December 2026.
3. Bangladesh Sangbad Sangstha (BSS). *Bangladesh's merchandise exports grow 6.34pc in Q1*. [bssnews.net](https://www.bssnews.net/business/430410). Accessed 19 December 2026.
4. Bangladesh Sangbad Sangstha (BSS). *DSE market capitalisation rises Tk 3,453 crore in a week, average turnover up 21.48pc*. [bssnews.net](https://www.bssnews.net/special-stories/448104). Accessed 19 December 2026.
5. Bangladesh Sangbad Sangstha (BSS). *Inflation eases slightly in October*. [bssnews.net](https://www.bssnews.net/business/443836). Accessed 19 December 2026.
6. Bangladesh Sangbad Sangstha (BSS). *Remittance inflow hits record $35.56bn in FY26*. [bssnews.net](https://www.bssnews.net/business/401609). Accessed 19 December 2026.
7. Bangladesh Sangbad Sangstha (BSS). *Stocks extend correction for a second session*. [bssnews.net](https://www.bssnews.net/business/453034). Accessed 19 December 2026.
8. Centre for Policy Dialogue (CPD). *Bangladesh Macroeconomic Pulse, March 2026–May 2026*. [cpd.org.bd](https://cpd.org.bd/resources/2026/06/Bangladesh-Macroeconomic-Pulse_March-2026-May-2026.pdf). Accessed 19 December 2026.
9. Dhaka Tribune. *BB decides to keep policy interest rate unchanged*. [dhakatribune.com](https://www.dhakatribune.com/business/banks/420526/bb-decides-to-keep-policy-interest-rate-unchanged). Accessed 19 December 2026.
10. Dhaka Tribune. *Budget FY27: Record budget, high-stakes test*. [dhakatribune.com](https://www.dhakatribune.com/amp/business/412267/budget-fy27-record-budget-high-stakes-test-for). Accessed 19 December 2026.
11. Dhaka Tribune. *Budget FY27: What kind of budget is Bangladesh getting?*. [dhakatribune.com](https://www.dhakatribune.com/amp/business/412268/budget-fy27-what-kind-of-budget-is-bangladesh). Accessed 19 December 2026.
12. Dhaka Tribune. *Inflation eases further in November to 7.97%*. [dhakatribune.com](https://www.dhakatribune.com/business/426955/inflation-eases-further-in-november-to-7.97%25). Accessed 19 December 2026.
13. Dhaka Tribune. *One in every three taka of bank loans now in default*. [dhakatribune.com](https://www.dhakatribune.com/business/419008/bangladesh-ranks-1-globally-for-npls). Accessed 19 December 2026.
14. Dhaka Tribune. *Private sector credit growth dips further in September*. [dhakatribune.com](https://www.dhakatribune.com/business/423630/private-sector-credit-growth-dips-further-in). Accessed 19 December 2026.
15. Dhaka Tribune. *Private sector credit growth drops to 33-year low*. [dhakatribune.com](https://www.dhakatribune.com/amp/business/417028/private-sector-credit-growth-drops-to-33-year-low). Accessed 19 December 2026.
16. Dhaka Tribune. *Reforms, mergers remain crucial to solving the banking crisis*. [dhakatribune.com](https://www.dhakatribune.com/business/banks/397364/reforms-mergers-remain-crucial-to-solving-our). Accessed 19 December 2026.
17. FX Empire. *Bangladesh credit ratings*. [fxempire.com](https://www.fxempire.com/credit-ratings/bangladesh). Accessed 19 December 2026.
18. International Monetary Fund. *Bangladesh: 2025 Article IV Consultation (IMF Country Report No. 26/24)*. [imf.org](https://www.imf.org/-/media/files/publications/cr/2026/english/1bgdea2026001-source-pdf.pdf). Accessed 19 December 2026.
19. Prothom Alo English. *World Bank Bangladesh Development Update, October 2026: 'Make subsidies and social protection work better for the poor'*. [en.prothomalo.com](https://en.prothomalo.com/amp/story/business/local/qgylemzmn1). Accessed 19 December 2026.
20. The Business Standard. *Dhaka bourse shines in regional peer review, ranking second in H1 return*. [tbsnews.net](https://www.tbsnews.net/node/1477016). Accessed 19 December 2026.
21. The Business Standard. *June exports rebound, but FY26 earnings edge down to $48b*. [tbsnews.net](https://www.tbsnews.net/node/1478001). Accessed 19 December 2026.
22. The Business Standard. *Private sector credit growth drops to all-time low of 4.72%*. [tbsnews.net](https://www.tbsnews.net/node/1443971). Accessed 19 December 2026.
23. The Daily Observer. *Forex reserves reach 3-year high as December remittances top $3b*. [observerbd.com](https://observerbd.com/news/560435). Accessed 19 December 2026.
24. The Daily Star. *ADB cuts Bangladesh's economic growth forecast to 4.5%*. [thedailystar.net](https://www.thedailystar.net/business/news/adb-cuts-bangladeshs-economic-growth-forecast-45-4219651). Accessed 19 December 2026.
25. The Daily Star. *BB cuts policy rate to 9.5%, first reduction in six years*. [thedailystar.net](https://www.thedailystar.net/business/banking/news/bb-cuts-policy-rate-95-after-2-years-4236481). Accessed 19 December 2026.
26. The Daily Star. *BB sticks to tight monetary policy as inflation stays high*. [thedailystar.net](https://www.thedailystar.net/business/news/bb-sticks-tight-monetary-policy-inflation-stays-high-4212646). Accessed 19 December 2026.
27. The Daily Star. *BNP's first budget in 20 years: Amir Khosru unveils Tk 9.38 lakh crore budget*. [online91.thedailystar.net](https://online91.thedailystar.net/business/bangladesh-budget-2026-27/news/bnps-first-budget-20-years-cabinet-approves-proposed-budget-4196156). Accessed 19 December 2026.
28. The Daily Star. *Bangladesh Bank holds key rate at 10% but cuts deposit rate to spur lending*. [online-d11.thedailystar.net](https://online-d11.thedailystar.net/business/news/bangladesh-bank-holds-key-rate-10-cuts-deposit-rate-spur-lending-4101786). Accessed 19 December 2026.
29. The Daily Star. *Fitch revises Bangladesh outlook to negative amid Middle East fallout*. [online-d11.thedailystar.net](https://online-d11.thedailystar.net/business/economy/news/fitch-revises-bangladesh-outlook-negative-amid-middle-east-fallout-4175171). Accessed 19 December 2026.
30. The Daily Star. *Gross forex reserves cross $33b after three years*. [thedailystar.net](https://www.thedailystar.net/business/news/gross-forex-reserves-cross-33b-after-three-years-4071056). Accessed 19 December 2026.
31. The Daily Star. *S&P revises Bangladesh outlook to negative*. [thedailystar.net](https://www.thedailystar.net/business/economy/news/sp-revises-bangladesh-outlook-negative-4235001). Accessed 19 December 2026.
32. The Financial Express. *ADB lowers Bangladesh's FY27 growth forecast to 3.5pc*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/bangladesh/adb-lowers-bangladeshs-fy27-growth-forecast-to-35pc). Accessed 19 December 2026.
33. The Financial Express. *ADB lowers Bangladesh's growth forecast to 4.0 per cent in FY2027*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/economy/adb-lowers-bangladeshs-growth-forecast-to-40-per-cent-in-fy2027). Accessed 19 December 2026.
34. The Financial Express. *Current account deficit this fiscal may redouble*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/trade/current-account-deficit-this-fiscal-may-redouble). Accessed 19 December 2026.
35. The Financial Express. *Dhaka stocks drive index up in H1 on high hopes of reforms, economic revival*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/bangladesh/dhaka-stocks-drive-index-up-in-h1-on-high-hopes-of-reforms-economic-revival). Accessed 19 December 2026.
36. The Financial Express. *Easing non-food prices pull November inflation below 8pc*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/economy/easing-non-food-prices-pull-november-inflation-below-8pc). Accessed 19 December 2026.
37. The Financial Express. *IMF further cuts Bangladesh's FY27 growth forecast to 3.2pc*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/economy/imf-further-cuts-bangladeshs-fy27-growth-forecast-to-32pc). Accessed 19 December 2026.
38. The Financial Express. *JS passes Tk 9.38 trillion budget for FY27*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/bangladesh/js-passes-tk-938-trillion-budget-for-fy27). Accessed 19 December 2026.
39. The Financial Express. *Private consumption may push GDP growth to 4.4pc in FY27*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/home/private-consumption-may-push-gdp-growth-to-44pc-in-fy27). Accessed 19 December 2026.
40. The Financial Express. *Private credit growth stuck below 5.0pc for 6 months*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/trade/private-credit-growth-stuck-below-50pc-for-6-months). Accessed 19 December 2026.
41. The Financial Express. *Remittances grow 17.6pc to record $35.34b in FY26*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/economy/bangladesh/remittances-grow-176pc-to-record-3534b-in-fy26). Accessed 19 December 2026.
42. The Financial Express. *Stocks gain amid major political developments*. [today.thefinancialexpress.com.bd](https://today.thefinancialexpress.com.bd/print/stocks-gain-amid-major-political-developments-1766767906). Accessed 19 December 2026.
43. The Financial Express. *Tail-end upturn keeps exports afloat*. [thefinancialexpress.com.bd](https://thefinancialexpress.com.bd/trade/tail-end-upturn-keeps-exports-afloat). Accessed 19 December 2026.
44. Trading Economics. *Bangladesh inflation rate picks up in November*. [tradingeconomics.com](https://tradingeconomics.com/bangladesh/inflation-cpi/news/507947). Accessed 19 December 2026.
45. United News of Bangladesh (UNB). *DSE benchmark index climbs to year's peak*. [unb.com.bd](https://unb.com.bd/category/Business/dse-benchmark-index-climbs-to-years-peak/190553). Accessed 19 December 2026.
46. United News of Bangladesh (UNB). *Forex reserves climb to $34.15bn on steady FY27 remittance inflow*. [unb.com.bd](https://unb.com.bd/category/Business/forex-reserves-climb-to-3415bn-on-steady-fy27-remittance-inflow/202868). Accessed 19 December 2026.
47. United News of Bangladesh (UNB). *Moody's upgrades Bangladesh's outlook to stable from negative, affirms B2 rating*. [unb.com.bd](https://unb.com.bd/category/Business/moodys-upgrades-bangladeshs-outlook-to-stable-from-negative-affirms-b2-rating/195440). Accessed 19 December 2026.
48. United News of Bangladesh (UNB). *Over one-third of bank loans now classified as bad as NPLs hit Tk 6.27 lakh crore*. [unb.com.bd](https://unb.com.bd/category/Business/over-one-third-of-bank-loans-now-classified-as-bad-as-npls-hit-tk-627-lakh-crore/201090). Accessed 19 December 2026.
49. United News of Bangladesh (UNB). *Remittance hits record $3.75b in March*. [unb.com.bd](https://unb.com.bd/subcategory/63/Remittance). Accessed 19 December 2026.
50. bdnews24.com. *Bangladesh Bank trims benchmark rate for first time in two years*. [bdnews24.com](https://bdnews24.com/economy/861d4ef966d4). Accessed 19 December 2026.
51. bdnews24.com. *Dhaka stocks post biggest gain in weeks before the national election*. [bdnews24.com](https://bdnews24.com/business/f8a69f4da16f). Accessed 19 December 2026.
52. bdnews24.com. *Loan defaults go up to 33.8% in the quarter*. [bdnews24.com](https://bdnews24.com/economy/fg26snac8k). Accessed 19 December 2026.
