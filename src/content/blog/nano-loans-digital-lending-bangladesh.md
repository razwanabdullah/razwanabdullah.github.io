---
title: "What 320,000 nano-loan borrowers taught me about digital lending in Bangladesh"
description: "Lessons from running and growing PrimeAgrim, a digital nano-loan product for garment workers in Bangladesh: 320k borrowers, USD 812k disbursed, loans under USD 100."
tags: [digital lending, fintech, Bangladesh, nano-loans, financial inclusion, product management]
date: 2026-12-14
image: /blog/og/nano-loans-digital-lending-bangladesh.jpg
---
> **In short:** for two and a half years I've run and grown PrimeAgrim, Prime Bank's nano-loan product for garment workers. 320,000 borrowers and about USD 812,000 later, my biggest lessons weren't about the app. They were about loan size, trust, wallets and the back office.

Picture a sewing machine operator in a garment factory outside Dhaka.

Her child needs medicine. Payday is nine days away. She needs about BDT 5,000, roughly USD 40. A bank branch is out of the question: she can't leave the production line, and she has no credit history to show anyway.

So she opens an app on her phone, applies, and the money lands in her bKash wallet almost instantly.

That's digital lending in Bangladesh when it works. And it's the problem I've spent the last two and a half years on.

## The numbers, and what they hide

PrimeAgrim was already live when I joined Prime Bank in June 2024. My job was to run it and grow it. Since then:

- **About 320,000 workers** have borrowed through it.
- **About BDT 10.1 crore (USD 812,000)** has been disbursed.
- **Every single loan** has been under USD 100.

Big totals, tiny loans. That gap is where almost everything I learned comes from. Here are the six lessons that stuck.

## 1. A small loan isn't a weaker product. It *is* the product.

Bangladesh Bank allows this kind of lending up to BDT 50,000, about USD 400. In May 2026 it published the country's first full framework for "e-loans": up to BDT 50,000, repaid within 12 months, and digital from onboarding to recovery ([New Age](https://www.newagebd.net/post/banking/299499/bb-allows-banks-to-offer-e-loans-of-up-to-tk-50000)).

We stay far below that ceiling, on purpose.

A garment worker rarely needs a big loan. She needs a small amount, fast: a medical bill, school fees, a bus ticket home for Eid, a gap before payday. A small loan is easy to say yes to, easy to repay from wages and easy to explain on one screen.

Product managers love to treat a higher limit as a feature. In nano-lending, the low limit is the feature. It keeps the decision simple for the borrower and the risk small for the bank.

> **Design the loan around the moment of need, not around the maximum the regulator allows.**

## 2. When there's no credit score, borrow someone else's trust

Bangladesh's garment industry employs more than four million people and earns about four-fifths of the country's exports ([AFP](https://www.afp.com/en/bangladesh-garment-workers-win-wage-rise-after-weeks-protests)). Most of those workers have no formal credit history, so a classic credit score has nothing to work with.

PrimeAgrim doesn't try. It doesn't score individual workers at all.

Instead, the bank checks each partner company's finances before signing it up. Once a company is approved, its workers can borrow. The employer becomes the distribution channel and the risk filter at the same time.

![How a PrimeAgrim nano-loan moves: Prime Bank checks the employer's finances, the employer shares verified worker e-KYC, the worker gets the loan instantly to a bank account or bKash, and the employer sends one bulk repayment from wages](/blog/diagrams/primeagrim-loan-flow.svg)

The model has three big strengths:

- **Reach.** One approved employer can bring thousands of eligible workers at once.
- **Repayment.** Employers deduct repayments from wages and send them to the bank, so nobody has to chase individual borrowers.
- **Speed.** With no individual scoring, approval doesn't keep anyone waiting.

And one honest trade-off: growth depends on signing and keeping good partner companies. Business development matters as much as the app.

> **In markets without credit data, find a partner who already knows the borrower and already handles their money.**

## 3. Pay people where their money already lives

Workers can borrow whether or not they're paid through payroll at Prime Bank. The money goes straight to their bank account or their bKash wallet.

That second option matters more than it sounds. Bangladesh has around 245 million registered mobile financial services accounts, more than one per person, and bKash carries most of that traffic ([Insurance News BD](https://eng.insurancenewsbd.com/article/news/6637)). Garment workers moved to mobile wages faster than most: during the pandemic, factories had to pay wages digitally to receive government stimulus funds ([World Economic Forum](https://www.weforum.org/stories/technological-innovation/bangladesh-ready-made-garments-digital-payment)).

For many of our borrowers, the phone *is* the bank. Asking them to open a new account just to receive USD 40 would add friction exactly where we can least afford it.

> **Every extra account, form or branch visit you ask for loses borrowers.**

## 4. "Instant" is built long before the borrower taps Apply

PrimeAgrim is fully digital. Workers apply themselves and the money arrives instantly. But that instant moment rests on work done much earlier.

The employer supplies each worker's e-KYC to the bank, and only workers whose national ID has been verified with the Election Commission can borrow. Identity is settled before the worker ever opens the app, so the loan journey itself can be a few taps.

> **A fast digital journey is usually a slow, careful data journey that someone finished earlier.**

## 5. At scale, the bottleneck moves to the back office

This is the lesson I didn't see coming.

Employers repay in one bulk payment that covers many workers. Someone then has to match that payment to each individual loan. For a long time, that was done manually by a separate back-office team, and every bulk payment took 2 to 3 days to clear.

At a few hundred loans, that's an annoyance. At hundreds of thousands, it means loans that look unpaid when they're paid, more follow-up, and more room for error.

My team and I automated it. Reconciliation that took days now takes minutes, with no manual hand-off. It went live with PrimeAgrim 2.0 in November 2026, along with a new app interface and a round of fixes. (I wrote up [how we did it](/blog/loan-repayment-reconciliation-automation/) separately.)

None of that shows on the app's home screen. All of it shows in how well the product scales.

> **The manual step that quietly costs days is often worth more than your next feature.**

## 6. Running a product is harder than launching one

Launches get the applause. But most of the value in a lending product is created after launch: testing every release, fixing what breaks, updating processes as volume grows and keeping partners happy.

I didn't launch PrimeAgrim. I made it work better while it grew. I've come to think that's the rarer skill. Plenty of teams can ship version one. Fewer can improve a live financial product, with real money and real borrowers, without breaking it.

## If you're building digital lending in an emerging market

1. Keep the loan small and the journey short.
2. Borrow trust from someone who already has it, like an employer.
3. Pay out to the wallets people already use.
4. Do the identity work before the borrower arrives.
5. Treat back-office automation as product work, because it is.

Behind every one of those 320,000 loans is someone like that sewing machine operator, who needed a little money quickly and got it without leaving work. That's the part of this job I'm proudest of.

If you work on digital lending, financial inclusion or payments in Bangladesh or similar markets, I'd love to compare notes. You'll find more of my work, including a [PrimeAgrim case study](/case-studies/primeagrim/), at [razwanabdullah.github.io](https://razwanabdullah.github.io).

---

*USD amounts are converted from BDT at about 124 BDT to 1 USD (December 2026). Figures cover my time on the product, from June 2024.*
