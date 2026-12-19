---
title: "82% of adults in Bangladesh own a phone. Only 43% have an account."
description: "What the World Bank's Global Findex 2025 says about financial inclusion in Bangladesh: account ownership fell to 43.3%, mobile money shrank, women trail men by 20 points, and almost no one borrows by phone. Findings from my Power BI dashboard."
tags: [financial inclusion, Bangladesh, mobile money, Power BI, data analytics, fintech]
date: 2026-12-16
image: /blog/og/bangladesh-phones-without-accounts-findex.jpg
---
> **In short:** I was curious where Bangladesh really stands on financial inclusion, so I did some digging in the World Bank's latest Global Findex survey and built a Power BI dashboard from it. Here's what I found: most adults already carry a phone, but fewer than half have an account, and that share went down between 2021 and 2024.

Bangladesh is often held up as a mobile money success story. So I expected the newest survey to show steady progress.

It doesn't. In 2021, 52.8% of adults had an account at a bank, a financial institution or a mobile money provider. In 2024 it was 43.3%. Over the same years, South Asia as a whole rose to 77.6%.

I built a five-page dashboard to look at that gap from different angles. These are the five things that stood out.

## 1. The phone is there. The account isn't.

82.4% of adults in Bangladesh own a mobile phone. Only 43.3% have an account. That's a gap of 39 points.

For anyone building a digital financial product, this is the most important number in the report. The device a digital account needs is already in most people's pockets. The missing piece is the account itself.

![The Overview page of the dashboard: cards for account ownership, mobile money, digital payments and phone ownership in 2024, a trend line against South Asia, and a bar chart of five South Asian countries](/projects/findex-overview.jpg)

> **The reachable market isn't people without phones. It's people with phones and no account.**

## 2. Mobile money lost its lead

Mobile money accounts fell from 29.0% of adults in 2021 to 20.8% in 2024. Bangladesh used to lead South Asia on this measure. Now South Asia sits at 21.9%, and India at 23.1%.

Digital payments tell a similar story at a smaller scale. 33.9% of adults made or received a digital payment, but only 2.8% paid a merchant digitally.

![The Mobile money page: mobile money down 8.2 points to 20.8%, with India now ahead of Bangladesh](/projects/findex-mobile-money.jpg)

The survey records what changed, not why. So I'd treat this as a question to dig into, not a conclusion. But it does suggest that having mobile money once is no guarantee of keeping it.

## 3. Women are furthest behind

33.3% of women in Bangladesh have an account, against 53.5% of men. That's a 20-point gap. Across South Asia as a whole, the gap is about 5 points.

Of the five South Asian countries in the dashboard, only Pakistan has a wider gap. There's also a 12.6-point gap between richer and poorer adults.

![The Who is left out page: account ownership for women and men, the gender and income gaps, and a country comparison](/projects/findex-who-is-left-out.jpg)

> **A product that works for the average user can still miss half the people it's meant for.**

## 4. People borrow a lot, but almost never by phone

70.3% of adults borrowed money in the past year. Only 1.7% got a loan through their phone. And only 20.4% saved any money, the lowest of the five countries.

So borrowing is common, but it happens almost entirely outside digital channels. That's a large gap between how people already manage money and what digital products offer them.

![The Savings and credit page: 70% borrowed, 20% saved and under 2% got a loan by phone](/projects/findex-savings-credit.jpg)

## 5. What this means for a product team

If I were planning a product for Bangladesh from this data alone, I'd start with three questions:

- **Who owns a phone but has no account,** and what stops them from opening one?
- **Why did mobile money accounts fall,** and what would bring those users back?
- **What would a phone loan need** to compete with the ways people already borrow?

None of these has an answer in the survey. But each one is a sharper place to start than "increase digital adoption".

## How I built it

The data comes from the World Bank Indicators API, reshaped in Python into a star schema, with 32 DAX measures for gaps, change between survey waves and comparisons with South Asia, lower middle income countries and the world. Findex surveys only run every few years (2011, 2014, 2017, 2021 and 2024), so "previous period" in the report means the previous survey, not the previous year.

You can see every page on the [project page](/projects/bangladesh-financial-inclusion-power-bi/), and the data, measures and the Power BI file are on [GitHub](https://github.com/razwanabdullah/bangladesh-financial-inclusion-powerbi).

*Disclaimer: All data is public (World Bank, The Global Findex Database 2025, CC BY 4.0). Figures are survey estimates for adults age 15 and over.*

## References

1. Klapper, L., Singer, D., Starita, L. and Norris, A. (2025). *The Global Findex Database 2025: Connectivity and Financial Inclusion in the Digital Economy*. World Bank. [hdl.handle.net/10986/43438](https://hdl.handle.net/10986/43438)
2. World Bank (2025). *Global Financial Inclusion (Global Findex) Database*. World Bank Data Catalog. Licensed under CC BY 4.0. [datacatalog.worldbank.org](https://datacatalog.worldbank.org/search/dataset/0039935/global-financial-inclusion-global-findex-database)
3. World Bank. *Indicators API* (source 28, Global Findex). World Bank Data Help Desk. [datahelpdesk.worldbank.org](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation)
4. Abdullah, R. (2026). *Bangladesh Financial Inclusion Dashboard*: Power BI file, data and DAX measures. GitHub. [github.com/razwanabdullah/bangladesh-financial-inclusion-powerbi](https://github.com/razwanabdullah/bangladesh-financial-inclusion-powerbi)
5. Creative Commons. *Attribution 4.0 International (CC BY 4.0)*. [creativecommons.org/licenses/by/4.0](https://creativecommons.org/licenses/by/4.0/)
