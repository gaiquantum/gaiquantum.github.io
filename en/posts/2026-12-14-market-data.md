---
layout: post
title: "[Market Data] December 14 — KOSPI, US stocks, Treasury yields, commodities and FX at a glance"
date: 2026-12-14 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-14-market-data.html
---
## Korean stocks (close, December 11)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,064.32** | −286.77 pts (−5.36%) |
| KOSDAQ | **707.88** | −25.90 pts (−3.53%) |
| USD/KRW | **KRW 1,327.7** | +KRW 6.5 |

| KOSPI flows by investor (Seoul Shinmun) | Net buying |
|---|---|
| Foreigners | −KRW 2,691.8 bn |
| Institutions | −KRW 539.2 bn |
| Individuals | +KRW 2,354.9 bn |
| Program trading, total | −KRW 1,852.5 bn |

KOSPI trading value was KRW 14.3117 trillion.

## US stocks (close, December 11)

| Index | Close | Change | Week |
|---|---|---|---|
| Dow Jones | 48,993.88 | −154.71 (−0.31%) | −3.5% |
| S&P 500 | 7,066.17 | +19.60 (+0.28%) | −3.2% |
| Nasdaq Composite | 23,587.96 | +253.62 (+1.09%) | −2.5% |
| Russell 2000 | 2,646.16 | −6.87 (−0.26%) | |
| VIX | 23.25 | −2.98 | |
| SPY (S&P 500 ETF) | $705.29 | +1.79 (+0.25%) | |

## US Treasury yields (Treasury, December 11)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.37% | +1bp |
| 6-month | 4.55% | +1bp |
| 1-year | 4.69% | −1bp |
| 2-year | 4.74% | −4bp |
| 5-year | 4.73% | −5bp |
| 10-year | 4.88% | −5bp |
| 30-year | 5.26% | −4bp |

Medium- and long-term yields fell. The 10-year minus 2-year spread is +14bp.

## Commodities, FX and crypto

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,743.70 | −2.10 (−0.06%) | FMP quote |
| Brent February | $84.77 | −5.41 (−6.00%) | Eurasia Business News |
| WTI | $77.20 | −7.16% for the week | Eurasia Business News |
| Dollar index | 105.51 | −0.15% | Portfolio Terminal |
| Bitcoin | about $47,200–$47,600 | | Saturday morning |

## Key economic data

US November CPI (+3.7% year on year, core +2.9%) and the Fed's 0.25-point hike (to 4.00–4.25%) drove markets this week. Our sources show no market-moving data release on December 11.

## Commentary

- **KOSPI plunges 5% again**: Reflecting the US sell-off, the KOSPI fell 5.36%. Foreigners sold ₩2.69 trillion and program trading ₩1.85 trillion, adding mechanical selling.
- **US tries to steady**: On Friday the S&P 500 (+0.28%) and Nasdaq (+1.09%) bounced slightly, but they fell about 3% on the week. The VIX is still high at 23.25.
- **Oil slumps, yields fall**: Brent fell 6% in a day and the 10-year eased to 4.88%. Worry about slower growth is starting to outweigh worry about inflation.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.55% | −1.03 | −0.01 | 0.109 | 9.0bp | 4.63% | 4.95% |

The cheapest maturity against the curve (yield above the fit) is the 1-year (+11.3bp), and the richest is the 3-month (−16.7bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 4.88%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.77% (4.18–5.36%) | 4.48% (3.40–5.55%) | 30.7% (± 0.10 pp) | 2.05× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 204,966 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **After panic selling**: Days when foreigners and program trading sell together are often close to a short-term bottom, but a trend reversal is confirmed only when foreign selling stops. Deploying part of your cash in stages is a sensible approach.
- **Who gains from cheaper oil**: Lower oil prices help cost-heavy sectors such as airlines, transport and chemicals, and Korea's energy-importing economy as a whole.

**Sources:** [Seoul Shinmun (Korean)](https://www.seoul.co.kr/news/economy/securities/2026/12/11/20261211500209), [Portfolio Terminal](https://portfolio-terminal.com/markets/stock-market-close/december-11-2026), [Eurasia Business News](https://eurasiabusinessnews.com/2026/12/12/stock-market-at-close-december-11-2026-nasdaq-rebounds-1-1-but-wall-street-ends-a-rough-week/), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
