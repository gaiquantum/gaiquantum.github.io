---
layout: post
title: "[Market Data] December 21 — KOSPI, US weekly performance, Treasury yields, commodities and FX at a glance"
date: 2026-12-21 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-21-market-data.html
---
## Korean stocks (close, December 18)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,150.48** | −3.18 (−0.06%) |
| KOSDAQ | **746.92** | +3.46 (+0.47%) |
| USD/KRW | **1,338.1** | −6.7 won |

The KOSPI's intraday range was 5,113.76–5,236.44.

| KOSPI net buying by investor | BusinessKorea | Economic Times |
|---|---|---|
| Foreigners | −KRW 293.7 bn | −KRW 604.3 bn |
| Institutions | +KRW 422.8 bn | +KRW 571.8 bn |
| Individuals | −KRW 200.8 bn | −KRW 67.9 bn |

The two outlets tallied at different times, so the figures differ. The direction is the same (foreigners selling, institutions buying), and foreigners have been net sellers for 11 straight sessions. On the KOSDAQ, foreigners (+KRW 72.4 bn) and institutions (+KRW 105.8 bn) were both net buyers (BusinessKorea).

| Key stocks | Close | Change |
|---|---|---|
| Samsung Electronics | KRW 178,100 | −0.50% |
| SK hynix | KRW 1,225,000 | +0.08% |
| Hyundai Motor | KRW 272,500 | +2.83% |
| Hyundai Mobis | KRW 412,000 | +5.64% |

## US stocks (close, December 18)

| Index | Close | Daily change | Weekly change |
|---|---|---|---|
| Dow Jones | 49,574.63 | +600.84 (+1.23%) | +1.19% |
| S&P 500 | 7,301.33 | +104.73 (+1.46%) | +3.33% |
| Nasdaq Composite | 24,888.18 | +468.00 (+1.92%) | +5.51% |
| Russell 2000 | 2,687.17 | +19.31 (+0.72%) | +1.55% |
| Philadelphia Semiconductor | 10,194.41 | +0.14% | |
| VIX | 17.39 | prior 20.38 | |
| SPY (S&P 500 ETF) | $727.39 | +10.59 (+1.48%) | |

| Key stocks | Close | Change |
|---|---|---|
| Micron | $806.37 | −6.2% |
| Nvidia | $141.22 | +2.5% |
| CrowdStrike | $255.14 | +5.8% |
| Fortinet | $189.82 | +5.8% |
| Palo Alto Networks | $487.45 | +4.6% |
| Darden Restaurants | $245.37 | +6.0% |

Indices, stocks and VIX from The Company Chronicle; SPY from FMP.

## US Treasury yields (Treasury, December 18)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.42% | +2bp |
| 6-month | 4.61% | +1bp |
| 1-year | 4.74% | +1bp |
| 2-year | 4.81% | 0bp |
| 5-year | 4.82% | 0bp |
| 10-year | 4.98% | −1bp |
| 30-year | 5.37% | −1bp |

The 10-year minus 2-year spread is +17bp.

## Commodities and FX

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,669.30 | −1.7% | The Company Chronicle |
| Gold futures (weekend quote) | $3,677.90 | | FMP |
| WTI | about $80.95 | −0.7% | around 4:30 p.m. (The Company Chronicle) |
| Dollar index | about 106.1 | | The Company Chronicle |

## Economic calendar this week

| Date | Release |
|---|---|
| Wed 23 | US third-quarter GDP |
| Wed 23 | US weekly initial jobless claims |

## Commentary

- **US weekly recovery**: The Nasdaq rose 5.51% and the S&P 500 3.33% on the week, recovering much of the mid-December slump. The VIX fell to 17.39, leaving the "fear zone".
- **Leadership is rotating**: Micron fell 6.2%, while cybersecurity (CrowdStrike and Fortinet +5.8%) and consumer names (Darden +6.0%) rose. The rally is broadening beyond chips.
- **Korea pauses**: The KOSPI was flat (−0.06%) and foreigners were net sellers for an 11th straight session. Autos such as Hyundai Motor and Hyundai Mobis were strong.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.62% | −1.05 | 0.00 | 0.129 | 8.9bp | 4.70% | 5.07% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+11.6bp), and the richest is the 3-month (−16.7bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 4.98%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.86% (4.27–5.45%) | 4.55% (3.48–5.63%) | 39.5% (± 0.10 pp) | 2.23× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 222,786 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Broadening is a good sign**: When a rally spreads from a few chipmakers to many sectors, it tends to last longer. Rather than concentrating in chips, spreading across software, consumer and autos makes sense.
- **Stay alert on rates**: The 10-year is at 4.98%, just under 5%. A strong Q3 GDP next week could push it back above 5%, so keep duration neutral.

**Sources:** [BusinessKorea (in Korean)](https://www.businesskorea.co.kr/news/articleView.html?idxno=284173), [Economic Times (in Korean)](https://www.ket.kr/news/article.html?no=42788), [Sisa Journal-e (in Korean)](https://www.sisajournal-e.com/news/articleView.html?idxno=425890), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
