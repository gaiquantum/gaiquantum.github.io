---
layout: post
title: "Last week of November — KOSPI recovers to 5,221, US Treasury yields hover in the 4.9% range"
date: 2026-11-30 18:00:00 +0900
categories: [board]
tag: "거시변수"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-11-30-weekly-rates-kospi-rebound.html
---
The last week of November saw the KOSPI rebound quickly after a sharp sell-off, while US Treasury yields held in the 4.9% range waiting for their next direction.

## KOSPI: closes at 5,221 on foreign buying

- On November 30 the KOSPI closed at **5,221.17**. Net buying by foreign investors lifted the index.
- The index, which briefly fell below 4,700 on November 25, recovered more than 500 points in just a few days.

## US Treasury yields (%)

| Date | 3M | 2Y | 5Y | 10Y | 30Y |
|---|---|---|---|---|---|
| 11/25 | 4.34 | 4.61 | 4.65 | 4.85 | 5.24 |
| 11/27 | 4.35 | 4.69 | 4.74 | 4.94 | 5.33 |
| 11/30 | 4.32 | 4.74 | 4.76 | 4.93 | 5.31 |

The 2-year yield rose 13bp over the week, so short-term rates moved first. We read this as a sign that markets have started to price in the possibility of further Fed tightening.

## Checkpoints

- First week of December: US October JOLTS (job openings), November ISM manufacturing, November employment report (12/4)
- FOMC on December 8–9

## Commentary

- **Short rates moved first**: Over the week the 2-year rose 13 bp and the 10-year 8 bp, so the 2-year rose more. This "bear flattening", with short yields rising faster than long ones, appears when the market prices further Fed tightening ahead of growth.
- **KOSPI's V-shaped rebound**: Foreign buying lifted the index from below 4,700 on November 25 back to 5,221. A quick rebound after a sharp drop suggests the fall was closer to a flow shock than to weaker fundamentals.
- **10-year stuck in the 4.9% range**: Long yields could not pick a direction just below 5%. Jobs and manufacturing data in the first week of December were set to decide a breakout.

## Model analysis

This analysis was added on 2026-12-26 using only data published by this post's date. The model formulas and assumptions are set out in the [December 25 market-data post](/en/posts/2026-12-25-market-data.html).

**① Nelson–Siegel yield curve**

| Level β0 | Slope β1 | Curvature β2 | λ | Error (RMSE) | 1y-ahead forward | 5y-ahead forward |
|---|---|---|---|---|---|---|
| 5.46% | −1.07 | 0.00 | 0.203 | 9.1bp | 4.58% | 5.07% |

The cheapest maturity against the curve (yield above the fit) is the 2-year (+16.2bp), and the richest is the 3-month (−9.5bp).

**② Mean-reversion (OU) forecast of the 10-year yield**

Estimated on monthly 10-year yields (January 2000 to October 2026, n=321): b=0.9790, long-run mean θ=3.13%, half-life about 33 months. The starting value is this post's 10-year yield of 4.93%.

| 3-month mean (90% interval) | 12-month mean (90% interval) | Chance of touching 5.25% or more within 12 months | Variance-reduction factor |
|---|---|---|---|
| 4.82% (4.23–5.41%) | 4.52% (3.45–5.60%) | 35.3% (± 0.10 pp) | 2.16× |

The probability uses 100,000 Monte Carlo paths with month-end monitoring. Antithetic variates plus a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly) give the precision of about 216,333 plain-MC paths. The long-run mean θ is heavily shaped by the low-rate 2000s and 2010s, so this forecast is **a scenario that assumes mean reversion holds**.

## Investment insights

- **Bonds**: With the 2-year rising fast, there is little reason to rush into short notes. Keep maturities short until the policy-rate path is clearer, and buy long bonds in stages near 5%.
- **Stocks**: A rebound led by foreign flows can easily reverse if US yields rise again. Following foreigners' favourite sectors such as semiconductors makes sense, but positions are worth reviewing if the US 10-year breaks above 5%.

**Sources:** US Treasury yields (FMP data), [Newspim](https://www.newspim.com/news/view/20261202001089), [Seoul Economic Daily (English)](https://en.sedaily.com/world/2026/12/02/us-treasury-yields-climb-across-the-board-10-year-tops-5)

> This material is provided for research and information purposes only and is not investment advice.
