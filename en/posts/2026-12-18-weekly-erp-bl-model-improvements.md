---
layout: post
title: "[Weekly Report] Five improvement tests for the AI ERP forecast and Black-Litterman — can CAPE, rolling windows and sign constraints beat the historical mean?"
date: 2026-12-18 18:30:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Research Center"
summary: "Last week our AI ERP model failed to beat the historical mean on real data. This week we applied, one by one, the improvements we had fixed in advance (CAPE earnings yield, rolling training window, sign and monotonicity constraints, shorter horizons), and added the credit spread (Baa − 10-year, from FRED) as a fourth feature in every model. With the credit spread the baseline's out-of-sample R² got worse (−40.4%); the model combining CAPE with the constraints was best at −9.8%, but it is still negative and the Clark–West test is not significant, so again no Black-Litterman view is used and market weights are kept. The 12-month loss probabilities are computed with variance-reduced Monte Carlo."
ko_url: /posts/2026-12-18-weekly-erp-bl-model-improvements.html
---
In [last week's weekly report](/en/posts/2026-12-11-weekly-erp-black-litterman-real-data.html) we forecast the US equity risk premium (ERP) with an AI ensemble (Ridge + gradient boosting) and used it as a Black-Litterman view on real data from 1990 to 2026. The out-of-sample \\(R^2_{OS}\\) was −26.4%, worse than the historical mean. This week we tested the four "next improvements" we listed then, **exactly as specified in advance**. We also obtained the **credit spread (Moody's Baa − 10-year Treasury, FRED BAA10Y)**, which had been missing because access was blocked, and added it as a fourth feature in all five models (updated 12/18).

> Bottom line: adding the credit spread made the baseline worse, from −26.4% to **−40.4%** \\(R^2_{OS}\\). The best combination (CAPE earnings yield + 120-month rolling window + sign/monotonicity constraints) reached **−9.8%**, still below the historical mean, and its Clark–West p-value of 0.38 is not significant. All five models have a negative 60-month rolling \\(R^2_{OS}\\), so by our rule **we again add no view and keep the 60/15/25 market weights**. CAPE and the sign constraints cut the errors substantially, and one gated backtest beat 60/40. How to read that result is the core of this week's report.

## Results at a glance

| Step | Output | This week |
|---|---|---|
| ① Data | Period / latest input | 1990.01–**2026.12** (December = month-to-date average to the 16th) / yield gap −1.08pp, CAPE 38.3, VIX 22.2, **credit spread 1.58pp** |
| ② Improvement tests | 12-month \\(R^2_{OS}\\) (2000.01–2025.12, 312 months) | Baseline −40.4% → CAPE −17.8% · constraints −14.2% · rolling −31.8% · **combined −9.8%** |
| ③ Credit-spread effect | Same model, without → with spread | Baseline −26.4% → −40.4%, combined −9.4% → −9.8% (only rolling improves) |
| ④ Significance | Clark–West one-sided p | 0.38–0.84 — **no variant is significant** |
| ⑤ Horizon | 1/3/12-month \\(R^2_{OS}\\) (baseline) | −12.0% / −28.8% / −40.4% |
| ⑥ Current forecast | Next-12-month excess return \\(Q\\) | Baseline **+8.36%** (last week +8.08%), variants +7.3% to +13.1% |
| ⑦ Decision | Use the view only if rolling \\(R^2_{OS}>0\\) | All five negative → **keep market weights 60/15/25** |
| ⑧ Risk | 12-month loss probability (variance-reduced MC) | 27.8% (≤ −10%: 7.0%, VaR95 11.7%, ES95 15.7%) |

---

## 1. Data update

Sources and definitions are unchanged from last week (Shiller S&P 500, earnings, dividends and 10-year yield; CBOE VIX; FRED source data for 2-year and 3-month yields). This week the latest input is **December 2026 month-to-date** (to 16 December); it will be replaced by final values next week.

**Credit spread added.** Through the FRED API we downloaded the daily spread between Moody's Baa corporate bond yields and the 10-year Treasury (BAA10Y) from 1989, and use **the average over the month's business days** as the monthly value. The credit spread is the default and liquidity compensation demanded by bond investors; theory and evidence generally say that wider spreads (more risk aversion) go with higher subsequent equity excess returns (Fama & French 1989).

**Latest inputs (December 2026, month-to-date)**

| Feature | Value | Position in the 1990–2025 distribution |
|---|---|---|
| Earnings yield \\(E/P\\) (3-month reporting lag) | 3.99% | |
| 10-year / 2-year / 3-month | 5.07% / 4.78% / 4.36% | |
| Yield gap \\(E/P-y_{10}\\) | **−1.08pp** | bottom 34% |
| CAPE / CAPE earnings yield | 38.3 / 2.57% | |
| CAPE gap \\(1/\text{CAPE}-y_{10}\\) | **−2.50pp** | bottom 17% |
| 10y − 2y | +0.29pp | bottom 29% |
| VIX monthly average | 22.2 | top 28% |
| **Credit spread Baa − 10y** | **1.58pp** | **bottom 10%** (mean 2.29pp, range 1.29–6.01pp) |

Measured by CAPE (price relative to 10-year average real earnings), equities look even more expensive than by the yield gap, because 10-year average earnings, which are less affected by the business cycle, are far below current earnings. CAPE is a computed value, not an observation, so we compute it ourselves from Shiller's raw data (price, earnings, CPI) as real price ÷ average real earnings over the previous 120 months. The credit spread is also in the bottom 10% since 1990: the credit market, too, is priced to pay very little for risk.

## 2. Test design — exactly as fixed last week

| Variant | What changes | Rationale |
|---|---|---|
| **V0 baseline** | 12/11 features (yield gap, 10y−2y, VIX) + credit spread, expanding window | Benchmark |
| **V1 CAPE gap** | Yield gap → \\(1/\text{CAPE}-y_{10}\\) | Removes noise in one-year earnings (Campbell & Shiller 1998) |
| **V2 rolling window** | Expanding → last 120 months only | Adapts faster to relationships that change over time |
| **V3 sign/monotone constraints** | Ridge coefficients \\(\ge0\\), monotone-increasing GBM, forecasts floored at 0 | Blocks signs that contradict theory (Campbell & Thompson 2008) |
| **V4 combined** | V1 + V2 + V3 | |

All five models use the credit spread as a fourth feature. Everything else (walk-forward, annual refit, 12-month purge, benchmark = historical mean up to that date) is unchanged. The sign-constrained Ridge is solved as non-negative least squares (NNLS) on standardized features. All four features have a positive theoretical sign (a larger gap, a steeper curve, a higher VIX and a wider spread all mean higher subsequent excess returns).

$$\min_{\beta\ge0}\ \sum_t\big(y_t-\bar y-z_t^\top\beta\big)^2+\lambda\lVert\beta\rVert^2,\qquad \hat y_t^{\,\text{CT}}=\max(\hat y_t,0)$$

**Significance test.** To check whether an \\(R^2_{OS}\\) above zero could be luck, we added the Clark–West (2007) test, the standard test when the benchmark (historical mean) is nested in the competing model.

$$f_t=(y_t-\bar y_t)^2-\Big[(y_t-\hat y_t)^2-(\bar y_t-\hat y_t)^2\Big],\qquad t_{CW}=\frac{\bar f}{\widehat{\text{se}}_{NW}(\bar f)}$$

Because 12-month cumulative returns overlap, the standard error uses Newey–West with 11 lags.

## 3. Results — better, but still negative

**12-month target, out of sample 2000.01–2025.12 (312 months), credit spread included**

| Variant | RMSE | \\(R^2_{OS}\\) | Forecast–outcome corr. | Hit rate | CW \\(t\\) | One-sided p |
|---|---|---|---|---|---|---|
| Historical mean (benchmark) | 17.31% | 0.0% | – | – | – | – |
| V0 baseline | 20.51% | −40.4% | −0.22 | 60.9% | −0.99 | 0.84 |
| V1 CAPE gap | 18.78% | −17.8% | −0.08 | 69.6% | +0.10 | 0.46 |
| V2 rolling 120 months | 19.87% | −31.8% | −0.11 | 60.9% | −0.19 | 0.58 |
| V3 sign/monotone | 18.50% | −14.2% | −0.23 | 76.6% | −0.34 | 0.63 |
| **V4 combined** | **18.13%** | **−9.8%** | −0.09 | 66.3% | **+0.30** | **0.38** |

**Ensemble \\(R^2_{OS}\\) by period**

| Variant | 2000–2007 | 2008–2012 | 2013–2019 | 2020–2025 |
|---|---|---|---|---|
| V0 baseline | −17.3% | −75.5% | −104.8% | −18.6% |
| V1 CAPE gap | −22.7% | −21.8% | −8.8% | +0.5% |
| V2 rolling | −20.4% | −43.3% | −156.5% | **+9.3%** |
| V3 constraints | −19.1% | −8.3% | +2.8% | −17.5% |
| V4 combined | −22.4% | +4.6% | −2.5% | −0.8% |

### Effect of adding the credit spread

| Variant | Without spread | With spread | Change |
|---|---|---|---|
| V0 baseline | −26.4% | −40.4% | **−14.0pp** |
| V1 CAPE gap | −13.1% | −17.8% | −4.7pp |
| V2 rolling | −39.6% | −31.8% | **+7.8pp** |
| V3 constraints | −14.2% | −14.2% | 0 (coefficient pinned at 0) |
| V4 combined | −9.4% | −9.8% | −0.4pp |

**Correlation of each feature with the next-12-month excess return, by period**

| Period | Yield gap | CAPE gap | 10y−2y | VIX | Credit spread | Mean 12-month excess return |
|---|---|---|---|---|---|---|
| 1990–1999 | +0.37 | **−0.29** | −0.36 | +0.12 | **−0.44** | 12.6% |
| 2000–2012 | +0.34 | **+0.64** | +0.39 | +0.18 | +0.30 | 2.0% |
| 2013–2026 | +0.05 | **+0.17** | −0.12 | +0.29 | +0.36 | 12.1% |

How to read this:

- **Contrary to expectations, the credit spread made the baseline worse.** Since 2000 its correlation has the theoretical positive sign (+0.30, +0.36), but in the 1990s, the first training period, it was −0.44, because stocks rose most in the late 1990s when spreads were narrow. The expanding-window model learned this opposite sign and was badly wrong in 2008–2019 (−104.8% in 2013–2019).
- **The rolling window and the sign constraints fix this.** V2, using only the last 120 months, forgets the opposite-sign period quickly and actually improved by 7.8pp with the spread; its \\(R^2_{OS}\\) since 2020 turned positive at +9.3%. The sign-constrained V3 pins the spread coefficient at 0 under the expanding window, so its results are the same as without the spread.
- **The CAPE gap is still the largest single improvement** (−40.4% → −17.8%). The yield gap lost its predictive power after 2013 (+0.05), while the CAPE gap kept +0.17. But the CAPE gap also had the opposite sign in the 1990s, when stocks kept getting more expensive and still delivered high returns.
- **2000–2007 is strongly negative for every variant.** Relationships learned in the 1990s bull market met the dot-com crash, and no simple fix rescues that period. The fact that relationships in the first ten years were the opposite of those afterwards is the main reason the overall \\(R^2_{OS}\\) is negative.

### What about shorter horizons?

| Target | OOS months | V0 \\(R^2_{OS}\\) (p) | V4 \\(R^2_{OS}\\) (p) |
|---|---|---|---|
| 1 month | 323 | −12.0% (0.92) | −9.7% (0.93) |
| 3 months | 321 | −28.8% (0.84) | −20.9% (0.88) |
| 12 months | 312 | −40.4% (0.84) | −9.8% (0.38) |

At shorter horizons the \\(R^2_{OS}\\) is smaller in absolute size but keeps its sign: monthly returns are so noisy that both the model's and the benchmark's errors grow. Shorter targets are not the answer.

## 4. Current forecast and the Black-Litterman decision

**December 2026 inputs, next-12-month excess return forecasts**

| Variant | Ridge | GBM | Ensemble \\(Q\\) | Rolling \\(\hat\sigma_e\\) | Rolling \\(R^2_{OS}\\) | Decision |
|---|---|---|---|---|---|---|
| V0 baseline | +9.60% | +7.12% | **+8.36%** | 14.87% | −69.5% | excluded |
| V1 CAPE gap | +8.71% | +8.10% | +8.41% | 15.05% | −73.9% | excluded |
| V2 rolling | +12.22% | +13.90% | +13.06% | 13.40% | −37.7% | excluded |
| V3 constraints | +7.63% | +6.95% | +7.29% | 14.90% | −70.3% | excluded |
| V4 combined | +7.82% | +7.81% | +7.82% | 14.81% | −68.3% | excluded |
| (ref.) historical mean | | | +8.58% | | | |

Rolling statistics use the 60 forecast errors realized for forecasts made in 2021.01–2025.12.

- **The baseline forecast of +8.36% is close to last week's +8.08%, but its content is completely different.** Without the credit spread, the same data give +6.99%. The spread adds 1.37pp because the model learned a **negative coefficient** in the 1990s (−3.5pp per 1pp of spread), so today's narrow spread (1.58pp) **raises** the forecast — the opposite of theory.
- Baseline Ridge contributions: yield gap −1.97pp, curve slope −0.62pp, VIX +1.11pp, **credit spread +2.51pp**. By contrast V4, trained on the last 120 months, gets the theoretical positive coefficient (+10.6pp per 1pp), so the narrow spread **lowers** its forecast by 5.5pp. The same variable is used in opposite directions depending on the training period.
- Forecasts range from +7.3% to +13.1% across variants. That one observation or one variable can move the forecast this much is itself **the reason not to use this model as a view**.

**Black-Litterman (Σ, market weights, \\(\delta=2.5\\), \\(\tau=0.05\\) as in the 12/04 example)**

| Asset | Equilibrium \\(\Pi\\) | Posterior \\(\mu_{\text{BL}}\\) (with V0 view) | ±15pp weights (with view) | **Weights under the rule** |
|---|---|---|---|---|
| US equities | 4.71% | 6.67% | 75% | **60%** |
| Korean equities | 4.98% | 6.60% | 15% | **15%** |
| US 10-year Treasuries | 0.59% | 0.69% | 10% | **25%** |

With the view, the expected US equity return moves 54% of the way toward \\(Q\\) and the weight hits the 75% cap. Every one of the five models gives a \\(Q\\) above the 4.71% equilibrium, so the outcome is the same whichever is used (V1's \\(Q=8.41\%\\) also gives 75%). **This week's conclusion is to keep market weights.**

## 5. Dynamic Black-Litterman backtest — by variant

Same method as last week (two assets, US equities and 10-year Treasuries; 60/40 centre ±15pp; monthly rolling Σ and Ω; gate = use the view only when rolling \\(R^2_{OS}>0\\)), run for all five models. Period 2006.01–2026.11 (251 months).

| Strategy | Ann. excess return | Ann. volatility | Sharpe | Max drawdown | Gate on |
|---|---|---|---|---|---|
| Fixed 60/40 | 5.98% | 7.52% | **0.79** | −29.2% | – |
| V0 always / gated | 6.18% / 6.00% | 8.04% / 7.61% | 0.77 / **0.79** | −29.1% / −29.2% | 4.8% |
| V1 always / gated | 6.29% / **6.36%** | 8.80% / 7.78% | 0.71 / **0.82** | −32.9% / −29.2% | 23.1% |
| V2 always / gated | 5.77% / 6.04% | 8.60% / 7.66% | 0.67 / 0.79 | −33.0% / −29.2% | 6.8% |
| V3 always / gated | 6.61% / 6.28% | 9.25% / 7.83% | 0.72 / 0.80 | −37.8% / −29.2% | 41.8% |
| V4 always / gated | 6.65% / 5.75% | 9.17% / 8.18% | 0.73 / 0.70 | −37.8% / −35.2% | 54.6% |
| (ref.) 100% US equities | 9.33% | 12.74% | 0.73 | −50.2% | – |

- **"Always use the view" was worse than 60/40 for all five models** (Sharpe 0.67–0.77). The equity weight sat at the cap in 59–82% of months, which deepened the drawdowns.
- **With the gate, V1 (CAPE) reached a Sharpe of 0.82, ahead of 60/40 (0.79).** The gate was on for 58 months in 2021–2025, with an information ratio of 0.50 and tracking error of 0.8% versus 60/40.
- We still do not switch the official model to V1: ① picking the best of five is itself a form of overfitting; ② its out-of-sample \\(R^2_{OS}\\) is still negative and Clark–West is not significant; ③ a Sharpe difference of 0.03 is hard to distinguish statistically over 20 years. Conversely, V4 had the best \\(R^2_{OS}\\) but the worst gated backtest (0.70) — **an example of why a model must not be chosen on a single metric**.
- Common to all: the gate reduced the damage from a bad model to almost zero (V0, V2, V3 gated ≈ 60/40). Last week's conclusion holds across the variants and with the credit spread.

## 6. 12-month loss probability — variance-reduced Monte Carlo

We simulated the next-12-month portfolio return under the current rule weights (60/15/25) and under the weights "if the view had been used" (75/15/10). Asset returns are multivariate lognormal; expected returns are the risk-free rate (3-month 4.36%) + equilibrium \\(\Pi\\) (or posterior \\(\mu_{\text{BL}}\\) with the view).

**Variance reduction** (centre rule: every Monte Carlo uses a variance-reduction method)

1. **Antithetic variates**: use \\(Z\\) and \\(-Z\\) in pairs
2. **Control variate**: the weighted sum of log returns \\(L=\sum_i w_i\ln(1+R_i)\\) is exactly normal, so \\(P(L<c)\\) is known analytically. It is highly correlated with the loss indicator \\(\mathbf 1\{R_p<c\}\\), so we use it as the control.

$$\hat p_{CV}=\frac1n\sum_{k=1}^n\Big[Y_k-\hat\beta\big(X_k-\Phi\big(\tfrac{\ln(1+c)-m_L}{s_L}\big)\big)\Big],\qquad Y_k=\mathbf 1\{R_{p,k}<c\},\ X_k=\mathbf 1\{L_k<\ln(1+c)\}$$

**Results (40,000 paths)**

| Portfolio | Loss threshold | Plain MC (s.e.) | Antithetic + control (s.e.) | VR factor | Equivalent plain paths |
|---|---|---|---|---|---|
| Rule 60/15/25 | below 0% | 27.91% (0.224pp) | **27.81%** (0.046pp) | **24.3×** | ≈ 970k |
| | ≤ −10% | 6.93% (0.127pp) | **7.00%** (0.039pp) | 10.6× | ≈ 420k |
| | ≤ −20% | 0.65% (0.040pp) | **0.63%** (0.020pp) | 4.2× | ≈ 170k |
| With view 75/15/10 | below 0% | 25.89% (0.219pp) | **25.77%** (0.037pp) | 35.3× | ≈ 1.41m |
| | ≤ −10% | 8.16% (0.137pp) | **8.19%** (0.029pp) | 22.3× | ≈ 890k |
| | ≤ −20% | 1.28% (0.056pp) | **1.27%** (0.018pp) | 9.9× | ≈ 400k |

| Portfolio | Mean 12-month return (MC / exact) | VaR 95% | ES 95% |
|---|---|---|---|
| Rule 60/15/25 | 8.42% / 8.44% | 11.7% | 15.7% |
| With view 75/15/10 | 10.98% / 11.00% | 13.0% | 17.7% |

- Antithetics alone reduce the variance only about 1.6× (whether a loss occurs is not symmetric). **Most of the reduction comes from the control variate with a known exact probability.** Further into the tail (−20%) more paths disagree between the two indicators, so the factor shrinks.
- With the view the expected return rises 2.6pp, but the probability of a loss of −20% or worse doubles from 0.63% to 1.27% and ES worsens by 2.0pp. That higher expected return exists only if one trusts **the view of a model that failed validation**.

## 7. Summary and next week

1. We tested all four improvements fixed in advance. **The CAPE gap and the sign constraints helped, the rolling window helped only partly (when the credit spread is included), and shorter horizons did not help.**
2. The credit spread's correlation has opposite signs in the 1990s and after 2000, so it made the expanding-window baseline worse, from −26.4% to −40.4%. Adding a variable does not by itself create predictive power.
3. Even the best combination, at \\(R^2_{OS}=-9.8\%\\), does not beat the historical mean and is not significant. **The allocation stays at the 60/15/25 market weights.**
4. The gated Black-Litterman prevented large losses for every variant and beat 60/40 with the CAPE model. Because of the risk of after-the-fact selection we keep the official model and **report V1 every week as an observation model**.
5. Next steps:
   - **Forecast combination and shrinkage toward the historical mean** (Rapach, Strauss & Zhou 2010): average several forecasts instead of one model and pull them toward the historical mean to reduce variance
   - Final December data
   - A **structural-break test** to detect periods, like the 1990s, when relationships (especially the signs of the credit spread and CAPE) flip

## Downloads {#download}

[📦 Download the ERP·BL improvement-test files (zip, about 4.6 MB)](/downloads/erp-bl-weekly-2026-12-18.zip)

- **ERP_BL_Weekly_2026-12-18.xlsx** — Summary, real data, OOS validation, BL and dynamic backtest (last week's structure, through December month-to-date) plus the **variant forecasts, improvement tests and Monte Carlo** sheets. Variant \\(R^2_{OS}\\), CAPE earnings yield, 1/3/12-month targets and the control variate's exact probability (NORM.S.DIST) are live cell formulas. (Clark–West statistics and MC results are Python values.)
- **Calculation sheets (updated 12/18)** — **신용스프레드 / credit spread** (FRED BAA10Y daily → monthly AVERAGEIFS, linked to column W of the real-data sheet), **CAPE계산** (real price ÷ average real earnings of the previous 120 months from Shiller's raw data; CAPE is computed, not observed), **Ridge계산** (for each of the 9 series — V0–V4 at 12 months and V0/V4 at 1 and 3 months — and each refit date, the coefficients are computed in formulas from means, standard deviations, correlations and covariances by solving the 4×4 system with Cramer's rule; the sign-constrained version picks, in formulas, the solution with the smallest objective among the 15 feature subsets whose coefficients are all ≥ 0), **GBM트리** (split and leaf values of the 150 trained trees for each series and refit date) and **예측계산** (monthly Ridge, GBM and ensemble forecasts as cell formulas; difference from Python below 10⁻¹³)
- **erp_bl_weekly.py** — full code for the five-variant walk-forward, credit-spread download (FRED API; key read from the FRED_API_KEY environment variable), Clark–West test, Black-Litterman, dynamic backtest and variance-reduced Monte Carlo
- **build_excel.py**, **calc_sheets.py**, **data/** (raw CSVs), **README.txt**, **requirements.txt**

🔒 The archive is AES-256 encrypted; please contact the research centre for the password. Windows' built-in extractor does not support AES, so use **7-Zip** or **Bandizip** (**Keka** on Mac).

**Data sources:** [Shiller S&P 500 data (datasets/s-and-p-500)](https://github.com/datasets/s-and-p-500), [CBOE VIX (datasets/finance-vix)](https://github.com/datasets/finance-vix), FRED [DGS2](https://fred.stlouisfed.org/series/DGS2) and [DTB3](https://fred.stlouisfed.org/series/DTB3) source data (via Alpha Vantage), [FRED BAA10Y](https://fred.stlouisfed.org/series/BAA10Y)

**References:** Campbell & Shiller (1998), *Valuation Ratios and the Long-Run Stock Market Outlook*; Campbell & Thompson (2008), *Predicting Excess Stock Returns Out of Sample*; Clark & West (2007), *Approximately Normal Tests for Equal Predictive Accuracy in Nested Models*; Fama & French (1989), *Business Conditions and Expected Returns on Stocks and Bonds*; Goyal & Welch (2008); Rapach, Strauss & Zhou (2010), *Out-of-Sample Equity Premium Prediction: Combination Forecasts and Links to the Real Economy*; Black & Litterman (1992); Glasserman (2003), *Monte Carlo Methods in Financial Engineering*.

> This report is for research and information only and does not recommend buying or selling any financial product. Backtests and simulations on historical data do not guarantee future performance.
