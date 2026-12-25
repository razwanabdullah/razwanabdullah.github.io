---
title: "How my team and I cut loan repayment reconciliation from days to minutes at a Bangladeshi bank"
description: "A fintech PM's story of automating bulk loan repayment reconciliation for a nano-loan product with 320k workers onboarded in Bangladesh: from 2–3 days to minutes."
tags: [fintech, digital lending, Bangladesh, process automation, banking operations, product management]
date: 2026-12-07
image: /blog/og/loan-repayment-reconciliation-automation.jpg
---
> **In short:** our nano-loan product reached hundreds of thousands of workers, but every repayment still waited 2 to 3 days for someone to match it manually. My team and I automated that step. It now takes minutes. The trick wasn't clever matching. It was making sure payments arrived already correct.

Picture a factory worker who repaid her small loan on time, straight from her wages.

A few days later she opens the app and her loan still shows as open. She did everything right. The bank just hadn't caught up.

That gap, between paying and being *seen* to have paid, is what this story is about.

Nobody downloads a lending app because its reconciliation is fast. Borrowers never see it, and most roadmaps never mention it. But when a product grows, this is exactly where days disappear.

## One payment, thousands of loans

PrimeAgrim is Prime Bank's digital nano-loan product for blue-collar workers, mostly in garment factories. Every loan is under USD 100, and since I took over running the product in June 2024, about 320,000 workers have been onboarded to it.

It works through employers. The bank checks each partner company's finances, and that company's workers can then borrow in the app. When repayments fall due, the employer deducts them from wages and sends the bank **one bulk payment** for all of its borrowers.

For the employer, that's easy: one transfer. For the bank, it's where the work starts. That single payment has to be split and matched against every individual loan it covers. Only then can each loan be marked as repaid.

## Why "a few days" was a real problem

For a long time, that matching sat outside the product. Each bulk payment was handed to a separate back-office team, who reconciled it manually. They were careful, and it worked. But it took 2 to 3 days, every time.

At small volume, that's a footnote. At ours, it meant:

- **Loans that looked unpaid when they were paid.** A worker who had repaid could still see an open loan.
- **Workload that grew with every partner.** Each new employer meant more bulk payments to match manually. Growth and back-office effort rose together.
- **Room for human error.** Matching thousands of lines manually is exactly where mistakes creep in.

That second point is why I treated this as a product problem, not an operations one. If every new partner makes the back office slower, the product has a ceiling.

The regulator is pointing the same way. Bangladesh Bank's May 2026 e-loan framework expects everything from onboarding to repayment and recovery to run as one end-to-end digital process ([New Age](https://www.newagebd.net/post/banking/299499/bb-allows-banks-to-offer-e-loans-of-up-to-tk-50000)). A manual step in the middle of repayment doesn't fit that future.

## Before and after

![Loan repayment reconciliation before and after automation: from a manual back-office hand-off taking 2 to 3 days, to exact portal invoices matched automatically in minutes](/blog/diagrams/reconciliation-before-after.svg)

## What we actually changed

I can't share internal system details, but the decisions that mattered would apply to any team facing this.

**1. We stopped mismatches before they could happen.**
Reconciliation pain usually comes from payments that don't add up: a little short, a little over, or a total nobody can explain. You can build clever logic to untangle those after the fact. We removed the cause instead.

Partner companies now have their own access to a portal. They can see the loans their workers have taken, and they generate the repayment invoice themselves. So they pay the exact amount due, and every bulk payment arrives already matching what the bank expects.

That one change made everything after it simpler.

**2. We took the hand-off out completely.**
With payments arriving correct, the system could match each bulk payment to the individual loans automatically. No more sending it to another team and waiting.

**3. We tested it like money, because it is money.**
A reconciliation error is a financial error. Releases were tested carefully before go-live, and testing continued after.

**4. We shipped it inside a bigger release.**
The automation went live as part of PrimeAgrim 2.0 in November 2026, together with a new app interface and a round of general fixes.

## The result

- **From 2–3 days to minutes** to reconcile each bulk repayment.
- **No manual hand-off.** Bulk repayments from corporate partners no longer wait in another team's queue.
- **Room to grow.** A new partner company no longer means more manual matching.

This was a team result. Partner development teams built it, QA tested it, and a business analyst helped turn process knowledge into clear rules. I owned the problem and drove it through to release.

## Four lessons for fintech product managers

**Map your manual steps before your next feature.** Follow one transaction from application to final repayment and note every point where a person has to step in. One of them is probably costing you days.

**Describe the cost in your users' words.** "Back-office efficiency" rarely wins a priority meeting. "Workers who've repaid still see an open loan" usually does.

**Fix the input before you automate the output.** The easiest exception to handle is the one that never happens. Letting partners pay the exact amount due did more for reliability than any matching logic could.

**Give the team the credit.** Automation like this crosses departments. It only works when everyone involved trusts it.

The best product work isn't always the part users see. Sometimes it's the wait they never notice anymore.

If you work on lending, payments or banking operations in Bangladesh or other emerging markets, I'd love to hear how you handle reconciliation at scale. There's more on the product in my [PrimeAgrim case study](/case-studies/primeagrim/), and the bigger picture in [what 320,000 garment workers taught me](/blog/nano-loans-digital-lending-bangladesh/).
