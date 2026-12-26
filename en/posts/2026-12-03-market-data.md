---
layout: post
title: "[Market Data] December 3 — US stocks, rates, commodities and FX at a glance"
date: 2026-12-03 09:30:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-03-market-data.html
---
## US stocks (December 2 close)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 51,258 | +323.00 (+0.63%) |
| S&P 500 | 7,401 | −2.73 (−0.04%) |
| Nasdaq Composite | 24,689 | −111.03 (−0.45%) |
| Russell 2000 | 2,781 | +15.21 (+0.55%) |
| SPY (S&P 500 ETF) | USD 738.86 | −0.19 (−0.03%) |

## US Treasury yields

| Maturity | Yield | Change |
|---|---|---|
| 2Y | 4.868% | +3.5bp |
| 10Y | 5.076% | +2.2bp |
| 30Y | 5.425% | +1.1bp |
| 10Y−2Y spread | about +21bp | |

## Commodities and FX

| Asset | Price | Change |
|---|---|---|
| WTI | USD 86.99 | +0.67% |
| Brent | USD 95.33 | +0.57% |
| Gold (Feb) | USD 3,679.50 | +1.43% |
| Silver (Mar) | USD 44.73 | +3.36% |
| USD/JPY | JPY 160.82 | Dollar up 5 days in a row |
| KRW/USD (12/2 Seoul close) | KRW 1,326.2 | +0.1 |

## Korean market open today

The KOSPI opened at 5,355.54 (+0.12%) and the KOSDAQ at 735.07 (+0.39%). Foreign buying early in the session was weaker than the day before, and the market appears to be waiting for the outcome of Jensen Huang's hearing. Gold remains below both its 50-day average (about USD 4,019) and its 200-day average (about USD 4,346), as the burden of higher real rates persists in a rising-rate period.

## Commentary

- **Sectors diverged**: The Dow and the Russell 2000 rose, but the Nasdaq fell 0.45%. With the 10-year up to 5.08%, money moved from rate-sensitive mega-cap tech to cyclicals and small caps.
- **Rates and the dollar rose together**: The 10-year minus 2-year spread was about +21 bp, and dollar/yen topped 160, the dollar's fifth straight gain. High rates are lifting demand for dollars.
- **Precious metals rallied**: Gold (+1.43%) and silver (+3.36%) rose despite higher yields, as demand for geopolitical and inflation hedges outweighed the rate drag.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 5.08%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.95% (4.36–5.54%) | 4.63% (3.55–5.70%) | 49.5% (± 0.10 pp) | 2.38× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 237,904 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Style diversification**: With yields at 5%, mixing in value and cyclical stocks lowers volatility compared with a growth-only portfolio.
- **Currency**: Continued dollar strength could weigh on the won, so holders of won assets may want to review their hedge ratio. Precious metals can be held in part as a diversifier.

**Sources:** [Investrade](https://investrade.com/market-review-december-02-2026/), [Global Economic](https://www.g-enews.com/article/Securities/2026/12/202612030915416312923c501012_1), [Newspim](https://www.newspim.com/news/view/20261202001089), SPY and gold prices (FMP data)

> This material is provided for research and information purposes only and is not investment advice.
