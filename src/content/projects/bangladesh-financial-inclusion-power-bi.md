---
title: Bangladesh Financial Inclusion Dashboard
summary: 82% of adults in Bangladesh own a phone, but only 43% have an account. A Power BI report on who is left out, how people pay, save and borrow, and how Bangladesh compares with its neighbours, built on World Bank survey data.
domain: Data and analytics
stack: [Power BI, DAX, Power Query, Python]
order: 5
links:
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

| Page | Question it answers |
| --- | --- |
| Overview | How included is Bangladesh today, and is it moving forward? |
| Mobile money and payments | How much inclusion runs on mobile money, and is it becoming everyday payments? |
| Who is left out | Which groups (women, the poorest, rural adults, the young) are furthest from an account? |
| Savings, credit and barriers | How do people save and borrow, and why do the unbanked say they have no account? |
| Product takeaways | What this means for a team building for people without an account |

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
