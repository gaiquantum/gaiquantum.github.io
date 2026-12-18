---
layout: post
title: "[Weekly Report] Five improvement tests for the AI ERP forecast and Black-Litterman — can CAPE, rolling windows and sign constraints beat the historical mean?"
date: 2026-12-18 18:30:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Research Center"
summary: "Last week our AI ERP model failed to beat the historical mean on real data. This week we applied, one by one, the improvements we had fixed in advance (CAPE earnings yield, rolling training window, sign and monotonicity constraints, shorter horizons). Combining CAPE with the constraints lifted the out-of-sample R² from −26.4% to −9.4%, but it is still negative and the Clark–West test is not significant, so again no Black-Litterman view is used and market weights are kept. The 12-month loss probabilities are computed with variance-reduced Monte Carlo."
ko_url: /posts/2026-12-18-weekly-erp-bl-model-improvements.html
---
In [last week's weekly report](/en/posts/2026-12-11-weekly-erp-black-litterman-real-data.html) we forecast the US equity risk premium (ERP) with an AI ensemble (Ridge + gradient boosting) and used it as a Black-Litterman view on real data from 1990 to 2026. The out-of-sample \\(R^2_{OS}\\) was −26.4%, worse than the historical mean. This week we tested the four "next improvements" we listed then, **exactly as specified in advance**.

> The bottom line first: even the best combination (CAPE earnings yield + 120-month rolling window + sign and monotonicity constraints) reached an \\(R^2_{OS}\\) of only **−9.4%**, still below the historical mean, and its Clark–West p-value was 0.37, not significant. All five models have a negative 60-month rolling \\(R^2_{OS}\\), so under our rule **no view is used again this week and market weights of 60/15/25 are kept**. CAPE and the sign constraints did cut the error gap roughly in half, though, and one gated backtest beat 60/40. How to read that result is the key point of this week.

## Results at a glance

| Step | Output | This week |
|---|---|---|
| ① Data | Period / latest inputs | 1990.01–**2026.12** (December = month-to-date average through the 16th) / yield gap −1.08pp, CAPE 38.3, VIX 22.2 |
| ② Improvement tests | 12-month \\(R^2_{OS}\\) (2000.01–2025.12, 312 months) | Baseline −26.4% → CAPE −13.1% · constraints −14.2% · rolling −39.6% · **combined −9.4%** |
| ③ Significance | Clark–West one-sided p-value | 0.37–0.98 — **no variant is significant** |
| ④ Horizon | 1-, 3-, 12-month \\(R^2_{OS}\\) (baseline) | −8.4% / −21.1% / −26.4% |
| ⑤ Current forecast | Next-12-month excess return \\(Q\\) | Baseline **+6.99%** (last week +8.08%), variants +5.3% to +15.5% |
| ⑥ Decision | Use the view only if rolling \\(R^2_{OS}>0\\) | Negative for all five → **keep market weights 60/15/25** |
| ⑦ Risk | 12-month loss probability (variance-reduced MC) | 27.8% (≤ −10%: 7.0%, VaR95 11.7%, ES95 15.7%) |

---

## 1. Data update

Sources and definitions are the same as last week (Shiller S&P 500, earnings, dividends and 10-year yield; CBOE VIX; FRED source data for the 2-year and 3-month yields). This week the latest input is **December 2026 month-to-date data** (through December 16). The December values will be replaced by final figures next week. The credit spread (Moody's Baa) is again missing, because FRED could not be reached.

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

On CAPE (the price-earnings ratio on 10-year average real earnings), equities look even more expensive than on the yield gap. The 10-year average of earnings, which is less affected by the business cycle than one year of earnings, is well below current earnings. CAPE is a calculated value, not an observation, so we computed it directly from Shiller's source data (price, earnings, CPI) as "real price ÷ average real earnings of the previous 120 months" (updated 12/18).

## 2. Test design — exactly as fixed last week

| Variant | What changes | Rationale |
|---|---|---|
| **V0 baseline** | Same as 12/11 (yield gap, 10y−2y, VIX, expanding window) | Benchmark |
| **V1 CAPE gap** | Yield gap → \\(1/\text{CAPE}-y_{10}\\) | Removes the noise in one year of earnings (Campbell & Shiller 1998) |
| **V2 rolling window** | Expanding window → last 120 months only | Adapts faster to relationships that change over time |
| **V3 sign/monotone constraints** | Ridge coefficients \\(\ge0\\), monotone-increasing GBM, forecasts floored at 0 | Blocks signs that contradict theory (Campbell & Thompson 2008) |
| **V4 combined** | V1 + V2 + V3 | |

Everything else is unchanged (walk-forward, annual refit, 12-month purge, benchmark = historical mean up to that date). The sign-constrained Ridge is solved as non-negative least squares (NNLS) on standardized features.

$$\min_{\beta\ge0}\ \sum_t\big(y_t-\bar y-z_t^\top\beta\big)^2+\lambda\lVert\beta\rVert^2,\qquad \hat y_t^{\,\text{CT}}=\max(\hat y_t,0)$$

**Significance test.** To check whether an \\(R^2_{OS}\\) above zero could be luck, we added the Clark–West (2007) test, the standard test when the benchmark (historical mean) is nested in the competing model.

$$f_t=(y_t-\bar y_t)^2-\Big[(y_t-\hat y_t)^2-(\bar y_t-\hat y_t)^2\Big],\qquad t_{CW}=\frac{\bar f}{\widehat{\text{se}}_{NW}(\bar f)}$$

Because 12-month cumulative returns overlap, the standard error uses Newey–West with 11 lags.

## 3. Results — better, but still negative

**12-month target, out of sample 2000.01–2025.12 (312 months)**

| Variant | RMSE | \\(R^2_{OS}\\) | Forecast–realized corr. | Hit rate | CW \\(t\\) | One-sided p |
|---|---|---|---|---|---|---|
| Historical mean (benchmark) | 17.31% | 0.0% | – | – | – | – |
| V0 baseline | 19.46% | −26.4% | −0.29 | 65.4% | −2.07 | 0.98 |
| V1 CAPE gap | 18.41% | −13.1% | −0.19 | 71.5% | −0.44 | 0.67 |
| V2 rolling 120 months | 20.45% | −39.6% | −0.20 | 62.2% | −1.18 | 0.88 |
| V3 sign/monotone constraints | 18.50% | −14.2% | −0.24 | 76.3% | −0.34 | 0.64 |
| **V4 combined** | **18.10%** | **−9.4%** | −0.08 | 66.3% | **+0.34** | **0.37** |

**Ensemble \\(R^2_{OS}\\) by period**

| Variant | 2000–2007 | 2008–2012 | 2013–2019 | 2020–2025 |
|---|---|---|---|---|
| V0 baseline | −26.0% | −36.5% | −24.7% | −10.1% |
| V1 CAPE gap | −28.7% | −5.9% | **+14.0%** | **+8.9%** |
| V2 rolling | −40.2% | −43.3% | −111.3% | +0.1% |
| V3 constraints | −19.1% | −8.3% | +2.8% | −17.6% |
| V4 combined | −22.4% | +5.0% | −2.3% | +0.5% |

How to read this:

- **The CAPE gap gave the largest improvement.** From 2013 on, its \\(R^2_{OS}\\) turned positive (+14.0%, +8.9%). As the correlation table below shows, the yield gap lost its predictive power after 2013 (+0.05), while the CAPE gap kept +0.17.
- **The sign constraints** also cut the error a lot. The coefficient on the term slope comes out negative in the training sample; with the constraint it becomes 0, which in effect drops the variable. This fixes the problem we flagged last week, a sign that "flips between the training period and the next one".
- **The rolling window made things worse.** With an overlapping 12-month target, 120 months hold only about 10 independent observations, so the estimates are unstable. The −111% in 2013–2019 comes from carrying over the relationship of the 2000s crisis years.
- **2000–2007 is strongly negative for every variant.** The models met the dot-com crash with relationships learned in the 1990s bull market, and no simple fix rescued that period.

**Correlation of features with the next-12-month excess return, by period**

| Period | Yield gap | CAPE gap | 10y−2y | VIX | Mean 12-month excess return |
|---|---|---|---|---|---|
| 1990–1999 | +0.37 | **−0.29** | −0.36 | +0.12 | 12.6% |
| 2000–2012 | +0.34 | **+0.64** | +0.39 | +0.18 | 2.0% |
| 2013–2026 | +0.05 | **+0.17** | −0.12 | +0.29 | 12.1% |

The CAPE gap also had the opposite sign in the 1990s (stocks kept getting more expensive yet returns stayed high). That is why the forecasts for the early 2000s, trained on the first ten years, were poor, and it is the main reason the overall \\(R^2_{OS}\\) is negative.

### What about shorter horizons?

| Target | OOS months | V0 \\(R^2_{OS}\\) (p) | V4 \\(R^2_{OS}\\) (p) |
|---|---|---|---|
| 1 month | 323 | −8.4% (0.90) | −8.7% (0.89) |
| 3 months | 321 | −21.1% (0.96) | −20.6% (0.87) |
| 12 months | 312 | −26.4% (0.98) | −9.4% (0.37) |

At short horizons the size of \\(R^2_{OS}\\) shrinks but its sign does not change. Monthly returns are so noisy that both the model error and the benchmark error grow. We have confirmed that 1- and 3-month targets are not the answer.

## 4. Current forecast and the Black-Litterman decision

**December 2026 inputs, next-12-month excess return forecasts**

| Variant | Ridge | GBM | Ensemble \\(Q\\) | Rolling \\(\hat\sigma_e\\) | Rolling \\(R^2_{OS}\\) | Decision |
|---|---|---|---|---|---|---|
| V0 baseline | +7.79% | +6.18% | **+6.99%** | 14.07% | −51.8% | Excluded |
| V1 CAPE gap | +5.55% | +5.00% | +5.27% | 13.57% | −41.3% | Excluded |
| V2 rolling | +13.20% | +17.88% | +15.54% | 14.79% | −67.9% | Excluded |
| V3 constraints | +7.63% | +6.92% | +7.27% | 14.93% | −71.1% | Excluded |
| V4 combined | +10.57% | +10.79% | +10.68% | 14.84% | −69.0% | Excluded |
| (Ref.) historical mean | | | +8.58% | | | |

The rolling statistics use the 60 forecast errors realized for forecasts made from 2021.01 to 2025.12.

- **The baseline forecast fell 1.09pp, from +8.08% last week to +6.99%.** Of this, 0.82pp comes from adding one newly realized target to the training set (the one starting December 2025: realized +5.5% vs a forecast of +11.9% at the time), and 0.27pp from the change in inputs (slightly higher yield gap, VIX down from 23.7 to 22.2). The GBM in particular moved a lot, from +8.10% to +6.18%. **That a single observation shifts the forecast this much is itself a reason not to use this model as a view.**
- Across variants the forecasts range from +5.3% to +15.5%. With the same data, the choice of model changes the answer by nearly a factor of three. When we computed CAPE directly from the source data instead of using Shiller's published value (rounded to two decimals), V1's GBM forecast moved from +4.12% to +5.00%. Being shaken by such a small input difference is another sign of how unstable the tree model is.
- Baseline Ridge contributions: yield gap −1.51pp, VIX +0.56pp, term slope +0.17pp. As last week, the high VIX partly offsets the signal that equities are expensive.

**Black-Litterman (Σ, market weights, \\(\delta=2.5\\), \\(\tau=0.05\\) as assumed in the 12/04 example)**

| Asset | Equilibrium \\(\Pi\\) | Posterior \\(\mu_{\text{BL}}\\) (with V0 view) | ±15pp weights (with view) | **Weights under the rule** |
|---|---|---|---|---|
| US equities | 4.71% | 5.99% | 75% | **60%** |
| Korean equities | 4.98% | 6.04% | 15% | **15%** |
| US 10-year Treasuries | 0.59% | 0.66% | 10% | **25%** |

With the view, the US equity expected return moves 56% of the way toward \\(Q\\) and the weight goes to the cap (75%). For reference, the CAPE model's (V1) \\(Q=5.27\%\\) is only slightly above the equilibrium 4.71%, so even if it were used the US equity weight would rise by just 2.6pp, to 62.6%. **Either way, this week's conclusion is to keep market weights.**

## 5. Dynamic Black-Litterman backtest — comparing variants

We ran all five models the same way as last week (two assets, US equities and US 10-year Treasuries; ±15pp around 60/40; rolling Σ and rolling Ω every month; gate = use the view only when rolling \\(R^2_{OS}>0\\)). The period is 2006.01–2026.11 (251 months).

| Strategy | Annual excess return | Annual volatility | Sharpe | Max drawdown | Months gate on |
|---|---|---|---|---|---|
| Fixed 60/40 | 5.98% | 7.52% | **0.79** | −29.2% | – |
| V0 always / gated | 6.16% / 6.01% | 8.66% / 7.61% | 0.71 / **0.79** | −35.7% / −29.2% | 13.5% |
| V1 always / gated | 6.33% / **6.46%** | 8.82% / 7.90% | 0.72 / **0.82** | −35.5% / −29.2% | 43.0% |
| V2 always / gated | 5.96% / 5.98% | 8.86% / 7.64% | 0.67 / 0.78 | −36.9% / −29.2% | 5.6% |
| V3 always / gated | 6.61% / 6.25% | 9.25% / 7.83% | 0.72 / 0.80 | −37.8% / −29.2% | 40.6% |
| V4 always / gated | 6.52% / 5.62% | 9.18% / 8.19% | 0.71 / 0.69 | −37.8% / −35.2% | 54.6% |
| (Ref.) 100% US equities | 9.33% | 12.74% | 0.73 | −50.2% | – |

- **"Always use the view" was worse than 60/40 for all five models** (Sharpe 0.67–0.72). The equity weight sat at the cap in 61–82% of months, which deepened the 2008 drawdown.
- **With the gate, V1 (CAPE) reached a Sharpe of 0.82, ahead of 60/40 (0.79).** Its gate was on for 108 months, in 2015–2019 and 2021–2026, with an information ratio of 0.46 and tracking error of 1.0% against 60/40.
- We still do not switch the official model to V1. ① Picking the best of five is itself a form of overfitting; ② the out-of-sample \\(R^2_{OS}\\) is still negative and Clark–West is not significant; ③ a Sharpe difference of 0.03 is hard to tell apart statistically in a 20-year sample. Conversely, V4 had the best \\(R^2_{OS}\\) but the worst gated backtest (0.69). **This is a case for not choosing a model on one metric alone.**
- What holds across the board: the gate cut the damage from bad models to nearly zero (V0, V2 and V3 gated ≈ 60/40). Last week's conclusion survives every variant.

## 6. 12-month loss probability — variance-reduced Monte Carlo

We simulated the 12-month portfolio return distribution for the current rule weights (60/15/25) and for the weights "had we used the view" (75/15/10). Asset returns are multivariate lognormal; expected returns are the risk-free rate (3-month, 4.36%) plus equilibrium \\(\Pi\\) (the posterior \\(\mu_{\text{BL}}\\) when the view is used).

**Variance reduction** (center rule: every Monte Carlo uses a variance-reduction technique)

1. **Antithetic variates**: \\(Z\\) and \\(-Z\\) are used in pairs
2. **Control variate**: the weighted sum of log returns \\(L=\sum_i w_i\ln(1+R_i)\\) is exactly normal, so \\(P(L<c)\\) is known analytically. It is highly correlated with the loss indicator \\(\mathbf 1\{R_p<c\}\\), so we use it as a control.

$$\hat p_{CV}=\frac1n\sum_{k=1}^n\Big[Y_k-\hat\beta\big(X_k-\Phi\big(\tfrac{\ln(1+c)-m_L}{s_L}\big)\big)\Big],\qquad Y_k=\mathbf 1\{R_{p,k}<c\},\ X_k=\mathbf 1\{L_k<\ln(1+c)\}$$

**Results (40,000 paths)**

| Portfolio | Loss threshold | Plain MC (std. error) | Antithetic + control (std. error) | Variance reduction | Equivalent plain paths |
|---|---|---|---|---|---|
| Rule 60/15/25 | below 0% | 27.91% (0.224pp) | **27.81%** (0.046pp) | **24.3×** | about 970,000 |
| | −10% or worse | 6.93% (0.127pp) | **7.00%** (0.039pp) | 10.6× | about 420,000 |
| | −20% or worse | 0.65% (0.040pp) | **0.63%** (0.020pp) | 4.2× | about 170,000 |
| With view 75/15/10 | below 0% | 27.19% (0.222pp) | **27.11%** (0.038pp) | 34.7× | about 1,390,000 |
| | −10% or worse | 8.78% (0.141pp) | **8.82%** (0.030pp) | 21.6× | about 860,000 |
| | −20% or worse | 1.43% (0.059pp) | **1.43%** (0.018pp) | 11.5× | about 460,000 |

| Portfolio | Mean 12-month return (MC / exact) | VaR 95% | ES 95% |
|---|---|---|---|
| Rule 60/15/25 | 8.42% / 8.44% | 11.7% | 15.7% |
| With view 75/15/10 | 10.32% / 10.34% | 13.5% | 18.2% |

- Antithetics alone reduce the variance only about 1.6× (whether a loss occurs is not symmetric). **Most of the reduction comes from the control variate, whose probability is known exactly.** Further into the tail (−20%), more paths disagree between the two indicators, so the reduction factor falls.
- Using the view raises the expected return by 1.9pp, but more than doubles the probability of a loss of 20% or worse, from 0.63% to 1.43%, and worsens ES by 2.5pp. That higher expected return exists only if you trust **the view of a model that failed validation**.

## 7. Summary and next week

1. We tested all four improvements fixed in advance. **The CAPE gap and the sign constraints helped, the rolling window hurt, and shorter horizons made no difference.**
2. Even the best combination, at \\(R^2_{OS}=-9.4\%\\), did not beat the historical mean and is not statistically significant. **The allocation stays at market weights of 60/15/25.**
3. The gated Black-Litterman prevented large losses for every variant, and with the CAPE model it even beat 60/40. Because of the risk of choosing after the fact, we do not change the official model; instead **V1 will be reported alongside every week as a model under observation**.
4. Next steps:
   - **Forecast combination and shrinkage toward the historical mean** (Rapach, Strauss & Zhou 2010): average several forecasts instead of using one model, and pull toward the historical mean to reduce variance
   - Update with final December figures; recompute with the credit spread where FRED is reachable
   - A **structural-break test** to detect periods, like the 1990s, when the relationship flips

## Download the materials {#download}

[📦 Download the ERP·BL improvement-test materials (zip, about 4MB)](/downloads/erp-bl-weekly-2026-12-18.zip)

- **ERP_BL_Weekly_2026-12-18.xlsx** — Summary, real data, OOS validation, BL and dynamic backtest sheets (last week's structure, now through December month-to-date), plus three new sheets: **variant forecasts, improvement tests and Monte Carlo**. The \\(R^2_{OS}\\) of each variant, the CAPE earnings yield, the 1-, 3- and 12-month targets and the exact control-variate probability (NORM.S.DIST) are live cell formulas. (Annually refit model forecasts, Clark–West statistics and MC results are Python values.)
- **Calculation sheets added (updated 12/18)** — **CAPE** (real price ÷ average real earnings of the previous 120 months from Shiller's source data; CAPE is a calculated value, not an observation), **Ridge** (coefficients computed by cell formulas from means, standard deviations and correlations at each refit), **GBM trees** (splits and leaf values of the 150 trained trees at each of 28 refits), **Forecasts** (monthly Ridge, GBM and ensemble forecasts as cell formulas, within 10⁻¹⁴ of the Python values). The variant models V1–V4 and the 1- and 3-month targets are computed the same way in the **variant Ridge, variant GBM tree and variant forecast** sheets (for the sign-constrained Ridge, formulas pick, among the solutions on the 7 feature subsets, the one with all coefficients ≥ 0 and the smallest objective)
- **erp_bl_weekly.py** — full code for the five-variant walk-forward, Clark–West test, Black-Litterman, dynamic backtest and variance-reduced Monte Carlo
- **build_excel.py**, **data/** (source CSVs), **README.txt**, **requirements.txt**

🔒 This is an AES-256 encrypted zip file. Please contact the Research Center for the password. Windows' built-in extractor does not support AES encryption, so open it with **7-Zip** or **Bandizip** (**Keka** on Mac).

**Data sources:** [Shiller S&P 500 data (datasets/s-and-p-500)](https://github.com/datasets/s-and-p-500), [CBOE VIX (datasets/finance-vix)](https://github.com/datasets/finance-vix), [FRED DGS2](https://fred.stlouisfed.org/series/DGS2) and [DTB3](https://fred.stlouisfed.org/series/DTB3) source data (via Alpha Vantage)

**References:** Campbell & Shiller (1998), *Valuation Ratios and the Long-Run Stock Market Outlook*; Campbell & Thompson (2008), *Predicting Excess Stock Returns Out of Sample*; Clark & West (2007), *Approximately Normal Tests for Equal Predictive Accuracy in Nested Models*; Goyal & Welch (2008); Rapach, Strauss & Zhou (2010), *Out-of-Sample Equity Premium Prediction: Combination Forecasts and Links to the Real Economy*; Black & Litterman (1992); Glasserman (2003), *Monte Carlo Methods in Financial Engineering*.

> This report is provided for research and information purposes only and is not a recommendation to buy or sell any financial product. Backtest and simulation results based on historical data do not guarantee future performance.
