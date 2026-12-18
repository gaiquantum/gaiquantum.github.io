---
layout: post
title: "[Weekly Issue] The AI chip whipsaw and the KOSPI shock — when ±8% days become normal, how do we measure tail risk?"
date: 2026-12-18 20:40:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Research Center"
summary: "This week's biggest market issue was semiconductors. While the US chip index swung from −4.7% to +8.65% in a day, the KOSPI plunged 5.36% on 11 December and foreign investors sold for ten straight sessions. Using daily data for the chip ETF (SOXX) and the S&P 500 (SPY), we compute volatility clustering (EWMA), the S&P 500's chip beta, a 99% VaR backtest and 20-day tail risk with variance-reduced Monte Carlo. Given volatility already near 80% a year, this week's big moves were only 1–2σ events, and normal VaR understated the chips' tails."
ko_url: /posts/2026-12-18-weekly-issue-chip-shock.html
---
From this week the centre publishes, alongside the regular [AI ERP·Black-Litterman report](/en/posts/2026-12-18-weekly-erp-bl-model-improvements.html), a **weekly issue report**: we pick **the biggest issue of the week in securities and financial markets (two if needed)**, analyse it and attach a worked example (Python code + live-formula Excel). The first topic is **the AI chip whipsaw and the KOSPI shock**.

> Bottom line: the daily volatility of the chip ETF (SOXX) is now **about 83% annualised** (5.2% a day), more than three times the S&P 500's. At that level, this week's +8.7% chip rally was only a **1.8σ** move. The real story of the week is that volatility stays high (volatility clustering). About **two-thirds of the S&P 500's daily variation moved with chips**, and a normal 99% VaR was breached by chip losses **five times as often as expected** and is statistically rejected. In a model where volatility updates every day, the probability that chips **fall 20% or more in the next 20 trading days is 19.2%**, higher than with constant volatility (16.9%).

## The week at a glance

| Date (Seoul) | KOSPI | Foreign net buying | KRW per USD | Previous US session SOXX / SPY |
|---|---|---|---|---|
| 12/10 (Thu) | 5,351.09 (+1.71%) | – | 1,321.2 | +3.51% / +0.05% |
| 12/11 (Fri) | **5,064.32 (−5.36%)** | **−₩2.69tn** | 1,327.7 | **−5.02%** / −2.93% |
| 12/14 (Mon) | 5,131.24 (+1.32%) | −₩0.96tn | 1,322.3 | +3.89% / +0.25% |
| 12/15 (Tue) | 5,010.04 (−2.36%) | **−₩2.80tn** | 1,344.4 | −3.28% / −1.11% |
| 12/16 (Wed) | 5,039.69 (+0.59%) | −₩0.94tn | 1,350.0 | −0.74% / −1.27% |
| 12/17 (Thu) | 5,153.66 (+2.26%) | −₩0.48tn | 1,344.8 | **+6.57%** / +1.10% |
| (ref.) 17 Dec, US | | | | **+8.73% / +3.30%** |

- The day after US chips fell 4.7% (Philadelphia Semiconductor Index) on 10 December, the KOSPI **plunged 5.36%**. SK hynix lost 8.12% and Samsung Electronics 5.89%; 118 stocks rose and 765 fell. The Seoul Shinmun cited fears of prolonged Fed tightening on US inflation, the funding burden of AI data centres, foreign selling of chips and thin year-end liquidity.
- Foreign investors sold the KOSPI for **ten straight sessions** through 17 December; net selling over the five sessions from 11 to 17 December alone was **₩7.88 trillion**.
- From 10 to 17 December the KOSPI fell 3.69% and the won weakened 1.79%, so **in dollars the KOSPI lost 5.38%** (see our [FX decomposition note](/en/posts/2026-12-17-fx-dollar-return.html)).
- In the US the S&P 500 entered a correction at −10.7% from its peak (14 Dec), then recovered to 7,196 as chips rebounded +6.6% and +8.7% over two days.
- With only six observations, the correlation between "US chip return the previous day" and "KOSPI return the next day" was **0.92**: the KOSPI effectively moved as the next-day edition of US chips.

---

## 1. What we computed

| Question | Method | Data |
|---|---|---|
| How high is chip volatility now? | RiskMetrics EWMA (\\(\lambda=0.94\\)) | SOXX and SPY daily closes 2026.07.29–12.17 (99 returns) |
| How tied is the S&P 500 to chips? | OLS beta, EWMA correlation and beta | same |
| Did the usual VaR survive the swings? | Normal EWMA 99% VaR, Kupiec test | last 79 trading days |
| Tail risk over the next 20 trading days? | Monte Carlo with updating volatility + variance reduction | volatility as of 12/18 |

SOXX had a 3-for-1 split on 5 November 2026, so earlier prices are divided by 3 (450.41 the day before the split → 150.14).

**EWMA volatility.** Yesterday's shock raises today's variance, and the effect decays at rate \\(\lambda\\).

$$\sigma_t^2=\lambda\,\sigma_{t-1}^2+(1-\lambda)\,r_{t-1}^2,\qquad \sigma_{12,t}=\lambda\,\sigma_{12,t-1}+(1-\lambda)\,r_{1,t-1}r_{2,t-1},\qquad \rho_t=\frac{\sigma_{12,t}}{\sigma_{1,t}\sigma_{2,t}}$$

With \\(\lambda=0.94\\) a shock's half-life is about 11 trading days. The starting value is the mean squared return of the first 20 days, and the value for day \\(t\\) uses only information up to the day before (a forecast).

## 2. Volatility — this week's "surge" was a 1.8σ move

| Measure | SOXX (chips) | SPY (S&P 500) |
|---|---|---|
| Full-period annualised volatility | **63.3%** | 18.8% |
| EWMA daily σ on 12/18 (annualised) | **5.21% (82.8%)** | 1.65% (26.2%) |
| Lowest / highest EWMA σ in the period | 2.20% (10/14) / 5.87% (11/25) | |
| Days with \\(\lvert r\rvert\ge5\%\\) / \\(\ge8\%\\) (of 99) | **17 / 7** | |
| 12/17 return and standardised value \\(z=r/\sigma\\) | +8.73% → **z = 1.78** | +3.30% → z = 2.22 |

**Largest standardised moves (by z)**

| Date | SOXX | SPY | Forecast σ that day | z |
|---|---|---|---|---|
| 11/05 | **−12.15%** | −4.41% | 3.31% | **−3.67** |
| 10/30 | −8.24% | −1.77% | 2.74% | −3.01 |
| 10/22 | −6.79% | −1.18% | 2.35% | −2.89 |
| 11/23 | +13.63% | +4.71% | 4.74% | +2.87 |
| 11/20 | −10.55% | −3.64% | 4.10% | −2.57 |

- Chip volatility rose **2.7-fold**, from 2.2% a day in mid-October to 5.9% at the end of November, and has hardly come down since. The real "events" were the drops of late October and November; this week's −5.0%, +6.6% and +8.7% were **ordinary sizes within the higher volatility**.
- This is **volatility clustering**: big moves follow big moves, so a one-day rebound (+8.7%) should not be read as the end of the risk. At the same σ, −8.7% is just as likely.

## 3. The S&P 500's chip beta

$$r_{\text{SPY},t}=\alpha+\beta\,r_{\text{SOXX},t}+\varepsilon_t$$

| Item | Value |
|---|---|
| \\(\beta\\) (OLS, 99 days) | **0.244** |
| \\(R^2\\) | **67.5%** |
| Correlation (full period / EWMA on 12/18) | 0.82 / **0.87** (0.52–0.92 within the period) |
| EWMA beta (12/18) | 0.275 |

**Chip shock → expected S&P 500 move**

| SOXX one-day shock | −12% | −8% | −5% | +5% | +8% | +12% |
|---|---|---|---|---|---|---|
| SPY (OLS β) | −2.95% | −1.97% | −1.24% | +1.20% | +1.94% | +2.91% |

- Chips are only part of the S&P 500's market value, yet **about two-thirds of its daily variation moved with chips**. As AI infrastructure spending runs through big tech, power and data centres, the whole index is tied to a single chip factor.
- Multiplying the 17 December chip move (+8.73%) by the beta gives SPY +2.1%, but SPY actually rose 3.30%; factors outside chips (such as solid jobless-claims data) added 1.2pp.
- The KOSPI has a much larger weight in chip giants than the US market and reacts more strongly to the same shock: the KOSPI's −5.36% on 11 December was almost the same size as SOXX's −5.02% the day before.

## 4. Did the usual VaR hold? — Kupiec test

The EWMA 99% VaR under normality is \\(\text{VaR}_{99,t}=2.326\,\sigma_t\\). We counted how often actual losses exceeded it over 79 trading days.

$$LR=-2\Big[(N-k)\ln(0.99)+k\ln(0.01)-(N-k)\ln\big(1-\tfrac kN\big)-k\ln\tfrac kN\Big]\sim\chi^2_1$$

| Item | SOXX | SPY |
|---|---|---|
| Days evaluated \\(N\\) | 79 | 79 |
| Exceedances \\(k\\) (0.79 expected) | **4** (10/22, 10/30, 11/05, 11/20) | 3 (10/30, 11/05, 11/20) |
| Exceedance rate | **5.1%** | 3.8% |
| LR / p-value | 6.69 / **0.010** | 3.65 / 0.056 |
| Verdict (5%) | **Rejected — tails understated** | Kept, at the margin |

- For chips the exceedance rate was 5% instead of 1%: **normal VaR understated the tails**. The first shocks of the volatility build-up (10/22, 10/30, 11/05) arrived before EWMA could catch up.
- In practice, portfolios heavy in chips (including the KOSPI) should also use ① fat-tailed distributions (e.g. Student t), ② stress scenarios (a −12% day) and ③ simulations with updating volatility as below.

## 5. Tail risk over the next 20 trading days — variance-reduced Monte Carlo

Starting from the 12/18 volatility (SOXX 5.21%, SPY 1.65%) we generated 40,000 paths of 20 trading days. On each path volatility updates daily by the EWMA rule, so a loss raises the next day's volatility.

**Variance reduction** (centre rule: every Monte Carlo uses a variance-reduction method)

1. **Antithetic variates**: use \\(Z\\) and \\(-Z\\) in pairs
2. **Control variate**: the log return of the "constant-volatility" path built from the same random numbers, \\(L=\sigma_0\sum_{k=1}^{20}Z_k\\), is exactly normal, so its loss probability is known analytically.

$$\hat p_{CV}=\frac1n\sum_{i}\Big[Y_i-\hat\beta\Big(X_i-\Phi\Big(\frac{\ln(1+c)}{\sigma_0\sqrt{20}}\Big)\Big)\Big],\quad Y_i=\mathbf 1\{R_{20,i}<c\},\ X_i=\mathbf 1\{L_i<\ln(1+c)\}$$

| Asset | 20-day loss threshold | Plain MC (s.e.) | Antithetic + control (s.e.) | VR factor | Equivalent plain paths | Exact, constant volatility |
|---|---|---|---|---|---|---|
| SOXX | ≤ −10% | 35.58% (0.239pp) | **35.80%** (0.089pp) | **7.2×** | ≈ 290k | 32.57% |
| | ≤ −20% | 19.01% (0.196pp) | **19.16%** (0.089pp) | 4.8× | ≈ 190k | 16.93% |
| | ≤ −30% | 7.84% (0.134pp) | **7.81%** (0.072pp) | 3.5× | ≈ 140k | 6.31% |
| SPY | ≤ −5% | 24.91% (0.216pp) | **24.53%** (0.077pp) | 7.8× | ≈ 310k | 24.39% |
| | ≤ −10% | 8.00% (0.136pp) | **7.96%** (0.062pp) | 4.8× | ≈ 190k | 7.71% |

| Asset | 20-day VaR 95% | VaR 99% | ES 95% |
|---|---|---|---|
| SOXX | 34.1% | 45.8% | 41.2% |
| SPY | 11.7% | 16.8% | 14.9% |

- **Updating volatility fattens the tails.** The probability of chips falling 30% or more within 20 days is 6.3% with constant volatility but 7.8% in the updating model, about 1.2 times as high, and the gap grows further into the tail.
- The variance-reduction factors were 3.5–7.8×. Because the control's probability is known exactly, 40,000 paths gave the precision of 140,000–310,000 plain paths. Further into the tail the two indicators disagree on more paths, so the factor shrinks.
- These numbers are not forecasts but **the size of the risk if current volatility persists**. The shocks are normal, so as section 4 shows the true tails may be fatter still.

## 6. Takeaways from this week's issue

1. **This week was not a new shock but persistent high volatility.** With chip volatility at 5% a day (80%+ a year), ±8% is a 1–2σ move. One rebound day does not mean the risk is over.
2. **Both the S&P 500 and the KOSPI are tied to a single chip factor.** Two-thirds of the S&P 500's variation moved with chips, and the KOSPI followed the previous day's US chips almost one for one. Diversification works less than usual.
3. **Normal VaR understated the chips' tails** (Kupiec rejection). Portfolios heavy in chips or the KOSPI should add stress scenarios and updating-volatility simulations.
4. Ten straight sessions of foreign selling combined with a weaker won made the KOSPI's dollar loss 1.7pp larger than its won loss. A return of foreign buying likely needs both lower chip volatility and a steadier exchange rate.
5. This is consistent with the conclusion of the [ERP·Black-Litterman report](/en/posts/2026-12-18-weekly-erp-bl-model-improvements.html) published the same day (no view, keep market weights): with volatility this high, it is better not to shift weights on a view whose predictive power has not been validated.

## Downloads {#download}

[📦 Download the weekly-issue example (zip, about 0.05 MB)](/downloads/weekly-issue-chip-shock-2026-12-18.zip)

- **Chip_Shock_Weekly_Issue_2026-12-18.xlsx** — data (split adjustment and return formulas), **EWMA** (variance and covariance recursions; volatility, correlation, beta, z, 99% VaR and exceedance flags are all cell formulas and recalculate if λ changes), **chip beta** (SLOPE, RSQ, shock scenarios), **VaR backtest** (Kupiec LR, CHISQ.DIST.RT), **KOSPI week** (dollar returns), **Monte Carlo** (plain MC vs antithetic + control, VR factors, exact probabilities as NORM.S.DIST formulas). LibreOffice recalculation matches Python (EWMA difference 0)
- **chip_shock.py** (full analysis), **build_excel.py**, **data/** (SOXX and SPY daily closes, KOSPI week table), **README.txt**

🔒 The archive is AES-256 encrypted; please contact the research centre for the password. Windows' built-in extractor does not support AES, so use **7-Zip** or **Bandizip** (**Keka** on Mac).

**Data sources:** SOXX and SPY daily closes — Alpha Vantage TIME_SERIES_DAILY. KOSPI, foreign net buying and FX — original articles (Seoul Shinmun, Market Times, Asia Economy and others) cited in the centre's board hot-news posts ([12/14](/en/posts/2026-12-14-hot-news.html), [12/15](/en/posts/2026-12-15-hot-news.html), [12/16](/en/posts/2026-12-16-hot-news.html), [12/17](/en/posts/2026-12-17-hot-news.html), [12/18](/en/posts/2026-12-18-hot-news.html)). SOXX 3-for-1 split: [Pluang](https://pluang.com/en/news-feed/soxx-split-3-untuk-1-apa-yang-berubah-dan-tetap).

**References:** J.P. Morgan/Reuters (1996), *RiskMetrics — Technical Document*; Kupiec (1995), *Techniques for Verifying the Accuracy of Risk Measurement Models*; Engle (1982), Bollerslev (1986) — ARCH/GARCH; Glasserman (2003), *Monte Carlo Methods in Financial Engineering*.

> This report is for research and information only and does not recommend buying or selling any financial product. Results computed on historical data and simulations do not guarantee future performance.
