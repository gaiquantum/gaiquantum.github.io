---
layout: post
title: "[Market Data] December 7 — KOSPI, US stocks, Treasury yields, commodities and FX at a glance"
date: 2026-12-07 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-07-market-data.html
---
## Korean stocks (close, December 4)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,241.55** | −276.72p (−5.01%) |
| KOSDAQ | **711.39** | −44.74p (−5.92%) |
| USD/KRW | **KRW 1,322.7** | +1.4 won |

| KOSPI by investor | Net buying |
|---|---|
| Foreigners | −KRW 957.9bn |
| Individuals | −KRW 444.2bn |
| Institutions | +KRW 463.3bn |

## US stocks (close, December 4)

| Index | Close | Change | Week |
|---|---|---|---|
| Dow Jones | 50,760.79 | −396.08 (−0.77%) | −0.03% |
| S&P 500 | 7,297.07 | −108.91 (−1.47%) | −0.01% |
| Nasdaq Composite | 24,186.78 | −586.24 (−2.37%) | +0.24% |
| SPY (S&P 500 ETF) | $728.08 | −11.10 (−1.50%) | |

## US Treasury yields (official Treasury curve, December 4)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.34% | 0bp |
| 1-year | 4.67% | −4bp |
| 2-year | 4.79% | −7bp |
| 5-year | 4.85% | −7bp |
| 10-year | 5.01% | −7bp |
| 30-year | 5.37% | −5bp |

Yields fell across the curve after the payroll decline. The 10-year minus 2-year spread was unchanged at +22bp.

## Commodities and crypto

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,783.30 | +12.40 (+0.33%) | Close |
| Brent crude | $90.82 | −2.3% | 10:10 a.m. ET |
| Bitcoin | about $51,156 | Lowest since August 2024 | 6 a.m. ET |

## Key economic data (US)

| Indicator | Actual | Expected / prior |
|---|---|---|
| November nonfarm payrolls | −6,000 | Expected +85,000–90,000 |
| Sept–Oct payroll revisions | −78,000 combined | |
| November unemployment rate | 4.0% | Expected 4.1% |
| UMich inflation expectations (prelim.) | 3.5% | Prior 3.7% |

This week: **FOMC on December 8–9** (markets expect a 25bp hike).

## Commentary

- **Jobs shock**: November payrolls fell 6,000 (forecast +85,000–90,000), and September–October were revised down by 78,000 in total. A sign of slowing came just as the Fed was about to hike.
- **Lower yields, lower stocks**: Falling rates usually help stocks, but both fell this time. The market read lower yields as "recession risk" rather than "easing hopes". The Nasdaq (−2.37%) fell the most.
- **KOSPI plunges 5%**: Foreigners sold ₩957.9 billion; the KOSPI fell 5.01% and the KOSDAQ 5.92%, erasing the previous surge in a single day.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.47% | −1.01 | 0.00 | 0.247 | 9.6bp | 4.68% | 5.17% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+12.2bp), and the richest is the 3-month (−14.5bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 5.01%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.89% (4.30–5.48%) | 4.58% (3.50–5.65%) | 42.4% (± 0.10 pp) | 2.29× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 228,980 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Prepare for a recession scenario**: Falling jobs combined with a Fed hike raise the risk of a policy mistake. In such phases long Treasuries partly offset equity losses as a hedge, so equity-heavy investors may want to add bonds for balance.
- **Managing volatility**: After a 5% one-day drop, volatility tends to cluster. Cut leverage and set rules in advance for taking partial profits on rebounds.

**Sources:** [Seoul Shinmun](https://www.seoul.co.kr/news/economy/securities/2026/12/04/20261204500201), [N Globe News](https://nglobenews.com/en/article/us-stocks-close-dec4-ai-selloff-wipes-week-gains-2026-12-04), [AP via ADN](https://www.adn.com/business-economy/2026/12/04/nvidia-other-ai-stocks-drag-down-wall-street-even-as-most-stocks-rise/), [Eurasia Business News](https://eurasiabusinessnews.com/2026/12/04/stock-market-today-december-4-2026-openai-slowdown-hits-tech-as-jobs-report-lowers-yields/), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY and gold futures quotes)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
