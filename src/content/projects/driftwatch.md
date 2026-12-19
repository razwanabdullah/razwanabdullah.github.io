---
title: DriftWatch
summary: "Rain falls in Bihar. Six days later, the Padma rises in Bangladesh. DriftWatch is a machine learning detector that reads 30 years of river data one day at a time, never seeing tomorrow, and still caught all 8 major Jamuna floods."
domain: Machine learning
stack: [Python, River, pandas, matplotlib, Open-Meteo / GloFAS]
order: 3
links:
  demo: /projects/driftwatch-dashboard/
  repo: https://github.com/razwanabdullah/driftwatch
image:
  src: /projects/driftwatch-jamuna.png
  alt: A line chart of Jamuna river flow at Bahadurabad over the last year with a dashed 30-day forecast, a grey line for the top 5% of flow in each month, and a dotted line for the official danger level of 63,400 cubic metres per second.
  caption: The Jamuna card from the daily dashboard. The grey line is the "unusual" level for each month and the dotted line is the official danger level.
metrics:
  - { value: '8 of 8', label: 'major Jamuna floods caught (1997–2026)' }
  - { value: '6 days', label: 'warning for the Padma from Bihar rain' }
snippet:
  file: stream_river.py
  code: |
    for date, flow in zip(dates, flows):
        month = int(date[5:7])
        # Decide FIRST, using only what we learned from earlier days
        if days_seen[month] >= WARM_UP:
            limit = monthly_p95[month].get()
            unusual = flow > limit and flow > DANGER_LEVEL
        # ...then learn from today
        monthly_p95[month].update(flow)
        days_seen[month] += 1
architecture:
  - { name: 'Open-Meteo Flood API', detail: 'GloFAS v4 river flow, 30 years of history plus a 30-day forecast' }
  - { name: 'River (stream learning)', detail: 'A running 95th percentile per month, learned one day at a time' }
  - { name: 'ADWIN drift check', detail: 'Watches monthly averages for a lasting change in normal' }
  - { name: 'ERA5 rainfall', detail: 'Upstream rain in Assam, Bihar and Meghalaya, lag-matched to each river' }
  - { name: 'Scorecard', detail: 'Alerts grouped into events and scored against 8 known flood years' }
  - { name: 'Daily dashboard', detail: 'Status per river with icon and word, charts and honest limits' }
---

## A river that rises every year

In 1998, the Jamuna at Bahadurabad stayed above its danger level for 66 days. In 2019 it climbed 166 cm over the line, a record at the time.

But the Jamuna rises **every** monsoon. Most years, that's just the river breathing. The hard part of a flood warning isn't spotting high water. It's telling *normal-high* from *dangerous-high*, today, without knowing what tomorrow brings.

So I set myself one rule: **the model never sees the future.** It reads 30 years of river flow one day at a time, judges each day only on what it has learned so far, and only then learns from it. That's the exact position a real warning system is in.

Open the [live dashboard](/projects/driftwatch-dashboard/) to see where each river stands today, with a 30-day forecast.

## The scorecard

I tested three detectors against the 8 years the Jamuna crossed its official danger level (1998, 2007, 2016, 2017, 2019, 2020, 2022 and 2024):

| Detector | Floods caught | False-alarm years | Precision |
|---|---|---|---|
| A. Batch rule (top 5% for the month) | 8 of 8 | 21 | 28% |
| B. Batch rule + official danger level | 7 of 8 | 15 | 32% |
| **C. Live stream detector (River)** | **8 of 8** | **13** | **38%** |

The one with the *least* information won. It can't look ahead, yet it missed nothing and raised the fewest false alarms.

## Three things I didn't expect

**1. Six days of warning are hiding in the rain.** I shifted upstream rainfall forward day by day until it lined up with each river. The Padma rises about **6 days** after heavy rain near Patna in Bihar, roughly 500 km up the Ganges. For people downstream, that's almost a week.

**2. The textbook drift detector cried wolf 27 times.** I used ADWIN to ask a bigger question: is "normal" itself changing? It raised 27 alarms in 30 years. The cause was that river data has memory (a wet day is followed by another wet day), and ADWIN assumes every day is a fresh, independent clue. Feeding it one average per month brought the alarms to **0**. I tested that fix first on made-up data with a planted shift, and it found the shift. The real answer: yearly peaks rose only 4% in 20 years, so the Jamuna's normal is holding steady.

**3. The Padma flowed at 0 m³/s.** One of the world's great rivers, bone dry, said the model. The point I'd picked sat in a grid square *next to* the channel. A small search through the 81 squares nearby found the real river. The lesson I keep: always ask whether a number makes sense before trusting it.

<figure class="shot"><div class="frame"><img src="/projects/driftwatch-padma.png" alt="A line chart of Padma river flow over the last year with a dashed 30-day forecast. In September and October 2026 the line rises above its estimated danger level." loading="lazy" decoding="async" /></div><figcaption>The Padma card from the daily dashboard. Its danger level is estimated from past yearly peaks, because no official level was available.</figcaption></figure>

And when all three rivers alert together, as they did in 2003, 2010, 2017 and 2024, the water has nowhere to go.

## How it's built

Python pulls 30 years of daily river flow (GloFAS v4) and rainfall (ERA5) from Open-Meteo. For each calendar month, the River library keeps a running estimate of the top 5% of flow. A day is flagged when it is above both that level and the danger level. Nearby alerts are grouped into events and scored against the 8 known flood years. A second script builds the daily dashboard: a status for each river (always an icon and a word, never colour alone) and its 30-day forecast.

## Decisions I made

- **Decide first, then learn.** It's the only honest test of a live system.
- **Trust expert thresholds when they exist.** My own estimated danger level caught only 6 of 8 Jamuna floods. The official level caught all 8.
- **Fix the input, not the detector.** ADWIN was fine; it was my data that broke its assumption.
- **Accept false alarms over missed floods.** Tightening the rule cut false alarms but missed 2016. For floods, a miss costs more.

## Honest limits

This is a learning project, not a warning service. GloFAS is a computer model, not a river gauge, and it under-estimates some floods (2016 on the Jamuna). One rain point is not a whole river basin. For real flood warnings, follow Bangladesh's Flood Forecasting and Warning Centre (FFWC).

## References

- Montiel, J., Halford, M., Mastelini, S. M., et al. (2021). [River: machine learning for streaming data in Python](https://jmlr.org/papers/v22/20-1380.html). *Journal of Machine Learning Research*, 22(110), 1-8.
- Bifet, A., & Gavaldà, R. (2007). Learning from time-changing data with adaptive windowing (ADWIN). *Proceedings of the 2007 SIAM International Conference on Data Mining*, 443-448.
- Harrigan, S., Zsoter, E., Alfieri, L., et al. (2020). GloFAS-ERA5 operational global river discharge reanalysis 1979-present. *Earth System Science Data*, 12, 2043-2060.
- Hersbach, H., Bell, B., Berrisford, P., et al. (2020). The ERA5 global reanalysis. *Quarterly Journal of the Royal Meteorological Society*, 146, 1999-2049.
- Flood years and the Bahadurabad danger level: FFWC gauge records as reported in published studies and news, listed in the repo's [flood_truth_sources.md](https://github.com/razwanabdullah/driftwatch/blob/main/flood_truth_sources.md).

Data credits: [flood and weather data by Open-Meteo.com](https://open-meteo.com/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Contains modified Copernicus Emergency Management Service and Copernicus Climate Change Service information 2026.
