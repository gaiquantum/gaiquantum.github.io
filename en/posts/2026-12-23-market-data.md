---
layout: post
title: "[Market Data] December 23 — KOSPI, US stocks, sector ETFs, Treasury yields, commodities and FX at a glance"
date: 2026-12-23 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-23-market-data.html
---
## Korean stocks (close, December 22)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,173.41** | −116.93 (−2.21%) |
| KOSDAQ | **744.27** | −14.92 (−1.97%) |
| USD/KRW | **1,339.3** | +6.9 won |

| Net buying by investor | KOSPI | KOSDAQ |
|---|---|---|
| Foreigners | −KRW 1,131.9 bn | −KRW 149.5 bn |
| Institutions | +KRW 6.3 bn | −KRW 149.9 bn |
| Individuals | +KRW 1,004.5 bn | +KRW 316.9 bn |

Foreigners were net sellers of the KOSPI for a 13th straight session.

| Key stocks | Close | Change |
|---|---|---|
| Samsung Electronics | KRW 178,900 | −3.61% |
| SK hynix | KRW 1,182,000 | −5.21% |
| SK Square | | −5.86% |
| Samsung Electro-Mechanics | | −5.70% |
| Samsung Biologics | | +2.93% |
| Hyundai Motor | | +0.64% |

## US stocks (close, December 22)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 49,781.23 | −18.60 (−0.04%) |
| S&P 500 | 7,318.07 | −31.09 (−0.42%) |
| Nasdaq Composite | 24,745.98 | −271.30 (−1.08%) |
| Russell 2000 | 2,676.87 | −18.79 (−0.70%) |
| Philadelphia Semiconductor | 9,662.63 | −462.99 (−4.57%) |
| SPY (S&P 500 ETF) | $728.70 | −2.78 (−0.38%) |

| Sector ETF | Change |
|---|---|
| Equal-weight S&P 500 (RSP) | −0.1% |
| Technology (XLK) | −2.3% |
| Energy (XLE) | +1.5% |
| Consumer staples (XLP) | +0.8% |
| Utilities, financials | about +0.6% |

| Key stocks | Close | Change |
|---|---|---|
| Cadence Design | $277.71 | −13.9% |
| Synopsys | $422.10 | −10.7% |
| Marvell | $161.53 | −7.6% |
| AMD | $475.64 | −5.8% |
| Applied Materials | $299.95 | −5.6% |
| Nvidia | $134.93 | −4.6% |
| Micron | $773.91 | −3.3% |

Indices, sectors and stocks from The Company Chronicle; SPY from FMP.

## US Treasury yields (Treasury, December 22)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.45% | 0bp |
| 6-month | 4.65% | 0bp |
| 1-year | 4.74% | −2bp |
| 2-year | 4.85% | −1bp |
| 5-year | 4.86% | 0bp |
| 10-year | 5.02% | 0bp |
| 30-year | 5.41% | 0bp |

The 10-year minus 2-year spread is +17bp.

## Commodities

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,615.80 | −20.10 (−0.55%) | FMP quote |
| March Brent | about $91.45 | +3.2% | late-day quote (The Company Chronicle) |
| February WTI | about $84.50 | up more than 3% | late-day quote (The Company Chronicle) |

## Calendar this week

| Date | Event |
|---|---|
| Wed 23 | Final US third-quarter GDP, weekly initial jobless claims |
| Thu 24 | US stock markets close early at 1:00 p.m. ET |
| Fri 25 | US stock markets closed for Christmas |

## Commentary

- **Chip-design and equipment stocks slump**: Chip-design software and equipment names such as Cadence (−13.9%) and Synopsys (−10.7%) plunged, and the chip index fell 4.57%. Tech (XLK −2.3%) was weak, while energy (+1.5%) and consumer staples (+0.8%) rose.
- **Direct hit to Korean chips**: SK Hynix (−5.21%) and Samsung Electronics (−3.61%) fell, and the KOSPI dropped 2.21%. Foreigners sold ₩1.13 trillion, their 13th straight session of net selling.
- **Oil rebounds**: Brent rose 3.2%, back above $91. The equal-weight S&P 500 (−0.1%) beat the cap-weighted index (−0.42%), so the decline was concentrated in mega-cap tech.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.65% | −1.05 | −0.01 | 0.139 | 8.6bp | 4.73% | 5.12% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+12.4bp), and the richest is the 3-month (−16.2bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 5.02%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.90% (4.31–5.49%) | 4.58% (3.51–5.66%) | 43.5% (± 0.10 pp) | 2.31× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 230,544 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Chip concentration risk**: Korea's market is heavy in chips, so shocks to the US chip sector pass straight through. Spreading part of a portfolio into defensives (staples, utilities) and energy can cut losses on days like this.
- **Use equal-weight signals**: When the cap-weighted index falls but the equal-weight one holds, the problem lies with a few large stocks, not the whole market. Adjusting sector weights is more efficient than selling the whole index.

**Sources:** [Newspim (in Korean)](https://www.newspim.com/news/view/20261222000968), [Market Signal via Nate (in Korean)](https://m.news.nate.com/view/20261222n26260), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
