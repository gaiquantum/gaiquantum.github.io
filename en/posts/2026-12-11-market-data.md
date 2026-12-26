---
layout: post
title: "[Market Data] December 11 — KOSPI, US stocks, Treasury yields, commodities and FX at a glance"
date: 2026-12-11 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-11-market-data.html
---
## Korean stocks (close, December 10)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,351.09** | +90.21 pts (+1.71%) |
| KOSDAQ | **733.78** | +9.15 pts (+1.26%) |
| USD/KRW (3:30 p.m.) | **KRW 1,321.2** | +KRW 1.3 |

| KOSPI flows by investor (Newspim) | Net buying |
|---|---|
| Foreigners | −KRW 271.1 bn |
| Institutions | +KRW 307.4 bn |
| Individuals | −KRW 980.6 bn |
| Other corporations | +KRW 944.3 bn |

## US stocks (close, December 10)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 49,148.59 | −1,586.58 (−3.13%) |
| S&P 500 | 7,046.57 | −211.50 (−2.91%) |
| Nasdaq Composite | 23,334.34 | −729.04 (−3.03%) |
| Russell 2000 | 2,653.03 | −81.83 (−2.99%) |
| VIX | 26.23 | +5.50 (+26.51%) |
| SPY (S&P 500 ETF) | $703.50 | −21.25 (−2.93%) |

## US Treasury yields (Treasury, December 10)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.36% | −2bp |
| 6-month | 4.54% | 0bp |
| 1-year | 4.70% | 0bp |
| 2-year | 4.78% | 0bp |
| 5-year | 4.78% | 0bp |
| 10-year | 4.93% | +1bp |
| 30-year | 5.30% | −1bp |

Treasury yields barely moved despite the stock plunge. The 10-year minus 2-year spread is +15bp.

## Commodities and crypto

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,745.80 | −56.00 (−1.47%) | FMP quote |
| WTI January | $81.40 | −0.61 (−0.74%) | Vistap Global |
| Brent | $90.18 | +0.5% | Settlement (AP) |
| Bitcoin | about $47,357 | −5.28% | Vistap Global |

## Key economic data (US November CPI)

| Indicator | Month on month | Year on year |
|---|---|---|
| CPI | −0.1% | +3.7% |
| Core CPI | +0.2% | +2.9% |

Both were broadly in line with market expectations (AP, Vistap Global).

## Commentary

- **A stock plunge unrelated to rates**: The S&P 500 fell 2.91% and the Dow 3.13%, yet Treasury yields barely moved. November CPI was also roughly as expected, so the drop seems to come from equity-specific risk (valuations and sentiment) rather than rates or inflation.
- **Fear gauge jumps**: The VIX leapt 26.5% in a day to 26.23. Even gold fell 1.47% and bitcoin more than 5%: investors raised cash across risk assets.
- **KOSPI held up**: In the session before the US plunge, the KOSPI rose 1.71%. The risk was that the US shock would hit the next day.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.48% | −0.97 | 0.00 | 0.158 | 9.6bp | 4.65% | 5.04% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+13.1bp), and the richest is the 3-month (−16.9bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 4.93%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.82% (4.23–5.41%) | 4.51% (3.44–5.59%) | 34.8% (± 0.10 pp) | 2.14× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 214,012 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Inflation is sending a stable signal**: Core CPI at 2.9% year on year is close to the Fed's goal. If the stock plunge is not due to rising rates and fundamentals have not changed much, oversold levels may offer a chance to buy in stages.
- **Rethink hedges**: In a sharp equity fall like this, gold and bitcoin can fall too. What actually protected portfolios was cash and short Treasuries, so keeping a steady share of cash-like assets matters.

**Sources:** [Newspim (Korean)](https://www.newspim.com/news/view/20261210001022), [Vistap Global](https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/), [AP via 947QDR](https://www.947qdr.com/2026/12/10/19866/), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
