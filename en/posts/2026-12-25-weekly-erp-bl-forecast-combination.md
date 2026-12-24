---
layout: post
title: "[Weekly Report] Forecast combination, shrinkage to the historical mean and structural-break tests for the AI ERP forecast — does averaging beat the historical mean?"
date: 2026-12-25 06:20:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Research Center"
summary: "We ran the three next steps fixed last week: combining single-predictor forecasts from five predictors (Rapach, Strauss & Zhou 2010), shrinking the AI models halfway toward the historical mean, and a sup-Wald structural-break test that finds when a predictive relation changed. Combination cut the error sharply (R²_OS −40.4% → −6.4%) but still did not beat the historical mean, and the CAPE gap and credit spread relations changed significantly (1% level) in 1998–2002. The allocation stays at market weights 60/15/25."
ko_url: /posts/2026-12-25-weekly-erp-bl-forecast-combination.html
---
In [last week's weekly report](/en/posts/2026-12-18-weekly-erp-bl-model-improvements.html) we applied four improvements fixed in advance (CAPE earnings yield, rolling training window, sign and monotonicity constraints, shorter horizons) and the FRED credit spread to the AI ensemble (Ridge + gradient boosting) forecast of the US equity risk premium (ERP). Even the best combination had an out-of-sample \\(R^2_{OS}=-9.8\%\\) and did not beat the historical mean. This week we carried out the **three next steps** we wrote down then.

1. **Forecast combination** — average several simple regressions, each using one predictor (Rapach, Strauss & Zhou 2010)
2. **Shrinkage to the historical mean** — pull model forecasts a fixed share of the way toward the historical mean
3. **Structural-break test** — find statistically when the relation between a predictor and returns changed

> Bottom line: the combined forecast had a much smaller error than the baseline model (\\(R^2_{OS}\\) −40.4% → **−6.4%**). Pulling the combined AI model (V4) halfway toward the historical mean gave **−1.5%**, the closest to zero so far, and it was positive in all three sub-periods since 2008. Over the full period, however, it still does not beat the historical mean, and the Clark–West test is not significant (p=0.38). The break test shows that **the predictive relations of the CAPE gap (1998-09) and the credit spread (2002-07) changed significantly at the 1% level**, which statistically confirms the "credit-spread sign flip" we saw last week. The rolling 60-month \\(R^2_{OS}\\) is negative for every model, so **again this week we add no view and keep market weights 60/15/25**.

## Results at a glance

| Step | Output | This week |
|---|---|---|
| ① Data | Period / latest inputs | 1990-01 to **2026-12** (December = month-to-date mean through the 23rd) / yield gap −1.08pp, VIX 20.8, credit spread 1.58pp, 2y 4.79%, 3m 4.38% |
| ② Forecast combination | 12-month \\(R^2_{OS}\\) (2000-01 to 2025-12, 312 months) | single predictors −8.2% to −31.1% → **equal-weight combination −6.4%**, DMSPE combination −6.7%, average of the 5 AI models −12.2% |
| ③ Shrinkage (κ=0.5) | \\(R^2_{OS}\\), same period | V0 −40.4% → −13.7%, **V4 −9.8% → −1.5%**, AI average −12.2% → −3.8% |
| ④ Significance | Clark–West one-sided p | 0.38 to 0.98 — **no forecast is significant** |
| ⑤ Structural break | sup-Wald (5% critical value 11.79) | **CAPE gap 35.1 (1998-09)** and **credit spread 58.6 (2002-07)** significant / yield gap, term slope, VIX not significant |
| ⑥ Current forecast | Excess return over the next 12 months | baseline V0 **+9.49%** (last week +8.36%), combination +7.32%, shrunk V4 +8.12%, historical mean +8.58% |
| ⑦ Decision | Rolling 60-month \\(R^2_{OS}\\) | negative for all models → **no view, keep 60/15/25** |

## 1. Data update

- **Period:** January 1990 to December 2026 (444 months). December values are **month-to-date means through 23 December**. The S&P 500 index, earnings and the 10-year yield are Shiller's provisional December values (index 7,405.98, 10y 5.07%, CAPE 38.3), unchanged from last week. We will replace them with final figures in the January report.
- **VIX:** December month-to-date mean 22.2 → **20.8** (including the 15.73 close on 12/23). **Credit spread (FRED BAA10Y):** 1.58pp, almost unchanged.
- **Correction of the short-rate source:** the 3-month rate has come from Alpha Vantage TREASURY_YIELD "3month", which matches FRED **DGS3MO** (3-month constant-maturity Treasury yield; October 4.23%, November 4.29%). Last week's report wrongly called it DTB3 (3-month T-bill discount rate). From this week the December values are monthly means of daily DGS3MO and DGS2 data downloaded directly from the FRED API (3m 4.38%, 2y 4.79%).
- No new target (return realised 12 months later) became available, so the out-of-sample scores of V0–V4 are the same as last week. What changed is the **current forecast** and the **new combination, shrinkage and structural-break analyses**.

## 2. Forecast combination — forecast one predictor at a time, then average

Goyal & Welch (2008) showed that no single predictor beats the historical mean out of sample. Rapach, Strauss & Zhou (2010) answered that **averaging simple regression forecasts, each using one predictor,** improves out-of-sample performance reliably: the noise in the individual forecasts cancels out, and the combined forecast is naturally pulled toward the historical mean.

**Design (fixed before looking at the data)**

- Five predictors: yield gap (GAP), CAPE gap (CGAP), term slope (SLP), VIX, credit spread (CS)
- For each predictor a simple regression \\(y_{t\to t+12}=a_i+b_i x_{i,t}+e\\), re-estimated every January using only data realised by then (expanding window); the training sample ends at \\(t-12\\) to avoid leakage from overlapping 12-month targets
- **Equal-weight combination:** \\(\hat y^{C}\_t=\frac15\sum\_i \hat y\_{i,t}\\)
- **DMSPE combination:** weights proportional to the inverse of past squared forecast errors, \\(w_{i,t}\propto 1/\sum_{s\le t-12}(y_s-\hat y_{i,s})^2\\) (no discounting, θ=1; equal weights while fewer than 60 errors are realised)
- **AI combination:** the average of last week's five AI models (V0–V4)
- **Shrinkage to the historical mean:** \\(\hat y^{S}_t=\bar y_t+\kappa(\hat y_t-\bar y_t)\\), κ=0.5

**Results (12-month excess return, 2000-01 to 2025-12, 312 months)**

| Forecast | \\(R^2_{OS}\\) | CW one-sided p | 2000–07 | 2008–12 | 2013–19 | 2020–26 | Rolling 60m | Current |
|---|---|---|---|---|---|---|---|---|
| Yield gap alone | −18.0% | 0.75 | −23.7% | −27.0% | +10.5% | +3.1% | −14.8% | +7.09% |
| CAPE gap alone | −10.7% | 0.71 | −26.4% | −3.6% | **+28.4%** | +6.7% | −23.3% | +4.50% |
| Term slope alone | −8.8% | 0.89 | −16.4% | +3.1% | −2.2% | −9.9% | −7.6% | +8.42% |
| VIX alone | −8.2% | 0.98 | −11.6% | −8.1% | −10.9% | +2.7% | −2.4% | +8.84% |
| Credit spread alone | −31.1% | 0.45 | −16.6% | −79.8% | −1.2% | +0.5% | −1.5% | +7.77% |
| **Equal-weight combination** | **−6.4%** | 0.86 | −7.1% | −13.4% | +9.4% | +1.6% | −9.0% | **+7.32%** |
| DMSPE combination | −6.7% | 0.86 | −7.3% | −14.2% | +9.3% | +1.4% | −9.2% | +7.32% |
| AI combination (mean of V0–V4) | −12.2% | 0.65 | −12.6% | −15.6% | −26.3% | +1.3% | −53.8% | +9.42% |
| (ref.) V0 baseline | −40.4% | 0.84 | −17.3% | −75.5% | −104.8% | −18.6% | −69.5% | +9.49% |

- **The effect of combining is clear.** The equal-weight combination (−6.4%) beats even the best of the five single forecasts (VIX, −8.2%). The point of combining is that you reach the level of "the best predictor" just by averaging, without knowing in advance which predictor that will be.
- **DMSPE weighting was almost the same as equal weighting** (current weights GAP 0.19, CGAP 0.21, SLP 0.21, VIX 0.21, CS 0.18). The five predictors have similar past errors, so the weights stay close to 1/5. This also matches the literature.
- **The average of the five AI models scores −12.2%**, far better than V0 but worse than the combination of simple regressions. The five AI models use the same predictors and are wrong together (their errors are highly correlated), so averaging cancels little.
- Still, **every full-period \\(R^2_{OS}\\) is negative**, and in 2000–2012 even the combination lost to the historical mean. From 2013 the combination and the CAPE gap were positive, but the latest rolling 60-month values are negative again.

## 3. Shrinkage to the historical mean

Much of why combination works is the effect of pulling forecasts toward the historical mean. So we built shrunk forecasts that trust each AI model only halfway. κ=0.5 was fixed in advance, not chosen from the data (choosing it would overfit).

| Forecast | Original \\(R^2_{OS}\\) | Shrunk \\(R^2_{OS}\\) | CW p | 2000–07 | 2008–12 | 2013–19 | 2020–26 | Rolling 60m | Current |
|---|---|---|---|---|---|---|---|---|---|
| V0 baseline | −40.4% | −13.7% | 0.84 | −3.8% | −28.1% | −42.1% | −5.1% | −29.2% | +9.03% |
| **V4 combined (CAPE + rolling + constraints)** | −9.8% | **−1.5%** | **0.38** | −9.8% | **+6.5%** | **+6.8%** | **+5.5%** | −28.5% | +8.12% |
| Average of 5 AI models | −12.2% | −3.8% | 0.65 | −4.3% | −6.2% | −8.8% | +4.1% | −24.0% | +9.00% |

- Shrinkage **raised the \\(R^2_{OS}\\) of every model by a lot.** The model forecasts vary far too much: the errors were more about size than direction.
- **Shrunk V4, at −1.5%, is the best of every forecast we have tested so far, and it is positive in each of the three sub-periods since 2008.** Almost all of the loss comes from 2000–2007.
- But Clark–West p=0.38 is not significant, and the rolling 60-month \\(R^2_{OS}\\) is −28.5%. Testing many variants and shrinkages and then picking the best one is data mining in itself, so **we do not change the official model on this result.** Shrunk V4 joins V1 (CAPE) as an observation model reported every week.

## 4. Structural-break test — when did the relations change?

Last week the correlation between the credit spread and future returns was −0.44 in the 1990s and +0.30 to +0.36 afterwards: **the sign flipped**. We used the sup-Wald test (Andrews 1993) to check whether this is chance or a real structural change.

$$y_{t\to t+12}=a+b\,x_t+\mathbf 1\{t>\tau\}(\delta_a+\delta_b x_t)+e_t,\qquad H_0:\ \delta_a=\delta_b=0$$

We move the break date \\(\tau\\) over every month except the first and last 15% of the sample, compute the Wald statistic (Newey–West covariance with lag 12 for the overlapping 12-month targets), and compare its maximum with Andrews' critical values (2 restrictions: 10% 10.01, 5% 11.79, 1% 15.73). Sample: 1990-01 to 2025-12.

| Predictor | sup-Wald | Estimated break | Slope (before) | Slope (after) | Verdict |
|---|---|---|---|---|---|
| Yield gap | 9.85 | 1999-08 | +3.60 | +2.83 | not significant |
| **CAPE gap** | **35.06** | **1998-09** | −7.96 | **+4.46** | **significant at 1%** |
| Term slope | 9.57 | 1999-01 | −6.29 | +1.63 | not significant |
| VIX | 7.54 | 2008-12 | −0.17 | +0.59 | not significant |
| **Credit spread** | **58.57** | **2002-07** | **−24.12** | **+5.39** | **significant at 1%** |

- **The credit-spread slope changed sign around July 2002** (future return per 1pp of spread: −24.1pp → +5.4pp). The later period is the one that fits theory (wide spreads mean a high risk premium). This statistically confirms last week's reading that V0, trained on an expanding window, kept carrying the opposite 1990s relation and scored badly.
- **The CAPE gap also changed sign around September 1998.** Valuations started working in the normal direction only after the dot-com period of "expensive and still rising" ended.
- Both break dates lie **just before the out-of-sample evaluation starts (2000-01)**. Throughout the early 2000s the expanding-window models had the old relation as most of their training data, which helps explain the poor 2000–2007 scores.
- Caution: the break dates were found after the fact on the full sample. They could not have been known in real time, so rebuilding a model that "uses only post-2002 data" and rescoring its past would use future information. Next week we will test **a rule that can be used in real time** (each year, run the test on data available then, and if a break is detected, cut the training window to after that date).

## 5. Current forecast and Black-Litterman decision

**December 2026 inputs, excess return forecast for the next 12 months**

| Model | Ridge | GBM | Forecast \\(Q\\) | Rolling \\(\hat\sigma_e\\) | Rolling \\(R^2_{OS}\\) | Decision |
|---|---|---|---|---|---|---|
| V0 baseline | +9.05% | +9.93% | **+9.49%** | 14.87% | −69.5% | excluded |
| V1 CAPE gap (observed) | +7.98% | +11.50% | +9.74% | 15.05% | −73.9% | excluded |
| V2 rolling | +12.08% | +13.99% | +13.03% | 13.40% | −37.7% | excluded |
| V3 constrained | +7.35% | +6.95% | +7.15% | 14.90% | −70.3% | excluded |
| V4 combined | +7.51% | +7.81% | +7.66% | 14.81% | −68.3% | excluded |
| Equal-weight combination | | | +7.32% | | −9.0% | excluded |
| Shrunk V4 (observed) | | | +8.12% | | −28.5% | excluded |
| (ref.) Historical mean | | | +8.58% | | | |

- **The baseline forecast rose 1.1pp in one week, from +8.36% to +9.49%.** The only inputs that changed were the VIX monthly mean (22.2 → 20.8) and the term slope (0.29 → 0.28pp). Ridge actually fell 0.55pp, while **GBM jumped 2.8pp, from +7.12% to +9.93%.** A tree model's forecast moves in steps when an input crosses a learned split point. This instability, where a small input change moves the forecast a lot, is another reason why combination and shrinkage are needed.
- The combined forecast (+7.32%) is 1.3pp below the historical mean (+8.58%). The yield gap (−1.08pp: the equity earnings yield is below the 10-year yield) and the CAPE gap point to low expected returns, and the narrow credit spread and lower VIX also mean a low risk premium under the positive post-break slopes.

**Black-Litterman (Σ, market weights, \\(\delta=2.5\\), \\(\tau=0.05\\) as in the 12/04 example)**

| Asset | Equilibrium \\(\Pi\\) | Posterior \\(\mu_{\text{BL}}\\) (with V0) | Posterior \\(\mu_{\text{BL}}\\) (with combination) | ±15pp weight (with view) | **Rule weight** |
|---|---|---|---|---|---|
| US equities | 4.71% | 7.27% | 6.39% | 75% | **60%** |
| Korean equities | 4.98% | 7.10% | | 15% | **15%** |
| US 10y Treasuries | 0.59% | 0.72% | | 10% | **25%** |

Every forecast is above the equilibrium expected return (4.71%), so whichever one we used, the US equity weight would go to the 75% cap. But **no model passes the gate (rolling \\(R^2_{OS}>0\\)), so again this week we keep market weights 60/15/25.** The dynamic backtest (2006-01 to 2026-11) has no new realised data and is unchanged from last week (gated V0 Sharpe 0.79, V1 0.82, 60/40 0.79).

## 6. 12-month loss probability — variance-reduced Monte Carlo

Same method as last week: multivariate lognormal asset returns, risk-free rate = 3-month yield 4.38%, 40,000 paths. Variance reduction uses **antithetic variates** plus a **control variate**: the loss indicator of the weighted log return \\(L=\sum_i w_i\ln(1+R_i)\\), whose probability is known exactly.

| Portfolio | Loss threshold | Plain MC (s.e.) | Antithetic + control variate (s.e.) | VR factor | Equivalent plain paths |
|---|---|---|---|---|---|
| Rule 60/15/25 | below 0% | 27.84% (0.224pp) | **27.74%** (0.046pp) | **24.0×** | about 960k |
| | −10% or worse | 6.91% (0.127pp) | **6.97%** (0.039pp) | 10.4× | about 420k |
| | −20% or worse | 0.65% (0.040pp) | **0.63%** (0.019pp) | 4.4× | about 180k |
| With view 75/15/10 | below 0% | 24.47% (0.215pp) | **24.56%** (0.036pp) | 36.3× | about 1.45m |
| | −10% or worse | 7.55% (0.132pp) | **7.53%** (0.032pp) | 17.2× | about 690k |
| | −20% or worse | 1.14% (0.053pp) | **1.15%** (0.017pp) | 9.7× | about 390k |

| Portfolio | Mean 12-month return (MC / exact) | VaR 95% | ES 95% |
|---|---|---|---|
| Rule 60/15/25 | 8.44% / 8.46% | 11.6% | 15.7% |
| With view 75/15/10 | 11.59% / 11.62% | 12.5% | 17.3% |

- 40,000 paths gave the precision of roughly 0.96 to 1.45 million plain paths. As last week, the factor shrinks in the tail (−20%), where the two indicators disagree on more paths.
- Because the V0 forecast rose, the "with view" expected return is 0.6pp higher than last week, but the probability of losing 20% or more almost doubles (0.63% → 1.15%) and ES is 1.6pp worse. Taking that risk on a view that failed validation is not justified.

## 7. Summary and next week's tasks

1. **Forecast combination worked.** Averaging five single-predictor forecasts improved \\(R^2_{OS}\\) from the baseline's −40.4% to −6.4%, better even than the best single predictor. DMSPE weights were almost equal to equal weights.
2. **Shrinkage to the historical mean improved every model.** Shrunk V4 is the best so far at −1.5% and positive in every sub-period since 2008, but over the full period it does not yet beat the historical mean and is not significant.
3. **The structural-break test shows that the relations of the CAPE gap (1998-09) and the credit spread (2002-07) changed at the 1% level.** Expanding-window training carries the pre-break relation forward, which is one cause of the weak scores.
4. The baseline forecast moved 1.1pp on a small VIX change because of GBM — one more reason not to use a single model's forecast directly as a view.
5. **Allocation stays at market weights 60/15/25.** Observation models: V1 (CAPE gap) and shrunk V4.
6. Next tasks:
   - **Final December data** (Shiller final December index and earnings, full-month VIX and yields) — first January report
   - **A real-time rule for structural breaks:** each year run sup-Wald on the data available then and, if a significant break is found, cut the training window to after it; also apply a rolling window (120 months) to the combined forecasts
   - Compare a fixed shrinkage κ (0.5) with κ estimated in real time (updated every year from past errors only)

## Downloads {#download}

[📦 Download the ERP·BL forecast-combination and break-test files (zip, about 4.7MB)](/downloads/erp-bl-weekly-2026-12-25.zip)

- **ERP_BL_Weekly_2026-12-25.xlsx** — last week's structure (summary, real data, OOS validation, variant forecasts, improvement tests, BL, dynamic backtest, Monte Carlo) and calculation sheets (credit spread, CAPE, Ridge, GBM trees, forecast calculation) updated with data through 23 December, plus two new sheets.
  - **예측결합 / forecast combination (new)** — at each yearly refit, the simple-regression coefficients of the five predictors are computed with `INTERCEPT` and `SLOPE` formulas; every month the single forecasts, equal-weight combination (`AVERAGE`), DMSPE weights (`SUMXMY2` for past squared errors) and shrinkage are all cell formulas. \\(R^2_{OS}\\) and rolling \\(R^2_{OS}\\) are formulas too. Maximum difference from Python about 10⁻¹⁴.
  - **구조변화 / structural break (new)** — sup-Wald statistic, estimated break date, slopes before and after, comparison with critical values (formulas), and a chart of the Wald statistic path over candidate break dates.
- **erp_bl_weekly.py** — full code with forecast combination, DMSPE, shrinkage and the sup-Wald test added (FRED key read from the FRED_API_KEY environment variable)
- **build_excel.py**, **calc_sheets.py**, **comb_sheets.py**, **data/** (raw CSVs), **README.txt**, **requirements.txt**

🔒 The archive is AES-256 encrypted; please contact the research centre for the password. Windows' built-in extractor does not support AES, so use **7-Zip** or **Bandizip** (**Keka** on Mac).

**Data sources:** [Shiller S&P 500 data (datasets/s-and-p-500)](https://github.com/datasets/s-and-p-500), [CBOE VIX (datasets/finance-vix)](https://github.com/datasets/finance-vix), FRED [DGS2](https://fred.stlouisfed.org/series/DGS2), [DGS3MO](https://fred.stlouisfed.org/series/DGS3MO) and [BAA10Y](https://fred.stlouisfed.org/series/BAA10Y)

**References:** Rapach, Strauss & Zhou (2010), *Out-of-Sample Equity Premium Prediction: Combination Forecasts and Links to the Real Economy*; Stock & Watson (2004), *Combination Forecasts of Output Growth in a Seven-Country Data Set*; Andrews (1993), *Tests for Parameter Instability and Structural Change with Unknown Change Point*; Pesaran & Timmermann (2002), *Market Timing and Return Prediction under Model Instability*; Goyal & Welch (2008); Clark & West (2007); Campbell & Thompson (2008); Black & Litterman (1992); Glasserman (2003).

> This report is for research and information only and does not recommend buying or selling any financial product. Backtests and simulations on historical data do not guarantee future performance.
