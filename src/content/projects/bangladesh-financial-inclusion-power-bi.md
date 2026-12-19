---
title: Bangladesh Financial Inclusion Dashboard
summary: 82% of adults in Bangladesh own a phone, but only 43% have an account. A Power BI report on who is left out, how people pay, save and borrow, and how Bangladesh compares with its neighbours, built on World Bank survey data.
domain: Data and analytics
stack: [Power BI, DAX, Power Query, Python, D3.js]
order: 6
links:
  demo: /projects/bangladesh-financial-inclusion-dashboard/
  repo: https://github.com/razwanabdullah/bangladesh-financial-inclusion-powerbi
image:
  src: /projects/findex-overview.jpg
  alt: The Overview page of the Power BI report. Cards show 43.3% account ownership, 20.8% mobile money, 33.9% digital payments and 82.4% phone ownership for Bangladesh in 2024, beside a line chart against South Asia and a bar chart of five countries.
  caption: The Overview page in Power BI Desktop. Bangladesh is the darker bar on the right.
metrics:
  - { value: '43.3%', label: 'adults with an account, 2024' }
  - { value: '39 pts', label: 'gap between phone and account ownership' }
snippet:
  file: dax/measures.dax
  code: |
    Account Change (pts) =
    IF (
        NOT ISBLANK ( [Account %] )
            && NOT ISBLANK ( [Account % Previous Wave] ),
        ( [Account %] - [Account % Previous Wave] ) * 100
    )
architecture:
  - { name: 'World Bank API', detail: 'Global Findex, source 28, CC BY 4.0' }
  - { name: 'Python', detail: 'Tidy extract and star schema' }
  - { name: 'Power BI model', detail: '1 fact table, 3 dimensions, 953 data points' }
  - { name: '32 DAX measures', detail: 'Gaps, change between survey waves, benchmarks' }
  - { name: 'Five-page report', detail: 'Access, payments, gaps, credit, takeaways' }
---

## The question

Bangladesh is known for mobile money, yet the World Bank's 2024 survey shows account ownership falling from 52.8% of adults in 2021 to 43.3%, while South Asia rose to 77.6%. Most adults already carry the device a digital account needs, so the gap between phones and accounts is the market a mobile-first product could reach.

I work on digital lending and payment integrations, so I built this report the way I'd want a product team to use it: each page answers one question, and the last page turns the numbers into decisions about who to reach first and which barrier a product can actually remove.

## The report

Five pages, each answering one question. Every analysis page has four KPI cards for Bangladesh in 2024, a trend line against South Asia, lower middle income countries and the world, and a 2024 ranking of the five South Asian countries with Bangladesh highlighted. The Overview page is at the top of this page.

### Mobile money: is it still Bangladesh's strength?

<figure class="shot"><div class="frame"><img src="/projects/findex-mobile-money.jpg?v=1" alt="The Mobile money page. Cards show mobile money down 8.2 points to 20.8%, digital payments at 33.9% and merchant payments at 2.8%, beside a trend line and a 2024 bar chart where India leads Bangladesh." loading="lazy" decoding="async" /></div><figcaption>Mobile money fell to 20.8% of adults in 2024 as South Asia caught up, and India (23.1%) now leads Bangladesh.</figcaption></figure>

### Who is left out?

<figure class="shot"><div class="frame"><img src="/projects/findex-who-is-left-out.jpg?v=1" alt="The Who is left out page. Cards show 33.3% of women and 53.5% of men with an account, a 20.2-point gender gap and a 12.6-point income gap, beside the gender gap trend and a 2024 bar chart." loading="lazy" decoding="async" /></div><figcaption>Women trail men by 20 points on accounts. Of the five countries in the report, only Pakistan has a wider gap.</figcaption></figure>

### How do people save and borrow?

<figure class="shot"><div class="frame"><img src="/projects/findex-savings-credit.jpg?v=1" alt="The Savings and credit page. Cards show 20.4% saved, 70.3% borrowed, 1.7% got a mobile loan and a 39.1-point gap between phone and account ownership, beside the saving trend and a 2024 bar chart." loading="lazy" decoding="async" /></div><figcaption>70% borrowed in the past year, but only 20% saved and under 2% got a loan through their phone. Bangladesh saves least of the five countries.</figcaption></figure>

### What does it mean for a product team?

<figure class="shot"><div class="frame"><img src="/projects/findex-findings.jpg?v=1" alt="The Findings page, listing five takeaways for a product team and a sources and method note." loading="lazy" decoding="async" /></div><figcaption>Five takeaways, from the 39-point gap between phones and accounts to informal credit, with sources and method.</figcaption></figure>

## What the data shows

| Finding | 2024 survey |
| --- | --- |
| Adults who own a mobile phone | 82.4% |
| Adults with any account | 43.3% |
| Mobile money accounts | 20.8%, down from 29.0% in 2021 |
| Gender gap in account ownership | 20.2 points |
| Adults who borrowed money | 70.3% |
| Adults who received a loan by phone | 1.7% |

The survey records what changed, not why, so the report doesn't attribute causes.

## How it's built

Indicators come from the World Bank Indicators API and are reshaped in Python into a star schema: one fact table (country, survey year, indicator, value) and dimensions for country, year and indicator. Demographic splits such as women, men or the poorest 40% sit on the indicator dimension instead of in extra columns, so one set of measures works for every group.

Findex surveys are irregular (2011, 2014, 2017, 2021, 2024), so "previous period" in DAX means the previous survey wave, not the previous year.

## Decisions I made

- **Benchmarks, not just neighbours.** South Asia, lower middle income countries and the world sit beside the five countries, so a number always has context.
- **Gaps in percentage points.** Gender, income and phone-to-account gaps are shown as point differences, which reads more clearly than ratios.
- **Public data only.** No bank or employer data is used.

*Data: World Bank, The Global Findex Database 2025, CC BY 4.0.*

## References

1. Klapper, L., Singer, D., Starita, L. and Norris, A. (2025). *The Global Findex Database 2025: Connectivity and Financial Inclusion in the Digital Economy*. World Bank. [hdl.handle.net/10986/43438](https://hdl.handle.net/10986/43438)
2. World Bank (2025). *Global Financial Inclusion (Global Findex) Database*. World Bank Data Catalog. Licensed under CC BY 4.0. [datacatalog.worldbank.org](https://datacatalog.worldbank.org/search/dataset/0039935/global-financial-inclusion-global-findex-database)
3. World Bank. *Indicators API* (source 28, Global Findex). World Bank Data Help Desk. [datahelpdesk.worldbank.org](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation)
4. Abdullah, R. (2026). *Bangladesh Financial Inclusion Dashboard*: Power BI file, data and DAX measures. GitHub. [github.com/razwanabdullah/bangladesh-financial-inclusion-powerbi](https://github.com/razwanabdullah/bangladesh-financial-inclusion-powerbi)
5. Creative Commons. *Attribution 4.0 International (CC BY 4.0)*. [creativecommons.org/licenses/by/4.0](https://creativecommons.org/licenses/by/4.0/)
