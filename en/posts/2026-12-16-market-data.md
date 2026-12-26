---
layout: post
title: "[Market Data] December 16 — KOSPI, US stocks, Treasury yields, commodities, FX and PPI at a glance"
date: 2026-12-16 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-16-market-data.html
---
## Korean stocks (close, December 15)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,010.04** | −121.20 pts (−2.36%) |
| KOSDAQ | **740.52** | +6.35 pts (+0.86%) |
| USD/KRW | **KRW 1,344.4** | +KRW 22.1 |

| KOSPI flows by investor (Seoul Shinmun) | Net buying |
|---|---|
| Foreigners | −KRW 2,802.9 bn |
| Institutions | +KRW 301.5 bn |
| Individuals | +KRW 1,690.5 bn |
| Program trading, total | −KRW 2,253.8 bn |

The KOSPI's intraday low was 4,899.99, and trading value was KRW 16.3178 trillion.

## US stocks (close, December 15)

| Index | Close | Change | Year to date |
|---|---|---|---|
| Dow Jones | 47,713.51 | −786.04 (−1.62%) | −0.7% |
| S&P 500 | 6,893.46 | −91.12 (−1.30%) | +0.7% |
| Nasdaq Composite | 23,106.43 | −202.32 (−0.87%) | −0.6% |
| Russell 2000 | 2,585.55 | −35.03 (−1.34%) | |
| VIX | 25.40 | previous 24.61 | |
| SPY (S&P 500 ETF) | $688.69 | −8.74 (−1.25%) | |

Indexes and VIX per The Company Chronicle; SPY per FMP.

## US Treasury yields (Treasury, December 15)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.39% | 0bp |
| 6-month | 4.58% | 0bp |
| 1-year | 4.67% | −2bp |
| 2-year | 4.67% | −5bp |
| 5-year | 4.66% | −4bp |
| 10-year | 4.84% | −2bp |
| 30-year | 5.24% | 0bp |

The 10-year minus 2-year spread widened to +17bp from +14bp the day before.

## Commodities and crypto

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,724.90 | +35.30 (+0.96%) | FMP quote |
| WTI January | about $76.02 | −1.9% | The Company Chronicle |
| Brent February | about $83.24 | | The Company Chronicle |
| Bitcoin | $45,356.91 | −992.54 (−2.14%) | Vistap Global |

## Economic data (US November producer prices, released December 15)

| Indicator | Month on month | Forecast | Year on year |
|---|---|---|---|
| PPI | −0.1% | −0.1% | 5.7% (October 6.5%) |
| Core PPI (ex food, energy, trade services) | +0.4% | +0.2% | |

**Next up:** Wednesday, December 16: November retail sales (forecast flat after +0.2%) and the S&P Global flash PMI; Thursday, December 17: building permits and weekly jobless claims.

## Commentary

- **Won slumps to 1,344**: The dollar jumped 22.1 won in a day and foreigners sold ₩2.80 trillion of KOSPI stocks. The KOSPI slid to 4,899 intraday before closing at 5,010. A weaker won and foreign selling are feeding each other.
- **US year-to-date gains erased**: The Dow and Nasdaq turned negative for the year. The VIX rose to 25.40.
- **Mixed inflation data**: November PPI matched forecasts, but core PPI (+0.4%) beat the +0.2% forecast, showing price pressure remains at the producer level.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.96% | −1.43 | 0.06 | 0.050 | 7.6bp | 4.60% | 4.86% |

The cheapest maturity against the curve (yield above the fit) is the 1-year (+10.2bp), and the richest is the 3-month (−15.1bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 4.84%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.73% (4.14–5.32%) | 4.45% (3.37–5.52%) | 27.7% (± 0.10 pp) | 1.99× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 199,126 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Managing currency risk**: When the won falls sharply, dollar assets reduce losses in won terms. Investors who kept a low hedge ratio on foreign assets fared relatively better.
- **What a wider spread means**: The 10-year minus 2-year spread widening to +17 bp may signal that the market is starting to price cuts further out. It is time to consider gradually moving short bonds into longer ones.

**Sources:** [Seoul Shinmun (Korean)](https://www.seoul.co.kr/news/economy/securities/2026/12/15/20261215500167), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026), [Vistap Global](https://vistapglobal.com/stock-market-today-december-15-2026-bearish-sp-500-falls-1-30-dow-sheds-786-points-as-hot-core-ppi-views-fuel-fed-hike-fears-ant-azn-eprx-kod-modd-net-orcl-ser-spcx-tsla/), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
