---
title: "It started with Tk 1: what Bangladesh's December cyberattacks should teach every organisation"
description: "At least 34 lenders restricted online banking in December 2026. What is confirmed, what is disputed, and the practical steps every organisation can take now."
tags: [cybersecurity, Bangladesh, banking, digital payments, risk management]
date: 2026-12-23
image: /blog/og/bangladesh-cyberattacks-december-2026.jpg
---
> I work at Prime Bank. The views here are my own, not the bank's, and are based only on public reporting as of 23 December 2026. This article will be updated as investigations conclude.

The first transfer was reportedly for Tk 1. The next was for Tk 100. Then came the real ones, [up to 20 from each account](https://en.prothomalo.com/bangladesh/ux3s1e8pl0).

That is how attackers are said to have gone after six customers of Bangladesh Development Bank (BDBL) on 19 December. The bank's managing director says [none of the transfers succeeded](https://www.thedailystar.net/news/crime-justice/news/cyber-threats-jolt-banks-awake-4366636). By then, though, customers at other banks had already lost money.

Over the next two days, much of the country's online banking went dark. At least [34 lenders](https://www.thedailystar.net/news/crime-justice/news/cyber-threats-jolt-banks-awake-4366636) suspended or restricted their services. People who had stopped visiting branches found themselves queuing in them again. Bangladesh Bank [named 14 institutions](https://en.prothomalo.com/business/24axb06k21) as targets.

The headlines blamed artificial intelligence. The early findings tell a more uncomfortable story, about software nobody updated, passwords that leaked and warnings that arrived in time.

## Two break-ins, one unanswered question

At 6:18pm on 30 November, someone [broke into a server](https://www.thedailystar.net/news/crime-justice/news/servers-natl-data-centre-were-attackers-crosshairs-4367501) at the Bangladesh Agricultural Research Council. It ran mapping software, hardly an obvious prize. Five days later, at 3:25am, intruders were trying to log in to servers at the National Data Centre.

Meanwhile, money was leaving bank accounts. Islami Bank customers [lost about Tk 38 lakh](https://bdnews24.com/business/3tx32yzu7j) on 3 December and were later refunded. On 16 and 17 December, attackers reached [about 3,600 accounts](https://www.thedailystar.net/news/crime-justice/news/cyber-threats-jolt-banks-awake-4366636) at Krishi Bank.

It is tempting to join the dots. Officials have not. Their joint statement [does not say whether the two are connected](https://www.thedailystar.net/news/crime-justice/news/servers-natl-data-centre-were-attackers-crosshairs-4367501), and the official report notes that [no bank server is hosted](https://bdnews24.com/business/3tx32yzu7j) at the data centre.

![Two attack tracks ran in parallel. Government systems: an unpatched server on 30 November, login attempts at the National Data Centre on 5 December, then 72 servers cleaned or rebuilt. Banks: way in still being investigated, rapid transfers from 3 to 19 December, then money lost and services cut. Officials have not said whether the two are connected.](/blog/diagrams/december-cyberattack-tracks.svg)

The damage may reach well beyond the stolen money. Remittances for 1–20 December came to [$1.71 billion, down from $2.17 billion](https://en.prothomalo.com/bangladesh/ux3s1e8pl0) a year earlier, a fall of about 21%. How much of that is due to the outages, nobody has yet shown.

## Four things we still don't know

Be wary of anyone who sounds certain. Even the size of the biggest theft varies ninefold, depending on whom you ask.

| Question | One account | Another account |
| --- | --- | --- |
| How much was taken from Krishi Bank? | [About Tk 27 crore](https://www.thedailystar.net/business/news/bangladesh-bank-orders-banks-audit-cyberattack-losses-4367886), according to The Daily Star | [Nearly Tk 3 crore](https://www.dailywaadaa.com/banking/2026/12/21/nearly-3-crore-taka-stolen-from-krishi-bank-accounts-in-cyberattacks), according to an unnamed bank official a day or two earlier |
| Did the BDBL transfers succeed? | [Six accounts were drained](https://en.prothomalo.com/bangladesh/ux3s1e8pl0), according to Prothom Alo | [None succeeded](https://www.thedailystar.net/news/crime-justice/news/cyber-threats-jolt-banks-awake-4366636), according to the bank's managing director |
| Was AI used? | The central bank's first assessment calls the operation [powered by AI](https://asianews.network/ai-driven-cyberattacks-pound-digital-banking-in-bangladesh/) | The technical report infers it from speed and automation and says it is [not confirmed](https://bdnews24.com/technology/pt3yae28fy) |
| Where did it come from? | [Inside Bangladesh](https://asianews.network/ai-driven-cyberattacks-pound-digital-banking-in-bangladesh/), according to the central bank | [External sources](https://asianews.network/ai-driven-cyberattacks-pound-digital-banking-in-bangladesh/), according to Nagad, describing attempts on its own systems |

One reassuring finding needs careful reading. Investigators found [no clear evidence](https://www.thedailystar.net/news/crime-justice/news/servers-natl-data-centre-were-attackers-crosshairs-4367501) that personal or financial data was stolen from government systems. That result is preliminary, and it does not cover the banks.

## Five open doors

### 1. The fix nobody installed

The flaw in that mapping server was no secret. A fix came out in July 2024, yet it stayed [unpatched for more than two years](https://bdnews24.com/technology/pt3yae28fy). The institution had reportedly been warned.

The same flaw let attackers into a US federal agency in 2024. The [American review](https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-266a) found slow patching, an untested response plan and alerts that nobody was continuously checking. The lesson was published more than a year before Bangladesh had to learn it again.

### 2. One weak server, 4,000 neighbours

The National Data Centre houses [more than 4,000 servers](https://bdnews24.com/technology/pt3yae28fy), and each institution looks after its own applications. Attackers used the internal network to move from one public body towards others. When many tenants share a building, one unlocked door is everybody's problem.

### 3. "Just read me the code"

Sometimes nobody needs to break in. Islami Bank says its customers were [tricked into sharing one-time passwords](https://en.prothomalo.com/bangladesh/ux3s1e8pl0). The official report also lists [leaked administrator credentials](https://bdnews24.com/business/3tx32yzu7j) and password-stealing malware on bank staff computers.

Any code a customer can read aloud, a fraudster can use.

### 4. The Tk 1 alarm that should ring

A Tk 1 transfer to a stranger, then Tk 100, then a burst of 20. That pattern is a signal, if someone is watching for it. So is money fanning out from one bank to [100 bank accounts and 3,500 bKash accounts](https://www.thedailystar.net/news/crime-justice/news/cyber-threats-jolt-banks-awake-4366636), as reported at Krishi Bank.

### 5. The warning that arrived first

Alerts went out on [17 November](https://en.prothomalo.com/bangladesh/ux3s1e8pl0) and [29 November](https://bdnews24.com/business/3tx32yzu7j). The first reported thefts came on 3 December. The central bank has [not concluded whether banks were negligent](https://en.prothomalo.com/business/local/73eyk9zbzt), but every organisation can put the question to itself: when an alert lands in your inbox, how many hours pass before someone acts on it?

## How to close them

Most of this needs discipline more than new technology. The advice draws on the [NCSA directive for banks](https://www.dhakatribune.com/bangladesh/428215/ncsa-issues-eight-point-cyber-security-directive) and the [official report](https://bdnews24.com/business/3tx32yzu7j); the timings are my own suggestion.

### This fortnight: shut the doors

- **Find everything that faces the internet.** Give each system an owner. If nobody claims it, switch it off.
- **Patch what attackers already use.** Start with public servers, VPNs and firewalls.
- **Check whether someone is already inside.** Look for unknown administrator accounts and odd outbound traffic, and keep the logs. A patch does not evict an intruder.
- **Reset powerful passwords** and require multi-factor authentication for administrators, remote access and email.

### This quarter: limit the damage

- **Build walls between systems.** An office laptop should have no direct route to core banking or SWIFT.
- **Let the night shift act.** Attackers knocked at 3:25am. Whoever is on duty needs authority to isolate a system without waiting for approval.
- **Prove you can recover.** Keep a backup attackers cannot alter, then time a full restoration.
- **Rehearse the first 24 hours.** That is how long banks have to report an incident to the national cyber agency.

### This year: raise the standard

- **Retire unsupported software** on a funded schedule.
- **Hold suppliers to your own rules** on patching, incident notice and audits.
- **Bring in independent testers** and check that every finding was really fixed.
- **Share what you see.** An account used to receive stolen money at one bank is a warning to all of them.

### For banks and mobile finance providers

| Risk seen in December | Control |
| --- | --- |
| OTPs obtained by deception | Approve transfers inside a registered app that shows the amount and the payee, instead of relying on SMS codes alone |
| Small test payments, then rapid transfers | Real-time limits on speed and number of transfers, with an automatic hold |
| Funds sent to new recipients | A short delay and a lower limit for first-time payees |
| Accounts used to receive stolen money | Stronger remote identity checks and cash-out limits on new accounts |
| Fake voice or video instructions | Confirm transfer requests through a separate channel |
| Every online service shut at once | Design services so that one channel can be stopped while others keep running |

### No security team? Start with four habits

Turn on automatic updates. Use multi-factor authentication for email and banking. Keep one backup offline. Have a second person approve payments.

Then slow down before opening that official-looking attachment. On 23 December, the government's response team warned of [malware disguised as government letters and meeting minutes](https://en.prothomalo.com/bangladesh/p3tmxwh7mb).

## Five questions for your next board meeting

If the answer to any of these is "we think so", you have found your first task.

1. How many days do we take to patch a critical flaw on a public-facing system?
2. How many administrator accounts still lack multi-factor authentication?
3. How long would it take us to spot an intruder and contain them?
4. When did we last restore everything from backup, and how long did it take?
5. Which security findings are overdue, and who owns them?

## What happens after the apps come back

Services will return. Trust may take longer. Bangladesh Bank says banks [must compensate customers](https://www.thedailystar.net/business/news/13-14-cyberattack-hit-institutions-had-servers-down-bangladesh-bank-4367741) whose losses came from the bank's own weaknesses, so customers will need clear answers about what failed.

Security specialist Tanvir Hassan Zoha called the government breach ["a story about how careless we were"](https://bdnews24.com/technology/pt3yae28fy). It is a harsh verdict, and also a hopeful one, because carelessness can be fixed.

Somewhere in your organisation there may be a forgotten server, an ignored alert or an update postponed since last year. Find it this week, before someone sends you Tk 1.

## Timeline: five weeks in 2026

| Date | Event |
| --- | --- |
| 17 Nov | The government's response team, BGD e-GOV CIRT, [warns of AI-driven attacks and credential theft](https://en.prothomalo.com/bangladesh/ux3s1e8pl0) |
| 29 Nov | Banks are [told to follow security guidance](https://bdnews24.com/business/3tx32yzu7j) after advice from the National Cyber Security Agency (NCSA) |
| 30 Nov | Attackers [exploit a GeoServer flaw](https://www.thedailystar.net/news/crime-justice/news/servers-natl-data-centre-were-attackers-crosshairs-4367501) at the Bangladesh Agricultural Research Council |
| 3 Dec | Islami Bank customers [lose about Tk 38 lakh](https://bdnews24.com/business/3tx32yzu7j); the bank later refunds them |
| 5 Dec | Unauthorised logins are [attempted on National Data Centre servers](https://www.thedailystar.net/news/crime-justice/news/servers-natl-data-centre-were-attackers-crosshairs-4367501) |
| 9 Dec | CIRT issues a [critical alert](https://www.thedailystar.net/news/technology/news/hackers-breach-government-systems-cirt-issues-critical-alert-4357501) on intrusions at several government bodies |
| 15 Dec | Sonali Bank is [reported hit](https://en.prothomalo.com/bangladesh/ux3s1e8pl0) and takes online transaction servers offline; its managing director [denies any attack](https://www.thedailystar.net/news/crime-justice/news/cyber-threats-jolt-banks-awake-4366636) |
| 16–17 Dec | Money is [taken from about 3,600 Krishi Bank accounts](https://www.thedailystar.net/news/crime-justice/news/cyber-threats-jolt-banks-awake-4366636) |
| 19 Dec | [Six accounts](https://www.thedailystar.net/news/crime-justice/news/cyber-threats-jolt-banks-awake-4366636) are targeted at Bangladesh Development Bank (BDBL) |
| 20–21 Dec | Banks across the sector suspend or restrict online services; NCSA issues an [eight-point directive](https://www.dhakatribune.com/bangladesh/428215/ncsa-issues-eight-point-cyber-security-directive) |
| 22 Dec | Bangladesh Bank names 14 institutions and [orders all banks to audit losses](https://www.thedailystar.net/business/news/bangladesh-bank-orders-banks-audit-cyberattack-losses-4367886) within two working days |
| 23 Dec | Inspectors report [servers down at 13 of the 14](https://www.thedailystar.net/business/news/13-14-cyberattack-hit-institutions-had-servers-down-bangladesh-bank-4367741) |

**The 14 institutions named by Bangladesh Bank:** [Sonali, Agrani, Krishi, BDBL, Janata (UAE operation), Islami, Dutch-Bangla, Prime, ONE, NRB, Padma, Citizens, Meridian Finance & Investment, and Nagad](https://asianews.network/ai-driven-cyberattacks-pound-digital-banking-in-bangladesh/). Being named does not establish a loss. Nagad says every attempt failed, and the managing director of Citizens Bank denies that his bank was attacked.

Investigations are still open. This article reflects public reporting up to 23 December 2026.

## Sources

- The Daily Star: [servers down at 13 of 14 institutions](https://www.thedailystar.net/business/news/13-14-cyberattack-hit-institutions-had-servers-down-bangladesh-bank-4367741), [National Data Centre attack](https://www.thedailystar.net/news/crime-justice/news/servers-natl-data-centre-were-attackers-crosshairs-4367501), [banks jolted by threats](https://www.thedailystar.net/news/crime-justice/news/cyber-threats-jolt-banks-awake-4366636), [audit order](https://www.thedailystar.net/business/news/bangladesh-bank-orders-banks-audit-cyberattack-losses-4367886), [CIRT critical alert](https://www.thedailystar.net/news/technology/news/hackers-breach-government-systems-cirt-issues-critical-alert-4357501)
- Asia News Network: [central bank's initial assessment](https://asianews.network/ai-driven-cyberattacks-pound-digital-banking-in-bangladesh/)
- bdnews24.com: [weaknesses found in banks](https://bdnews24.com/business/3tx32yzu7j), [unpatched government system](https://bdnews24.com/technology/pt3yae28fy)
- Prothom Alo English: [setback for digital transactions](https://en.prothomalo.com/bangladesh/ux3s1e8pl0), [14 institutions named](https://en.prothomalo.com/business/24axb06k21), [compensation rules](https://en.prothomalo.com/business/local/73eyk9zbzt), [fake government documents](https://en.prothomalo.com/bangladesh/p3tmxwh7mb)
- Dhaka Tribune: [NCSA eight-point directive](https://www.dhakatribune.com/bangladesh/428215/ncsa-issues-eight-point-cyber-security-directive)
- Daily Waadaa: [Krishi Bank theft](https://www.dailywaadaa.com/banking/2026/12/21/nearly-3-crore-taka-stolen-from-krishi-bank-accounts-in-cyberattacks)
- US Cybersecurity and Infrastructure Security Agency: [advisory AA25-266A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-266a)
