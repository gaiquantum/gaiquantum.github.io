---
layout: post
title: "[Market Data] December 8 — KOSPI, US stocks, Treasury yields, commodities and FX at a glance"
date: 2026-12-08 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-08-market-data.html
---
## Korean stocks (close, December 7)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,223.94** | −17.61 pts (−0.34%) |
| KOSDAQ | **707.27** | −4.12 pts (−0.58%) |
| USD/KRW (3:30 p.m.) | **KRW 1,314.4** | previous close KRW 1,322.7 |

| KOSPI flows by investor (Newspim) | Net buying |
|---|---|
| Foreigners | −KRW 775.7 billion |
| Institutions | −KRW 267.6 billion |
| Individuals | +KRW 142.7 billion |

## US stocks (close, December 7)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 50,420.61 | −340.18 (−0.67%) |
| S&P 500 | 7,222.54 | −74.53 (−1.02%) |
| Nasdaq Composite | 23,826.04 | −360.74 (−1.49%) |
| Nasdaq-100 | 26,454.18 | −441.21 (−1.64%) |
| Philadelphia Semiconductor | 8,991.85 | −370.63 (−3.96%) |
| SPY (S&P 500 ETF) | $721.19 | −6.89 (−0.95%) |

## US Treasury yields (Treasury data, December 7)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.37% | +3 bp |
| 6-month | 4.54% | +3 bp |
| 1-year | 4.68% | +1 bp |
| 2-year | 4.79% | 0 bp |
| 5-year | 4.84% | −1 bp |
| 10-year | 5.01% | 0 bp |
| 30-year | 5.37% | 0 bp |

The 10-year minus 2-year spread was unchanged at +22 bp. With an FOMC hike expected, only short-dated bills edged higher.

## Commodities, FX and crypto

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,784.80 | +1.50 (+0.04%) | close |
| WTI | $81.99 | −1.4% | Reuters |
| Brent | $90.48 | −1.26% | Reuters |
| Dollar index | 104.67 | −0.26% | Reuters |
| EUR/USD | 1.0867 | +0.38% | Reuters |
| USD/JPY | ¥160.3 | −0.24% | Reuters |
| Bitcoin | about $47,700 | about +2–3% | Monday evening, US Eastern |

## This week's calendar

| Event | Details |
|---|---|
| FOMC decision (Wed Dec 9; early Dec 10 Korea time) | 0.25-point hike expected; about 5% chance of 0.5 point |
| Nvidia 10-Q filing deadline (Wed) | Filing delayed over internal-control weaknesses |
| US November CPI, Broadcom earnings, derivatives expiry | Sources of caution for Korean stocks (Newspim) |

## Commentary

- **Chip sell-off**: The Philadelphia Semiconductor Index fell 3.96%, dragging the Nasdaq 100 down 1.64%. The same week also carried the issue of Nvidia's delayed 10-Q filing (an internal-control weakness).
- **Only short rates rose before the FOMC**: The 3- and 6-month bills rose 3 bp while the 10-year was unchanged. A hike is seen as certain, but the long-run growth and inflation outlook did not change.
- **Weaker dollar, stronger won**: The dollar index fell to 104.67 and the won firmed to 1,314.4 per dollar, yet foreigners sold ₩775.7 billion of KOSPI stocks. Worry about the chip cycle mattered more than the currency.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.51% | −1.02 | 0.00 | 0.208 | 8.4bp | 4.68% | 5.14% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+11.8bp), and the richest is the 3-month (−14.3bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 5.01%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.89% (4.30–5.48%) | 4.58% (3.50–5.65%) | 42.4% (± 0.10 pp) | 2.29× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 228,980 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Review chip exposure**: Korea's market is heavy in semiconductors and sensitive to sharp falls in the US chip index. Until it is clear whether a single company's problem spreads to the sector, watching beats adding chip exposure in one go.
- **FOMC event risk**: The chance of a 0.5 pp hike (about 5%) is low, but a hawkish dot plot could lift short yields further. Keeping liquidity in short bills before the decision is a sensible strategy.

**Sources:** [Newspim](https://www.newspim.com/news/view/20261207000893), [JBizNews](https://jbiznews.com/stocks-fall-as-nvidia-tesla-lead-declines-before-fed-decision/), [Reuters via Euronext](https://live.euronext.com/en/financial-news/stocks-drop-tesla-nvidia-yields-and-dollar-ease-ahead-fed), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury rates)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
