---
layout: post
title: "[Market Data] December 4 — US stocks, rates, commodities and FX at a glance"
date: 2026-12-04 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-04-market-data.html
---
## Korean stocks (December 3 close)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,518.27** | +169.41p (+3.17%) |
| KOSDAQ | **756.13** | +23.93p (+3.27%) |
| KRW/USD | **KRW 1,321.3** | Lowest in 26 months |

## US stocks (December 3 close)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 51,156.87 | −100.45 (−0.20%) |
| S&P 500 | 7,405.98 | +4.72 (+0.06%) |
| Nasdaq Composite | 24,773.02 | +84.01 (+0.34%) |
| Nasdaq 100 | 27,610.99 | +243.44 (+0.89%) |
| Russell 2000 | 2,778.70 | −2.54 (−0.09%) |
| SPY (S&P 500 ETF) | USD 739.18 | +0.32 (+0.04%) |

## US Treasury yields (late session)

| Maturity | Yield | Change |
|---|---|---|
| 2Y | 4.881% | +1.5bp |
| 5Y | 4.945% | +2.6bp |
| 10Y | 5.097% | +2.1bp |
| 30Y | 5.431% | +0.6bp |

On the US Treasury's official fixing (December 3), the 2-year was 4.86%, the 10-year 5.08% and the 30-year 5.42%, for a 10Y−2Y spread of about +22bp. The 9bp-plus rise in short yields from the morning low (4.789%) reflects renewed expectations of tightening at next week's FOMC after strong jobs and services data.

## Commodities and FX

| Asset | Price | Change |
|---|---|---|
| WTI | USD 84.36 (settle) | about −3% |
| Brent | USD 92.94 (settle) | about −2.5% |
| Gold futures | USD 3,770.90 | +2.48% |
| Silver | USD 45.95 | +3.22% |
| USD/JPY | JPY 160.87 | Low JPY 160.20 |
| EUR/USD | USD 1.0817 | Dollar strength |
| Bitcoin | about USD 53,561 | −9.01% |

Oil fell on news that US commercial crude inventories rose by 3.3 million barrels. Gold gained more than 2% as safe-haven demand rose amid bitcoin's plunge.

## Key economic data (US)

| Indicator | Actual | Forecast |
|---|---|---|
| November ISM services | 55.8 | 54.5 |
| Initial jobless claims | 181,000 | 195,000 |
| October factory orders | +1.0% | +0.4% |

## Commentary

- **KOSPI jumps 3%**: The KOSPI (+3.17%) and KOSDAQ (+3.27%) surged together, and the won strengthened to 1,321.3 per dollar, a 26-month high. A stronger won and foreign buying are reinforcing each other.
- **Strong US data**: ISM services at 55.8 (forecast 54.5) and jobless claims of 181K (forecast 195K) show a solid economy, and the 10-year rose to around 5.1%.
- **Divergence within risk assets**: Bitcoin plunged 9% while gold rose 2.5%. Money moved from speculative assets to traditional havens.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to November 2026, n=322): b=0.9786, long-run mean θ=3.11%, half-life about 32 months. The starting value is this post's 10-year yield of 5.10%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.97% (4.38–5.56%) | 4.64% (3.57–5.72%) | 51.9% (± 0.10 pp) | 2.38× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 238,273 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Korean stocks**: When the won strengthens, foreign investors gain from both share prices and currency, which improves flows. A 3% one-day jump can still signal overheating, so add exposure in stages.
- **Rate risk**: Solid US data raise expectations of Fed hikes. In the OU scenario below, the chance that the 10-year exceeds 5.25% within 12 months is about one in two, so avoid stretching duration (rate sensitivity) too far.

**Sources:** [investingLive (Dec 3 Americas FX wrap)](https://investinglive.com/news/investinglive-americas-fx-news-wrap-3-dec-bitcoin-breaks-november-low-as-u-s-stocks-rebound/), [The Motley Fool](https://www.fool.com/coverage/stock-market-today/2026/12/03/stock-market-today-dec-3-cybersecurity-stocks-soar-as-nvidia-faces-congress-and-the-dow-slips/), [Asia Economy](https://www.asiae.co.kr/article/2026120315330529181), [News1](https://www.news1.kr/finance/general-stock/6375275), US Treasury official yields, SPY and gold futures prices (FMP data)

> This material is provided for research and information purposes only and is not investment advice.
