---
layout: post
title: "[Weekly Report] AI ERP forecasts and Black-Litterman on real US data — what to do when the model can't beat the historical mean"
date: 2026-12-11 07:30:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Research Center"
summary: "We applied last week's 'AI ERP forecast → Black-Litterman' procedure, built on example data, unchanged to real US data from 1990 to 2026. The out-of-sample R² was −26%, worse than the historical mean, so under our rule no view is used today. We also test a rolling-Ω dynamic backtest and a gate that uses the view only when R² is positive."
ko_url: /posts/2026-12-11-weekly-erp-black-litterman-real-data.html
---
In [last week's weekly report](/en/posts/2026-12-04-weekly-ai-erp-black-litterman.html) we walked through, on simulated data, the procedure of "forecasting the equity risk premium (ERP) with AI and using it as a Black-Litterman view". This week we applied **the same procedure, unchanged, to real US data**. The model structure, validation rules and Black-Litterman settings are the same.

> The bottom line first: on real data, the AI ensemble's out-of-sample \\(R^2_{OS}\\) was **−26.4%**, worse than the simple forecast of "just using the historical mean". Under the rule we set last week (if \\(R^2_{OS}\le0\\), no view is used), **the current allocation stays at market weights**. Below we show with numbers why this is not a failure but precisely the reason to use Black-Litterman.

## Results at a glance

| Step | Output | Result on real data |
|---|---|---|
| ① Data | Period / features | Monthly, 1990.01–2026.11 / yield gap, 10y−2y, VIX (credit spread excluded) |
| ② Validation | Ensemble \\(R^2_{OS}\\) (2000.01–2025.11, 311 months) | **−26.4%** (Ridge −32.7%, GBM −37.0%) |
| ③ Current forecast | US equity 12-month excess return \\(Q_{\text{AI}}\\) (2026.11 inputs) | **+8.08%** |
| ④ Uncertainty | Last 60 months \\(\hat\sigma_e\\) / rolling \\(R^2_{OS}\\) | **14.31% / −51.4%** |
| ⑤ Decision | Use the view only when \\(R^2_{OS}>0\\) | **No view → keep market weights 60/15/25** |
| ⑥ Dynamic backtest | Sharpe 2006.01–2026.10 (always / gated / 60-40) | **0.71 / 0.79 / 0.80** |

---

## 1. Data

| Variable | Definition | Source |
|---|---|---|
| Target \\(y_t\\) | S&P 500 cumulative excess return over the next 12 months (dividends included, 3-month bill subtracted) | Shiller data |
| Yield gap | Earnings yield \\(E/P\\) − 10-year yield. Earnings are used **3 months late** to allow for reporting lags | Shiller data |
| Curve slope | 10-year − 2-year | Shiller (10y), FRED DGS2 source data |
| VIX | Monthly average of daily closes | CBOE |
| Risk-free rate | 3-month bill, monthly average | FRED DTB3 source data |

- The sample runs from **January 1990, when VIX begins, to November 2026: 443 months**.
- **We could not include the credit spread (Moody's Baa − 10-year) this time.** The environment used for this report could not connect to the FRED server. Rather than invent numbers, we ran the calculation without this variable. Setting `USE_CS = True` in the accompanying code downloads it from FRED and adds it directly.

**Current inputs (November 2026)**

| Feature | Value | Range in the 1990–2025 training window |
|---|---|---|
| Earnings yield \\(E/P\\) | 3.85% | |
| 10-year / 2-year | 4.97% / 4.68% | |
| Yield gap | **−1.12 pt** | −3.62 to +5.16 |
| 10y−2y | **+0.29 pt** | −0.93 to +2.83 |
| VIX monthly average | **23.7** | 10.1 to 62.7 |

A negative yield gap means Treasury yields are above the equity earnings yield. In the high-rate 1990s it fell into the −3 pt range, so the current value lies within the training window.

## 2. Model and validation — the same rules as last week

- **Model**: simple-average ensemble of Ridge (standardized, \\(\lambda=5\\)) and gradient boosting (depth 2)
- **Walk-forward**: train on the first 10 years (1990–1999), forecast every month from January 2000, retrain the models once a year
- **12-month purge**: a forecast in month \\(t\\) uses only targets realized by month \\(t\\) (those starting in month \\(t-12\\) or earlier)
- **Benchmark**: the historical mean \\(\bar y^{\text{hist}}_t\\) of targets realized up to the same point

$$R^2_{OS}=1-\frac{\sum_t\big(y_t-\hat y_t\big)^2}{\sum_t\big(y_t-\bar y_t^{\text{hist}}\big)^2}$$

**Out-of-sample performance (2000.01–2025.11, 311 months)**

| Model | RMSE | \\(R^2_{OS}\\) | Forecast–realized correlation | Hit rate |
|---|---|---|---|---|
| Historical mean (benchmark) | 17.33% | 0.0% | – | 77.2% |
| Ridge | 19.96% | −32.7% | −0.35 | 74.9% |
| GBM | 20.29% | −37.0% | −0.17 | 54.3% |
| **Ensemble** | **19.48%** | **−26.4%** | **−0.29** | **65.3%** |

**Ensemble \\(R^2_{OS}\\) by period**

| 2000–2007 | 2008–2012 | 2013–2019 | 2020–2025 |
|---|---|---|---|
| −26.0% | −36.5% | −24.7% | −9.9% |

The model failed to beat the historical mean in every period — the exact opposite of last week's \\(+22.5\%\\) on simulated data. The simulated data contained a "true signal" that we put there; the real market had no signal that stable.

### Why it failed — the relationships change over time

Splitting the correlation between each feature and the next 12-month excess return by period shows why.

| Period | Yield gap | 10y−2y | VIX | Average 12-month excess return |
|---|---|---|---|---|
| 1990–1999 | +0.37 | −0.36 | +0.12 | 12.6% |
| 2000–2012 | +0.34 | +0.39 | +0.18 | 2.0% |
| 2013–2026 | +0.04 | −0.12 | +0.29 | 12.1% |

- The **yield gap** lost almost all of its predictive power after 2013 (correlation +0.04).
- For the **curve slope**, the sign of the correlation was opposite in the 1990s and the 2000s. When the direction learned in the training window reverses in the next window, out-of-sample errors actually grow.
- For example, in January 2012 the yield gap was +4.7 pt and equities looked very cheap, yet the ensemble forecast −8.4% for the next 12 months; the outcome was +15.4%. In January 2022 it forecast +13.0%; the outcome was −13.8%.

This points in the same direction as Goyal & Welch (2008), who found that "most ERP predictors fail to beat the historical mean out of sample". The missing credit spread may also have hurt performance, so the result should be rechecked with FRED data.

## 3. Current forecast and the Black-Litterman decision

Feeding November 2026 inputs into the final model (retrained on all targets realized through November 2025) gives:

| Model | 12-month excess return forecast |
|---|---|
| Ridge | +8.06% |
| GBM | +8.10% |
| **Ensemble \\(Q_{\text{AI}}\\)** | **+8.08%** |

**Ridge contribution breakdown** (coefficient × (current value − mean))

| Feature | Coefficient (% per unit) | Current − mean | Contribution |
|---|---|---|---|
| Yield gap | +1.15 | −1.12 − 0.23 | **−1.56 pt** |
| 10y−2y | −0.24 | 0.29 − 1.01 | +0.17 pt |
| VIX | +0.20 | 23.7 − 19.5 | **+0.87 pt** |
| Baseline (average state) | | | +8.58% |
| **Total** | | | **+8.06%** |

The low yield gap cuts the expected return, but the recent rise in VIX (historically, higher VIX was followed by higher returns) partly offsets it, so the result is **almost the same as the historical mean (about 8%)**. In other words, the model's current view is effectively "average", and there is no evidence to trust even that.

### Applying the rule

| Item | Value |
|---|---|
| Realized error over the last 60 months \\(\hat\sigma_e\\) (forecasts made 2020.12–2025.11) | 14.31% |
| Rolling \\(R^2_{OS}\\) over the same period | **−51.4%** |
| \\(\Omega=\tau\hat\sigma_e^2\\) | 0.00102 |
| **Decision** | **\\(R^2_{OS}\le0\\) → no view, keep market weights** |

For reference, had we ignored the rule and used the view, the result would be as below. Σ, market weights, \\(\delta=2.5\\) and \\(\tau=0.05\\) are last week's example assumptions; last week's assumed view (the Korean equity relative view) was dropped because it has no real basis.

| Asset | Equilibrium \\(\Pi\\) | Posterior \\(\mu_{\text{BL}}\\) (with view) | BL ±15 pt weights (with view) | **Weights under the rule** |
|---|---|---|---|---|
| US equities | 4.71% | 6.58% | 75% | **60%** |
| Korean equities | 4.98% | 6.53% | 15% | **15%** |
| US 10-year Treasury | 0.59% | 0.69% | 10% | **25%** |

With the view, the US equity expected return moves 56% of the way toward \\(Q\\), pushing the equity weight to its limit (75%). The rule exists to stop exactly this: **a model that failed to beat the historical mean in validation moving the portfolio all the way to its limit**.

## 4. Rolling-Ω dynamic Black-Litterman backtest

We did not use real return data for Korean equities, so the backtest uses **two assets: US equities and the US 10-year Treasury**. Each month the weights are set in the following order, and the next month's return is recorded.

1. Estimate the covariance \\(\Sigma_t\\) from the previous 60 months of returns; with 60/40 market weights, \\(\Pi_t=\delta\Sigma_t w_{\text{mkt}}\\)
2. Take that month's ensemble forecast as \\(Q_t\\), and set \\(\Omega_t=\tau\hat\sigma_{e,t}^2\\) from **the last 60 forecast errors realized by that point**
3. From the posterior \\(\mu_t\\), compute the optimal two-asset equity weight and limit it to 45–75% (±15 pt)
4. **Gated version**: if the rolling \\(R^2_{OS}\\) computed from the same 60 errors is 0 or below, use no view and hold 60/40

The single-view posterior and the fully invested two-asset optimal weight have closed-form solutions, so every month is also recalculated with cell formulas in Excel.

$$\mu_t=\Pi_t+\frac{\tau\Sigma_{t,\cdot1}}{\tau\Sigma_{t,11}+\Omega_t}\big(Q_t-\Pi_{t,1}\big),\qquad w^{\text{eq}}_t=\frac{(\mu_{t,1}-\mu_{t,2})/\delta+\Sigma_{t,22}-\Sigma_{t,12}}{\Sigma_{t,11}+\Sigma_{t,22}-2\Sigma_{t,12}}$$

The US 10-year Treasury's monthly return is approximated as "yield/12 − modified duration (7.5) × yield change".

**Performance (2006.01–2026.10, 250 months, excess over the 3-month bill)**

| Strategy | Annual excess return | Annual volatility | Sharpe | Max drawdown | Average equity weight |
|---|---|---|---|---|---|
| BL (view always used) | 6.19% | 8.68% | 0.71 | −35.7% | 67.9% |
| **BL + gate** | **6.05%** | **7.62%** | **0.79** | **−29.2%** | **60.8%** |
| Fixed 60/40 | 6.02% | 7.53% | 0.80 | −29.2% | 60.0% |
| (Reference) 100% US equities | 9.37% | 12.77% | 0.73 | −50.2% | 100% |

**By period (Sharpe / annual excess return)**

| Period | BL (always) | BL + gate | 60/40 | Months gate on |
|---|---|---|---|---|
| 2006–2007 | 0.25 / 1.7% | 0.36 / 1.9% | 0.36 / 1.9% | 0% |
| 2008–2012 | 0.22 / 2.3% | 0.51 / 5.0% | 0.51 / 5.0% | 0% |
| 2013–2019 | 1.62 / 9.8% | 1.70 / 8.5% | 1.70 / 8.5% | 0% |
| 2020–2026 | 0.66 / 6.6% | 0.64 / 5.6% | 0.65 / 5.5% | 41% |

- **BL with the view always used** had its equity weight at the limit (75%) in 66% of months, because the model mostly forecast above-average returns. As a result its drawdown was larger in the 2008 financial crisis (−35.7%), and its information ratio versus 60/40 was only 0.08 (tracking error 2.1%).
- **The gated version** used the view only in the 13.6% of months when the rolling \\(R^2_{OS}\\) was positive (34 months, all in 2021–2023), and was otherwise identical to 60/40. Its performance is therefore almost the same as 60/40. It shows that the best a model without predictive power can do is "do no harm".
- The rolling \\(\Omega\\) itself also worked: when errors were large, \\(\hat\sigma_{e}\\) rose as high as 27.6% (June 2013) and the view's weight shrank. But it cannot stop a model whose errors are small yet **wrong in direction**. \\(\Omega\\) checks the "size of the error", while the gate checks the "edge over the benchmark" — both are needed.

## 5. Summary and next steps

1. **On real data, last week's model did not beat the historical mean.** The current view (+8.08%) is not used, and market weights are kept.
2. **Black-Litterman does its job in this situation.** Without a view it falls back to market equilibrium, and the rolling \\(\Omega\\) and \\(R^2_{OS}\\) gate limit the damage from bad views.
3. Next improvements:
   - **Add the credit spread (Baa − 10-year)** — recalculate in an environment with FRED access
   - Shorten the target from 12 months to 1–3 months, and compare a CAPE-based earnings yield (10-year average earnings) with the yield gap
   - To address relationships that shift over time, test **rolling-window training** (instead of an expanding window) and sign constraints on regression coefficients

## Download the materials {#download}

[📦 Download the ERP_BL real-data materials (zip, about 340KB)](/downloads/erp-bl-real-data-2026-12-11.zip)

- **ERP_BL_RealData.xlsx** — five sheets: Summary, Real data, OOS validation, BL and Dynamic backtest. Features, targets, historical-mean forecasts, validation metrics, rolling σe, Black-Litterman and the 250-month backtest are all cell formulas, so changing the source data recalculates them. (Only the annually retrained Ridge and GBM forecasts and the constrained-optimization weights are Python values.)
- **erp_bl_real.py** — full code from data preparation through walk-forward validation, Black-Litterman and the dynamic backtest
- **build_excel.py**, **data/** (the source CSVs used), **README.txt**, **requirements.txt**

🔒 This is an AES-256 encrypted zip file. Please contact the Research Center for the password. Windows' built-in extractor does not support AES encryption, so open it with **7-Zip** or **Bandizip** (**Keka** on Mac).

**Data sources:** [Shiller S&P 500 data (datasets/s-and-p-500)](https://github.com/datasets/s-and-p-500), [CBOE VIX (datasets/finance-vix)](https://github.com/datasets/finance-vix), [FRED DGS2](https://fred.stlouisfed.org/series/DGS2) and [DTB3](https://fred.stlouisfed.org/series/DTB3) source data (via Alpha Vantage)

**References:** Goyal & Welch (2008), *A Comprehensive Look at the Empirical Performance of Equity Premium Prediction*; Campbell & Thompson (2008), *Predicting Excess Stock Returns Out of Sample*; Black & Litterman (1992); He & Litterman (1999).

> This report is provided for research and information purposes only and does not recommend buying or selling any financial product. Backtest results calculated on historical data do not guarantee future performance.
