---
layout: post
title: "[Market Data] December 9 — KOSPI, US stocks, Treasury yields, commodities and FX at a glance"
date: 2026-12-09 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-09-market-data.html
---
## Korean stocks (close, December 8)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,328.41** | +104.47 pts (+2.00%) |
| KOSDAQ | **729.53** | +22.26 pts (+3.15%) |
| USD/KRW | **KRW 1,320.2** | +KRW 5.8 |

| KOSPI flows by investor | Net buying |
|---|---|
| Institutions | +KRW 308.3 billion |
| Foreigners | −KRW 1.005 trillion |
| Individuals | −KRW 217.6 billion |

## US stocks (close, December 8)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 50,738.80 | +318.19 (+0.63%) |
| S&P 500 | 7,257.08 | +34.54 (+0.48%) |
| Nasdaq Composite | 24,026.11 | +200.07 (+0.84%) |
| Russell 2000 | 2,716.49 | −8.76 (−0.32%) |
| VIX | 21.73 | −1.53 (−6.58%) |
| SPY (S&P 500 ETF) | $724.36 | +3.22 (+0.45%) |

## US Treasury yields (Treasury data, December 8)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.37% | 0 bp |
| 6-month | 4.54% | 0 bp |
| 1-year | 4.71% | +3 bp |
| 2-year | 4.83% | +4 bp |
| 5-year | 4.85% | +1 bp |
| 10-year | 5.01% | 0 bp |
| 30-year | 5.38% | +1 bp |

With an FOMC hike ahead, the 2-year rose and the 10-year minus 2-year spread narrowed to +18 bp from +22 bp the day before.

## Commodities and crypto

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,797.10 | +12.30 (+0.32%) | FMP quote |
| WTI (January) | $82.29 | +0.70 (+0.86%) | settlement |
| Brent (February) | $90.75 | +0.86 (+0.96%) | settlement |
| Bitcoin | about $47,500 | about −0.4% | Tuesday, US Eastern |

## Key economic data

| Indicator | Result | Previous |
|---|---|---|
| US Q3 labor productivity (revised) | +4.9% | 3.6% |
| US Q3 unit labor costs | −2% | |
| US October trade balance | −$120.3 billion | −$104.5 billion |
| US November NFIB Small Business Optimism | 95.2 (two-year low) | |
| Reserve Bank of Australia cash rate | held at 4.85% | |
| Germany October industrial production | −2.8% | |

Today: **FOMC decision (early December 10, Korea time)** — a 0.25-point hike to 4.00–4.25% is expected (about 95% priced in futures).

## Commentary

- **Rebound alongside foreign selling**: The KOSPI rebounded 2.00% and the KOSDAQ 3.15%, but foreigners sold more than ₩1 trillion. Institutions and individuals drove the rebound, so the quality of the flows is still weak.
- **Curve flattening before the FOMC**: The 2-year rose 4 bp, narrowing the 10-year minus 2-year spread to +18 bp. The market saw a hike (about 95% priced in futures) as almost certain.
- **Mixed data**: Productivity was strong at +4.9% and unit labour costs fell 2%, easing wage-driven inflation pressure. On the other hand the NFIB small-business optimism index hit a two-year low (95.2).

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.50% | −1.00 | 0.00 | 0.217 | 9.7bp | 4.69% | 5.16% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+14.2bp), and the richest is the 3-month (−15.6bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 5.01%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.89% (4.30–5.48%) | 4.58% (3.50–5.65%) | 42.4% (± 0.10 pp) | 2.29× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 228,980 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Productivity is a long-term positive**: Rising productivity and falling labour costs help profit margins and reduce the Fed's need for a long hiking cycle. That is a positive signal for stocks over the medium to long term.
- **Short-term strategy**: The VIX at 21.73 is still above 20, so volatility is high. Until the FOMC result is out, reducing position sizes to manage event risk is sensible.

**Sources:** [Seoul Shinmun](https://www.seoul.co.kr/news/economy/securities/2026/12/08/20261208500239), [News1](https://www.news1.kr/finance/market-exr/6379993), [Vistap Global](https://vistapglobal.com/wall-street-closes-higher-as-tech-rebounds-ahead-of-wednesdays-fed-decision-daily-market-summary-for-tuesday-december-8-2026-amzn-ant-bug-eprx-gs-googl-modd-nvda-okta-panw-sail-ser/), [Eurasia Business News](https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-u-s-stocks-edge-higher-before-the-fed-as-teslas-slide-deepens-oil-price-at-82/), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury rates)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
