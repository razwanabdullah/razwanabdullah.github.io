---
title: DriftWatch
summary: A live flood-warning detector for Bangladesh's Jamuna, Padma and Meghna rivers. It learns what "normal" looks like one day at a time, caught all 8 major Jamuna floods in 30 years, checks whether normal itself is changing, and finds that Bihar rain gives the Padma about 6 days of warning.
domain: Machine learning
stack: [Python, River, pandas, matplotlib, Open-Meteo / GloFAS]
order: 6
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

## The question

Open the [live dashboard](/projects/driftwatch-dashboard/) to see each river's status and 30-day forecast.

Every monsoon, Bangladesh's big rivers rise. Most years that is normal. Some years it becomes a flood that reaches millions of people. I wanted to know whether a small program could tell the difference **as the data arrives**, one day at a time, the way a real warning system has to work, without seeing the future.

## What it found

| Detector | Floods caught | False-alarm years | Precision |
|---|---|---|---|
| A. Batch rule (top 5% for the month) | 8 of 8 | 21 | 28% |
| B. Batch rule + official danger level | 7 of 8 | 15 | 32% |
| **C. Live stream detector (River)** | **8 of 8** | **13** | **38%** |

The live detector was the best of the three, even though it never looks ahead.

- **Is "normal" changing?** A drift detector (ADWIN) found no lasting change in 30 years. The first version raised 27 false alarms, because river data has memory and ADWIN assumes each day is independent. Feeding it one average per month fixed that, which I tested on made-up data with a known shift first.
- **Three rivers.** All three rivers alerted together in 2003, 2010, 2017 and 2024. When the big rivers rise at the same time, the water has nowhere to go.
- **Rain gives warning.** The Padma rises about **6 days** after heavy rain near Patna in Bihar. The Jamuna follows Assam rain by about 1 day and the Meghna follows Cherrapunji rain by about 2.

<figure class="shot"><div class="frame"><img src="/projects/driftwatch-padma.png" alt="A line chart of Padma river flow over the last year with a dashed 30-day forecast. In September and October 2026 the line rises above its estimated danger level." loading="lazy" decoding="async" /></div><figcaption>The Padma card. Its danger level is estimated from past yearly peaks, because no official level was available.</figcaption></figure>

## How it's built

A Python script downloads 30 years of daily river flow from the Open-Meteo Flood API (the GloFAS model). For each month, the River library keeps a running estimate of the top 5% of flow. A day is flagged when its flow is above both that running level and the danger level. Each day is judged only on what was learned before it, then added to what the model knows. Alerts that sit close together are grouped into events, and each event is checked against eight flood years from published reports. A second script builds a daily dashboard with each river's status and a 30-day forecast.

## Decisions I made

- **Decide first, then learn.** This keeps the test honest: the detector never sees today before judging today.
- **Official thresholds beat rough rules.** My estimated danger level caught only 6 of 8 Jamuna floods, while the official level caught all 8.
- **Check that the numbers make sense.** The Padma first showed 0 m³/s because the model's grid square sat next to the river. A small search found the square on the real channel.
- **Status never relies on colour alone.** Every status on the dashboard has an icon and a word.

## Honest limits

This is a learning project, not a warning service. GloFAS is a model, not a gauge, and it under-estimates some floods (2016 on the Jamuna). One rain point is not a whole river basin. For real flood warnings, follow Bangladesh's Flood Forecasting and Warning Centre (FFWC).

## References

- Montiel, J., Halford, M., Mastelini, S. M., et al. (2021). [River: machine learning for streaming data in Python](https://jmlr.org/papers/v22/20-1380.html). *Journal of Machine Learning Research*, 22(110), 1-8.
- Bifet, A., & Gavaldà, R. (2007). Learning from time-changing data with adaptive windowing (ADWIN). *Proceedings of the 2007 SIAM International Conference on Data Mining*, 443-448.
- Harrigan, S., Zsoter, E., Alfieri, L., et al. (2020). GloFAS-ERA5 operational global river discharge reanalysis 1979-present. *Earth System Science Data*, 12, 2043-2060.
- Hersbach, H., Bell, B., Berrisford, P., et al. (2020). The ERA5 global reanalysis. *Quarterly Journal of the Royal Meteorological Society*, 146, 1999-2049.
- Flood years and the Bahadurabad danger level: FFWC gauge records as reported in published studies and news, listed in the repo's [flood_truth_sources.md](https://github.com/razwanabdullah/driftwatch/blob/main/flood_truth_sources.md).

Data credits: [flood and weather data by Open-Meteo.com](https://open-meteo.com/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). Contains modified Copernicus Emergency Management Service and Copernicus Climate Change Service information 2026.
