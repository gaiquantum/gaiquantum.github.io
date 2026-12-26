---
layout: post
title: "[Market Data] December 10 — KOSPI, US stocks, Treasury yields, commodities and FX after the FOMC"
date: 2026-12-10 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-10-market-data.html
---
## Korean stocks (close, December 9)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,260.88** | −67.53 pts (−1.27%) |
| KOSDAQ | **724.63** | −4.90 pts (−0.67%) |
| USD/KRW | **KRW 1,319.9** | −KRW 0.3 |

| KOSPI flows by investor (Sisa Journal e) | Net buying |
|---|---|
| Foreigners | −KRW 1.1159 trillion |
| Institutions | −KRW 517.9 billion |
| Individuals | +KRW 673.4 billion |
| Other corporations | +KRW 956.0 billion |

## US stocks (close, December 9)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 50,735.17 | −3.63 (−0.01%) |
| S&P 500 | 7,258.07 | +0.99 (+0.01%) |
| Nasdaq Composite | 24,063.38 | +37.28 (+0.16%) |
| Russell 2000 | 2,734.86 | +18.36 (+0.68%) |
| VIX | 20.57 | −1.26 (−5.78%) |
| SPY (S&P 500 ETF) | $724.75 | +0.39 (+0.05%) |

## US Treasury yields (Treasury data, December 9)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.38% | +1 bp |
| 6-month | 4.54% | 0 bp |
| 1-year | 4.70% | −1 bp |
| 2-year | 4.78% | −5 bp |
| 5-year | 4.78% | −7 bp |
| 10-year | 4.92% | −9 bp |
| 30-year | 5.31% | −7 bp |

On the day of the hike, long-dated yields fell more than short-dated ones, narrowing the 10-year minus 2-year spread to +14 bp from +18 bp the day before.

## Commodities and crypto

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,801.80 | +4.70 (+0.12%) | FMP quote |
| Crude oil (January) | $82.18 | −0.11 (−0.13%) | Vistap Global |
| Bitcoin | about $50,280 | about +6.1% | Vistap Global |

## FOMC outcome and economic data

| Item | Details |
|---|---|
| Policy rate | 4.00–4.25% (+0.25 point, unanimous) |
| Dot plot | Signals two more hikes in 2027 |
| US October PCE inflation | +3.8% year over year |
| US existing home sales | −6.2% (3.49 million annualized) |
| 30-year fixed mortgage rate | about 7.37% |
| Next | US November CPI (Thursday; +3.7% expected) |

## Commentary

- **Long yields fell despite a "hawkish hike"**: The Fed raised the policy rate by 0.25 pp to 4.00–4.25% and signalled two more hikes in 2027, yet the 10-year fell 9 bp. The market read strong tightening as something that will eventually slow growth and lower long-run inflation.
- **Spread narrowing**: The 10-year minus 2-year spread narrowed to +14 bp. A curve that flattens as the policy rate rises is typical of the late stage of tightening.
- **Housing cools**: Existing home sales fell 6.2% and the 30-year mortgage rate is about 7.37%; high rates are hurting housing first. The KOSPI fell 1.27% amid foreign selling.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.54% | −1.01 | 0.01 | 0.134 | 9.3bp | 4.65% | 5.02% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+13.1bp), and the richest is the 3-month (−16.0bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 4.92%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.81% (4.22–5.40%) | 4.51% (3.43–5.58%) | 34.0% (± 0.10 pp) | 2.12× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 211,869 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Time to extend bond duration?**: Late in a tightening cycle, long yields often peak before the policy rate. In the OU scenario below, the 12-month mean is also lower than today, so gradually adding long bonds is worth considering. The 90% interval is wide, though, so buying in stages is essential.
- **Sectors**: Prolonged high rates weigh on housing, construction and REITs. If expectations of a rate peak grow, long-duration growth stocks may react first.

**Sources:** [Sisa Journal e](https://www.sisajournal-e.com/news/articleView.html?idxno=425678), [Vistap Global](https://vistapglobal.com/sp-500-dow-and-nasdaq-close-little-changed-as-the-fed-signals-more-hikes-bitcoin-gold-micron-and-chewy-in-focus-december-9-2026-ant-avgo-chwy-coin-eprx-jpm-modd-mu-nvda-ser-s/), [Eurasia Business News](https://eurasiabusinessnews.com/2026/12/09/stock-market-today-december-9-2026-fed-raises-rates-to-4-00-4-25-and-stocks-slip-as-warsh-speaks/), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury rates)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
