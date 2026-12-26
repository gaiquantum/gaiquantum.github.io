---
layout: post
title: "[Market Data] December 17 — KOSPI, US stocks, Treasury yields, commodities, FX and retail sales at a glance"
date: 2026-12-17 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-17-market-data.html
---
## Korean stocks (close, December 16)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,039.69** | +29.65 pts (+0.59%) |
| KOSDAQ | **732.52** | −8.00 pts (−1.08%) |
| USD/KRW | **KRW 1,350.0** | +KRW 5.6 |

| KOSPI flows by investor (BusinessKorea) | Net buying |
|---|---|
| Foreigners | −KRW 941.3 bn |
| Institutions | +KRW 215.6 bn |
| Individuals | −KRW 198.0 bn |
| Other corporations | +KRW 923.8 bn |

The KOSPI's intraday range was 4,862.12–5,079.62. Foreigners net sold KRW 1.2559 trillion across the KOSPI and KOSDAQ combined.

## US stocks (close, December 16)

| Index | Close | Change | Year to date |
|---|---|---|---|
| Dow Jones | 47,916.42 | +202.91 (+0.43%) | −0.3% |
| S&P 500 | 6,974.08 | +80.62 (+1.17%) | +1.9% |
| Nasdaq Composite | 23,448.50 | +342.07 (+1.48%) | +0.9% |
| Russell 2000 | 2,606.77 | +21.22 (+0.82%) | |
| PHLX Semiconductor | 9,369.93 | +529.74 (+5.99%) | |
| VIX | 23.77 | previous 25.40 | |
| SPY (S&P 500 ETF) | $696.10 | +7.53 (+1.09%) | |

Indexes and VIX per The Company Chronicle; SPY per FMP.

## US Treasury yields (Treasury, December 16)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.39% | 0bp |
| 6-month | 4.58% | 0bp |
| 1-year | 4.69% | +2bp |
| 2-year | 4.71% | +4bp |
| 5-year | 4.73% | +7bp |
| 10-year | 4.90% | +6bp |
| 30-year | 5.30% | +6bp |

The 10-year minus 2-year spread is +19bp.

## Commodities, FX and crypto

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,638.80 | −99.30 (−2.66%) | FMP quote |
| WTI January | about $78.80 | +3.6% | After the close (The Company Chronicle) |
| Brent | $86.65 | +4.2% | Around 3:10 p.m. (The Company Chronicle) |
| Dollar index | about 106.6 | about +0.8% | The Company Chronicle |
| Bitcoin | $43,720.54 | −1,456.53 (−3.22%) | Vistap Global |

## Economic data (US November retail sales, released December 16)

| Indicator | Month on month | Forecast |
|---|---|---|
| Retail sales | 0.0% | 0.0% |
| Excluding gas stations | +0.5% | |
| Core (control group) | +0.6% | +0.4% |
| Gas stations | −5.3% | |

**Next up:** Thursday, December 17: weekly jobless claims (forecast 195,000) and building permits (forecast 1.31 million).

## Commentary

- **Chips rebound**: The Philadelphia Semiconductor Index jumped 5.99%, lifting the Nasdaq 1.48%. Yet gold slumped 2.66% and the dollar index rose to 106.6: a mix of a stronger dollar and a stock rebound.
- **Won at 1,350**: The dollar climbed to 1,350 won and foreigners sold a net ₩1.26 trillion across the KOSPI and KOSDAQ. The KOSPI's intraday low was 4,862.
- **Spending is solid**: November retail sales were flat, but the control group rose 0.6%, beating the +0.4% forecast. The drop in gas-station sales (−5.3%) reflects lower oil prices.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.71% | −1.17 | −0.02 | 0.089 | 7.9bp | 4.63% | 4.95% |

The cheapest maturity against the curve (yield above the fit) is the 1-year (+10.6bp), and the richest is the 3-month (−15.7bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 4.90%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.79% (4.20–5.38%) | 4.49% (3.42–5.57%) | 32.3% (± 0.10 pp) | 2.08× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 208,273 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Watch for rising yields again**: With solid spending, the 10-year rose 6 bp in a day to 4.90%. If recession fears fade, yields could rise again, so there is no rush to buy long bonds.
- **What 1,350 won means**: A weaker won helps exporters' earnings but hurts foreign flows. In export-heavy, foreign-favoured sectors such as chips, the two effects pull in opposite directions.

**Sources:** [BusinessKorea (Korean)](https://www.businesskorea.co.kr/news/articleView.html?idxno=283936), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-chips-jump-6-percent-10-year-4-90-december-16-2026), [Vistap Global](https://vistapglobal.com/stocks-rebound-as-chips-roar-back-sp-500-gains-1-17-on-december-16-2026-aapl-4ag-amd-amzn-ant-dis-eprx-googl-hl-jbl-modd-mu-nvda-panw-pltr-ser-spcx-tsla/), [Breitbart](https://www.breitbart.com/economy/2026/12/16/retail-sales-november-2026/), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
