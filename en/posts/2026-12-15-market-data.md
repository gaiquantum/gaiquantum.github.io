---
layout: post
title: "[Market Data] December 15 — KOSPI, US stocks, Treasury yields, commodities and FX at a glance"
date: 2026-12-15 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-15-market-data.html
---
## Korean stocks (close, December 14)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,131.24** | +66.92 pts (+1.32%) |
| KOSDAQ | **734.17** | +26.29 pts (+3.71%) |
| USD/KRW (3:30 p.m.) | **KRW 1,322.3** | −KRW 5.4 |

| KOSPI flows by investor (Seoul Shinmun) | Net buying |
|---|---|
| Foreigners | −KRW 964.3 bn |
| Institutions | +KRW 418.3 bn |
| Individuals | −KRW 392.2 bn |
| Program trading, total | +KRW 170.4 bn |

KOSPI trading value was KRW 12.1756 trillion.

## US stocks (close, December 14)

| Index | Close | Change | From high |
|---|---|---|---|
| Dow Jones | 48,499.55 | −494.33 (−1.01%) | −10.8% |
| S&P 500 | 6,984.58 | −81.59 (−1.15%) | −10.7% |
| Nasdaq Composite | 23,308.75 | −279.21 (−1.18%) | −15.5% |
| Russell 2000 | 2,620.58 | −25.58 (−0.97%) | −14.6% |
| PHLX Semiconductor | 8,886.08 | −281.76 (−3.07%) | |
| VIX | 24.61 | +1.36 (+5.85%) | |
| SPY (S&P 500 ETF) | $697.43 | −7.86 (−1.11%) | |

## US Treasury yields (Treasury, December 14)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.39% | +2bp |
| 6-month | 4.58% | +3bp |
| 1-year | 4.69% | 0bp |
| 2-year | 4.72% | −2bp |
| 5-year | 4.70% | −3bp |
| 10-year | 4.86% | −2bp |
| 30-year | 5.24% | −2bp |

Short-term yields rose while medium- and long-term yields fell. The 10-year minus 2-year spread is +14bp.

## Commodities and crypto

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,689.60 | −54.10 (−1.45%) | FMP quote |
| Brent | $84.78 | +0.01 | Settlement (The Company Chronicle) |
| Bitcoin | about $46,320 | about −3% over 24h | Coinbase, 4:41 p.m. ET |

## Economic calendar this week

| Date (US) | Release |
|---|---|
| Tuesday, December 15 | Producer prices (PPI) |
| Wednesday, December 16 | Retail sales |

## Commentary

- **US stocks enter a correction**: The S&P 500 and the Dow are about 11% below their highs and the Nasdaq 15.5%, past the usual "correction" threshold of 10%. The chip index fell more than 3%, extending tech weakness.
- **A twisting curve**: Short yields rose while medium and long yields fell. Policy rates stay high, but long-term growth expectations are weakening.
- **KOSDAQ leads in Korea**: The KOSDAQ (+3.71%) rose much more than the KOSPI (+1.32%). Foreigners still sold ₩964.3 billion.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.68% | −1.14 | 0.03 | 0.075 | 8.4bp | 4.63% | 4.90% |

The cheapest maturity against the curve (yield above the fit) is the 1-year (+10.5bp), and the richest is the 3-month (−16.3bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 4.86%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.75% (4.16–5.34%) | 4.46% (3.38–5.54%) | 29.2% (± 0.10 pp) | 2.02× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 201,585 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Buying in stages in a correction**: A 10–15% drop from the high can be a staged buying zone for long-term investors, but with volatility as high as a VIX of 24.61, widen the gaps between purchases.
- **Bonds are hedging again**: Long yields fell as stocks dropped, so bonds partly offset losses. The diversification of a stock–bond portfolio is working again.

**Sources:** [Seoul Shinmun (Korean)](https://www.seoul.co.kr/news/economy/securities/2026/12/14/20261214500235), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-back-in-correction-banks-slide-oracle-december-14-2026), [CEO Economy](https://ceoeconomy.com/article/nyse-market-close-2026-12-14), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
