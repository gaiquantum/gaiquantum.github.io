---
layout: post
title: "[Market Data] December 18 — KOSPI, US stocks, Treasury yields, commodities and FX at a glance"
date: 2026-12-18 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-18-market-data.html
---
## Korean stocks (close, December 17)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,153.66** | +113.97 (+2.26%) |
| KOSDAQ | **743.46** | +10.94 (+1.49%) |
| USD/KRW | **1,344.8** | −5.2 won |

| Net buying by investor | KOSPI | KOSDAQ |
|---|---|---|
| Foreigners | −KRW 483.0 bn | +KRW 34.4 bn |
| Institutions | +KRW 837.4 bn | +KRW 89.1 bn |
| Individuals | −KRW 376.7 bn | −KRW 132.1 bn |

Foreigners were net sellers of the KOSPI for a 10th straight session. By sector, insurance stood out at +7.1%; by stock, SK hynix at +4.08%.

## US stocks (close, December 17)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 48,973.79 | +1,057.37 (+2.21%) |
| S&P 500 | 7,196.60 | +222.52 (+3.19%) |
| Nasdaq Composite | 24,420.18 | +971.68 (+4.14%) |
| Russell 2000 | 2,667.86 | +61.09 (+2.34%) |
| Philadelphia Semiconductor | | +8.65% |
| VIX | 20.38 | prior 23.77 (−14.26%) |
| SPY (S&P 500 ETF) | $719.01 | +22.86 (+3.28%) |

| Key stocks | Close | Change |
|---|---|---|
| Nvidia | $137.77 | +11.75% |
| AMD | $507.18 | +11.6% |
| Broadcom | $389.05 | +7.87% |
| Micron | $859.81 | +7.24% (about $810 after hours) |

Indices, stocks and VIX from The Company Chronicle; SPY from FMP.

## US Treasury yields (Treasury, December 17)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.40% | +1bp |
| 6-month | 4.60% | +2bp |
| 1-year | 4.73% | +4bp |
| 2-year | 4.81% | +10bp |
| 5-year | 4.82% | +9bp |
| 10-year | 4.99% | +9bp |
| 30-year | 5.38% | +8bp |

The 10-year minus 2-year spread is +18bp, slightly narrower than the previous day (+19bp). Short maturities rose more: a bear flattening.

## Commodities and FX

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,734.60 | +95.80 (+2.63%) | FMP quote |
| WTI | about $80.64 | +2.94% | last quote before settlement (The Company Chronicle) |
| Brent | $87.51 | +1.54% | last quote before settlement (The Company Chronicle) |
| Dollar index | 106.06 | −0.53% | last quote before settlement (The Company Chronicle) |

## Economic data (US, released December 17)

| Indicator | Result |
|---|---|
| Weekly initial jobless claims | 181,000 |

## Commentary

- **AI-chip rally**: The chip index soared 8.65%, led by Nvidia (+11.75%) and AMD (+11.6%), and the Nasdaq rose 4.14%. The VIX fell to 20.38 as fear eased sharply.
- **Bear flattening in rates**: The 2-year rose 10 bp and the 10-year 9 bp to 4.99%. As stocks rebounded and recession fears eased, yields rose again.
- **Korea rose too**: The KOSPI gained 2.26%, but foreigners were net sellers for a 10th straight session. Institutions (+₩837.4 billion) drove the rebound.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.61% | −1.06 | 0.01 | 0.139 | 9.2bp | 4.69% | 5.09% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+12.1bp), and the richest is the 3-month (−17.2bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 4.99%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.87% (4.28–5.46%) | 4.56% (3.49–5.64%) | 40.5% (± 0.10 pp) | 2.25× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 224,670 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Test the rebound's staying power**: Jumps of more than 3% in a day are common even in bear-market rallies. A switch to foreign net buying and the VIX settling below 20 are needed to call a trend reversal.
- **Stocks and yields rising together**: If the stock recovery pushes yields back up, growth-stock valuations come under pressure. In the OU scenario below, the chance of the 10-year exceeding 5.25% within 12 months is about 40%, so the risk of higher yields is hard to ignore.

**Sources:** [Market Times (in Korean)](https://markettimes.co.kr/2026/12/17/krx-%EB%A7%88%EA%B0%90-12%EC%9B%94-17%EC%9D%BC-%EB%B0%98%EB%8F%84%EC%B2%B4-%ED%9B%88%ED%92%8D%EC%97%90-%EC%BD%94%EC%8A%A4%ED%94%BC-226-%EC%83%81%EC%8A%B9%EC%BD%94%EC%8A%A4%EB%8B%A5-149/), [Asia Economy (in Korean)](https://view.asiae.co.kr/article/2026121715333344276), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-up-3-2-percent-nasdaq-4-1-percent-chips-december-17-2026), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
