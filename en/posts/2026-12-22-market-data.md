---
layout: post
title: "[Market Data] December 22 — KOSPI, US stocks, Treasury yields, commodities, FX and the Christmas-week calendar at a glance"
date: 2026-12-22 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-22-market-data.html
---
## Korean stocks (close, December 21)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,290.34** | +139.86 (+2.72%) |
| KOSDAQ | **759.19** | +12.27 (+1.64%) |
| USD/KRW | **1,332.4** | −5.7 won |

The KOSPI's intraday range was 5,156.03–5,305.79, and turnover was KRW 14,524.5 billion.

| Net buying by investor | KOSPI | KOSDAQ |
|---|---|---|
| Foreigners | −KRW 421.0 bn | −KRW 102.5 bn |
| Institutions | +KRW 1,296.2 bn | +KRW 128.4 bn |
| Individuals | −KRW 907.6 bn | +KRW 4.6 bn |

Foreigners were net sellers of the KOSPI for a 12th straight session.

| Key stocks | Close | Change |
|---|---|---|
| Samsung Electronics | KRW 185,600 | +4.21% |
| SK hynix | KRW 1,247,000 | +1.80% |
| Hyundai Motor | KRW 314,000 | +15.23% |
| Samsung Life | | +7.37% |
| Samsung C&T | | +6.94% |

## US stocks (close, December 21)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 49,799.83 | +225.20 (+0.45%) |
| S&P 500 | 7,349.16 | +47.83 (+0.66%) |
| Nasdaq Composite | 25,017.28 | +129.10 (+0.52%) |
| Russell 2000 | 2,695.66 | +8.49 (+0.32%) |
| Philadelphia Semiconductor | 10,125.62 | −0.67% |
| VIX | 17.00 | prior 17.39 |
| SPY (S&P 500 ETF) | $731.48 | +4.09 (+0.56%) |

| Key stocks | Close | Change |
|---|---|---|
| GM | $91.43 | +7.44% |
| Ford | $12.50 | +5.40% |
| Alphabet | $290.16 | +2.7% |
| Broadcom | $399.79 | +2.2% |
| Amazon | $269.62 | +2.0% |
| Microsoft | $458.76 | +1.5% |
| Nvidia | $141.44 | +0.2% |
| AMD | $504.94 | −1.5% |

Indices, VIX and big tech from The Company Chronicle; GM and Ford from aktiencheck; SPY from FMP.

## US Treasury yields (Treasury, December 21)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.45% | +3bp |
| 6-month | 4.65% | +4bp |
| 1-year | 4.76% | +2bp |
| 2-year | 4.86% | +5bp |
| 5-year | 4.86% | +4bp |
| 10-year | 5.02% | +4bp |
| 30-year | 5.41% | +4bp |

The 10-year minus 2-year spread is +16bp. The move was close to a parallel rise across the curve.

## Commodities

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,634.70 | −43.20 (−1.17%) | FMP quote |
| February WTI | about $81.81 | +1.4% | late Monday (The Company Chronicle) |
| February Brent | about $90.77 | +0.8% | late Monday (The Company Chronicle) |

## Calendar this week

| Date | Event |
|---|---|
| Wed 23 | Final US third-quarter GDP, weekly initial jobless claims |
| Thu 24 | US stock markets close early at 1:00 p.m. ET |
| Fri 25 | US stock markets closed for Christmas |

## Commentary

- **Hyundai Motor +15%, KOSPI +2.7%**: Hyundai Motor (+15.23%) and Samsung Electronics (+4.21%) lifted the index, and in the US GM (+7.44%) and Ford (+5.40%) jumped too: autos were strong across the board.
- **A rise without foreigners**: Institutions bought ₩1.30 trillion while foreigners were net sellers for a 12th straight session. As last week, the rise was led by local institutions.
- **Parallel rise in yields**: Treasury yields rose about 4 bp across the curve, pushing the 10-year back above 5% at 5.02%. As risk appetite returned, demand for safe assets eased.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.65% | −1.05 | 0.01 | 0.134 | 9.1bp | 4.73% | 5.11% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+12.9bp), and the richest is the 3-month (−16.9bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 5.02%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.90% (4.31–5.49%) | 4.58% (3.51–5.66%) | 43.5% (± 0.10 pp) | 2.31× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 230,544 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **A rerating of autos?**: Korean and US automakers rising together hints at a rerating of the whole sector. After a 15% one-day jump volatility rises, though, so waiting for a pullback beats chasing.
- **10-year back above 5%**: In the OU scenario below, the chance of exceeding 5.25% within 12 months is over 40%. Buy long bonds gradually above 5%, but do not extend duration sharply in one step.

**Sources:** [Seoul Shinmun (in Korean)](https://www.seoul.co.kr/news/economy/securities/2026/12/21/20261221500215), [Newspim (in Korean)](https://www.newspim.com/news/view/20261221000944), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-fourth-gain-10-year-back-above-5-percent-december-21-2026), [aktiencheck](https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
