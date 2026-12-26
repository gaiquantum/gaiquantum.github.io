---
layout: post
title: "[Market Data] December 25 — KOSPI, US stocks (Christmas Eve), Treasury yields, commodities and FX at a glance"
date: 2026-12-25 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-25-market-data.html
---
## Korean stocks (close, December 24)

| Index | Close | Change |
|---|---|---|
| KOSPI | **5,246.43** | +22.99 (+0.44%) |
| KOSDAQ | **737.23** | −3.30 (−0.45%) |
| USD/KRW | **1,335.4** | −3.5 won |

| KOSPI net buying by investor | Amount |
|---|---|
| Foreigners | −KRW 434.3 bn |
| Institutions | +KRW 1,542.4 bn |
| Individuals | −KRW 1,151.4 bn |

| Key stocks | Close | Change |
|---|---|---|
| Samsung Electronics | KRW 183,700 | +1.60% |
| SK hynix | KRW 1,178,000 | +0.08% |
| SK Square | | +2.88% |
| Hyundai Motor | | +3.16% |
| LG Energy Solution | | −3.15% |
| Samsung Biologics | | −0.97% |

## US stocks (close, December 24; early close at 1 p.m.)

| Index | Close | Change |
|---|---|---|
| Dow Jones | 50,539.15 | +432.69 (+0.86%) |
| S&P 500 | 7,430.93 | +52.49 (+0.71%) |
| Nasdaq Composite | 25,187.15 | +158.19 (+0.63%) |
| Russell 2000 | 2,701.40 | +0.47% |
| SPY (S&P 500 ETF) | $740.23 | +5.79 (+0.79%) |

Indices from AP (published by El Balad); SPY from FMP.

## US Treasury yields (Treasury, December 24)

| Maturity | Yield | Change |
|---|---|---|
| 3-month | 4.46% | 0bp |
| 6-month | 4.66% | 0bp |
| 1-year | 4.77% | +2bp |
| 2-year | 4.85% | −1bp |
| 5-year | 4.86% | −1bp |
| 10-year | 5.04% | +1bp |
| 30-year | 5.43% | +1bp |

The 10-year minus 2-year spread is +19bp, a little steeper than the previous day (+17bp).

## Commodities

| Asset | Price | Change | Basis |
|---|---|---|---|
| Gold futures | $3,646.70 | +28.10 (+0.78%) | FMP quote |
| Brent | $88.22 | −0.3% | AP via El Balad |

## Holiday schedule

| Date | Event |
|---|---|
| Fri 25 | US stock markets closed for Christmas |
| Mon 28 | US stock markets reopen |

## Commentary

- **Curve shape**: Yields rise from 4.35% at 1 month to 5.43% at 30 years. The 2-year is stuck near 4.85%, while the 10-year is back above 5% at 5.04%. Hopes for policy-rate cuts have faded, and long maturities are carrying a term premium for fiscal and supply pressure.
- **Stocks are holding up against rates**: Even with the 10-year above 5%, all three major US indices rose 0.6–0.9% into Christmas Eve. Holiday trading was thin, so the gain should not be read straight into a trend.
- **Korean flows**: Institutions bought ₩1.5 trillion and absorbed foreign selling. The won firmed to 1,335.4 per dollar, which eases foreign investors' losses in dollar terms a little.

## Model analysis ① Nelson–Siegel yield curve

We fitted the Nelson–Siegel model to 12 maturities of the US Treasury curve for December 24.

$$y(\tau)=\beta_0+\beta_1\frac{1-e^{-\lambda\tau}}{\lambda\tau}+\beta_2\left(\frac{1-e^{-\lambda\tau}}{\lambda\tau}-e^{-\lambda\tau}\right)$$

\\(\lambda\\) was found by grid search and the \\(\beta\\) by least squares.

| Factor | Estimate | Meaning |
|---|---|---|
| \\(\beta_0\\) (level) | 5.66% | Rate level at very long maturities |
| \\(\beta_1\\) (slope) | −1.14 pp | Short rates sit about 1.1 pp below long rates |
| \\(\beta_2\\) (curvature) | −0.01 pp | Almost no hump at intermediate maturities |
| \\(\lambda\\) | 0.188 | The slope factor fades quickly beyond 3–4 years |
| Fit error (RMSE) | 10.4 bp | |

**Residuals (actual − model)**: the 1-year (+15.6 bp) and 2-year (+14.7 bp) yield more than the curve (relatively cheap). The 7-year (−8.8 bp) and 10-year (−9.8 bp) yield less (relatively rich). The 20-year is still above the curve at +10.3 bp.

The model's **instantaneous forward rates** are 4.71% in 1 year, 4.87% in 2 years, 5.21% in 5 years and 5.44% in 9 years. Market prices contain almost no expectation that rates will fall.

## Model analysis ② Mean-reversion (OU) forecast of the 10-year yield

We treat the 10-year yield \\(r_t\\) as an Ornstein–Uhlenbeck (Vasicek) process and estimate it on monthly data as an AR(1).

$$dr_t=\kappa(\theta-r_t)\,dt+\sigma\,dW_t\quad\Longleftrightarrow\quad r_{t+1}=a+b\,r_t+\varepsilon_{t+1},\;\; b=e^{-\kappa\Delta t},\;\; \theta=\frac{a}{1-b}$$

**Estimates (monthly, 2000-01 to 2026-11, n=322)**: \\(b=0.9786\\), \\(\theta=3.11\%\\), \\(\kappa=0.26\\) per year (half-life about 32 months), monthly shock s.d. \\(\sigma=0.21\\) pp. The starting value is the December 24 10-year yield of 5.04%. The distribution \\(h\\) months ahead is exactly normal.

$$\mathbb{E}[r_{t+h}]=\theta+(r_t-\theta)b^{h},\qquad \mathrm{Var}[r_{t+h}]=\sigma^2\frac{1-b^{2h}}{1-b^{2}}$$

| Horizon | Mean | 90% interval | Probability |
|---|---|---|---|
| 3 months | 4.92% | 4.33–5.51% | Above 5%: 41.1% |
| 12 months | 4.60% | 3.52–5.68% | Below 4.5%: 43.9% |

**Monte Carlo (path-dependent probability)**: the probability that the month-end 10-year yield touches 5.25% or more at least once in the next 12 months is **45.5%** (standard error 0.10 pp); for 5.50% it is **22.2%**. We combined antithetic variates with a control variate (the indicator "at or above 5.25% after 12 months", whose probability is known exactly). With 100,000 paths we got the precision of about 235,000 plain-MC paths (variance-reduction factor **2.35×**).

**Limits**: using only the last 10 years (2016-12 to 2026-11) gives \\(b=0.998\\), close to a unit root, so mean reversion cannot be confirmed. The long-sample \\(\theta=3.11\%\\) is heavily shaped by the low-rate years of the 2000s and 2010s. The forecast above is therefore **a scenario that assumes statistical mean reversion still holds**, not a projection.

**Comparing the two models**: the gap between the Nelson–Siegel forwards (5.2–5.4%) and the OU 12-month mean (4.60%) shows the market is pricing a higher term premium and lasting high rates, not a return to the historical average.

## Investment insights

- **Bonds**: A 10-year above 5% is attractive for carry, but the model's 12-month 90% interval is more than 2 pp wide. Building a ladder or barbell over time is more efficient for the risk than buying long bonds in one go. By the Nelson–Siegel residuals, 1–2-year notes are cheap to the curve and suit short-term cash, while 7–10-year notes are relatively rich.
- **Stocks**: With the 10-year at 5% or more, the relative appeal of stocks (earnings yield minus bond yield) is thin. This is a rally in thin year-end trading, so in a scenario where yields rise to 5.25–5.5% (probability 22–46% above), volatility in highly valued growth stocks may rise (see the duration logic in the [earnings surprise post](/en/posts/2026-12-21-earnings-expectations.html)).
- **Korea**: A firmer won and institutional buying are supporting the index, but foreigners are still net sellers. If US long rates rise further, dollar strength could hurt foreign flows again, so a move back above 1,350 won per dollar is worth treating as a warning sign.
- **Gold**: Gold futures rebounded, but high real rates (5-year TIPS real yield around 2.7%) are a headwind for a non-yielding asset like gold.

**Sources:** [Hanyang Economy (in Korean)](https://www.hanyangeconomy.com/news/articleView.html?idxno=80310), [AP via El Balad](https://el-balad.com/17079010), [StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-24-2026), [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, gold futures, Treasury yields)](https://site.financialmodelingprep.com/)

> This material is provided for research and information purposes only and is not investment advice.
