---
layout: post
title: "[Weekly Report] Forecasting the equity risk premium with AI and using it as a Black-Litterman view — a worked example"
date: 2026-12-04 07:45:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Research Center"
summary: "We build an AI model that forecasts 12-month equity excess returns from the yield gap, curve slope, credit spread and VIX on example data, then feed its forecast and error into Black-Litterman as the view (Q) and its uncertainty (Ω) to derive portfolio weights."
ko_url: /posts/2026-12-04-weekly-ai-erp-black-litterman.html
---
In our [December 3 research note](/en/posts/2026-12-03-equity-risk-premium.html) we said we "forecast the ERP with AI and use it as the AI view in Black-Litterman". This weekly report works through that process **from start to finish on example data**.

> ⚠️ The data in this post are **simulated data** built to explain the method. They are not a real market forecast or investment opinion. The Excel workbook (with cell formulas) and the Python code are available in the [supporting files](#download) at the end of this post.

## Results at a glance

| Step | Output | Example value |
|---|---|---|
| ① AI forecast | US equity 12-month excess return \\(Q_{\text{AI}}\\) | **−1.15%** |
| ② Model validation | Out-of-sample \\(R^2_{OS}\\) / forecast error \\(\hat\sigma_e\\) | **22.5% / 11.48%** |
| ③ Uncertainty | View variance \\(\Omega=\tau\hat\sigma_e^2\\) | **0.00066** |
| ④ Black-Litterman | US equity expected excess return (equilibrium → posterior) | **4.71% → 0.81%** |
| ⑤ Allocation | US equity weight (market → BL with ±15%p limit) | **60% → 45%** |

With high rates pushing the yield gap negative (−1.08%p), the AI model expects low excess returns from US equities. Black-Litterman blends this view in only to the extent the model is accurate, tilting the portfolio away from equities and toward bonds.

---

## Step 1. What we forecast — defining the target

The target is the **cumulative equity excess return over the next 12 months** (equity return minus the risk-free rate) as of the end of month \\(t\\).

$$y_t=R^{e}_{t\rightarrow t+12}=\sum_{k=1}^{12} r^{e}_{t+k}$$

Its expected value is the **ex-ante ERP**. The Gordon model and the yield gap estimate the ERP with a single formula; an AI model estimates it by learning several indicators and their nonlinear relationships together.

## Step 2. Designing the features (inputs)

| Feature | Meaning | Current input (example) | Expected effect |
|---|---|---|---|
| Yield gap \\(E/P-y^{(10)}\\) | Equity earnings yield − 10-year yield | 4.00% − 5.08% = **−1.08%p** | Higher favors equities |
| Curve slope \\(S^{10-2}\\) | 10-year − 2-year | **+0.22%p** | Steeper means expansion |
| Credit spread \\(\mathrm{CS}\\) | Corporate − government yield | **0.90%p** | Wider means more risk compensation |
| Volatility index \\(\mathrm{VIX}\\) | Level of market fear | **17.0** | Rebounds after extreme highs |

The example data follow an AR(1) process for each feature over 60 years (720 months), and actual returns are generated from the following "true model" plus noise. The rebound effect in fear regimes (VIX above 26) is a **nonlinear** term that a linear model struggles to capture.

$$\mu_t=2.5+3.5\,\mathrm{GAP}_t+3.0\,S^{10-2}_t+6.0\,(\mathrm{CS}_t-1)+1.2\,\max(\mathrm{VIX}_t-26,\,0)$$

$$r^{e}_{t+1}=\frac{\mu_t}{12}+\varepsilon_{t+1},\qquad \varepsilon_{t+1}\sim\mathcal N(0,\;2.6\%^2)$$

In real research \\(\mu_t\\) is unknown; learning it from data is the AI model's job.

## Step 3. Training — a linear + tree ensemble

We train two models and average them.

- **Ridge regression**: an easy-to-interpret linear baseline
$$\hat\beta=\arg\min_\beta\sum_t\big(y_t-x_t^{\top}\beta\big)^2+\lambda\lVert\beta\rVert^2$$
- **Gradient boosting (GBM)**: adds shallow trees (depth 2) one after another to capture nonlinearity and interactions
$$F_m(x)=F_{m-1}(x)+\nu\,h_m(x),\qquad h_m=\arg\min_h\sum_t\big(y_t-F_{m-1}(x_t)-h(x_t)\big)^2$$
- **Ensemble**: \\(\hat y_t=\tfrac12\hat y^{\text{Ridge}}_t+\tfrac12\hat y^{\text{GBM}}_t\\)

## Step 4. Validation — walk-forward without peeking at the future

Because 12-month returns overlap month to month, shuffling the data for validation leaks future information (look-ahead bias). We therefore followed these rules.

1. **Expanding-window walk-forward**: train on the first 20 years, then forecast one month at a time. The models are retrained every year.
2. **12-month purge**: the forecast for month \\(t\\) uses only targets **already realized** by month \\(t\\) (those starting before month \\(t-12\\)).
3. **Compare against a benchmark**: we check, with the Campbell–Thompson out-of-sample \\(R^2\\), whether the model beats a naive forecast that simply uses the historical mean.

$$R^2_{OS}=1-\frac{\sum_t\big(y_t-\hat y_t\big)^2}{\sum_t\big(y_t-\bar y_t^{\text{hist}}\big)^2}$$

**Out-of-sample performance (468 months)**

| Model | RMSE | \\(R^2_{OS}\\) | Forecast–actual correlation |
|---|---|---|---|
| Historical mean (benchmark) | 13.04% | 0.0% | – |
| Ridge | 11.39% | 23.7% | 0.49 |
| GBM | 11.80% | 18.2% | 0.40 |
| **Ensemble** | **11.48%** | **22.5%** | **0.47** |

The ensemble's directional hit rate (up or down) was 72.6%, and the **standard deviation of its forecast error is \\(\hat\sigma_e=11.48\%\\)**. This number becomes the Black-Litterman uncertainty \\(\Omega\\) in Step 6.

> Robustness check: generating the data six times with the same settings but different random seeds scatters the ensemble's \\(R^2_{OS}\\) widely, from **−7.5% to +22.5%** (seeds 1, 2, 3, 4, 5, 2026: 22.5%, 9.4%, −7.3%, −3.2%, −7.5%, 13.5%; this post uses seed 1). Return forecasting has far more noise than signal, so even a good model's performance varies with the sample. That is why we need Black-Litterman, which does not take the AI forecast at face value but **discounts it by its forecast error**. (In real markets, the \\(R^2_{OS}\\) of 12-month ERP forecasts is usually much lower, in the single digits.)

## Step 5. Today's forecast and its drivers

Feeding the current inputs into the final model (retrained on the full sample) gives the following.

| Model | 12-month excess return forecast |
|---|---|
| Ridge | −0.62% |
| GBM | −1.68% |
| **Ensemble \\(Q_{\text{AI}}\\)** | **−1.15%** |

Because the data are simulated we know the true value: the true model gives −1.22%, close to the forecast.

**Why so low — Ridge contribution breakdown** (coefficient × (current value − mean))

| Feature | Current − mean | Contribution |
|---|---|---|
| Yield gap | −1.08 − (−0.04) | **−2.26%p** |
| Curve slope | 0.22 − 1.18 | **−2.33%p** |
| Credit spread | 0.90 − 1.00 | −0.58%p |
| VIX | 17.0 − 20.35 | −1.89%p |
| Baseline (forecast at average conditions) | | +6.45% |
| **Total (Ridge forecast)** | | **−0.62%** |

Under average conditions we would expect 6.45%, but expected returns are cut sharply because **bond yields exceed the earnings yield (negative yield gap), the curve is flat, and risk compensation (spreads, VIX) is small**. For the GBM model the same breakdown is done with Shapley values (SHAP) (see [Methodology 01](/en/methodology.html#stock)).

---

## Step 6. Feeding the AI view into Black-Litterman

### 6-1. Starting point: market equilibrium returns

We use three assets (US equities, Korean equities, US 10-year Treasuries). The inputs below are also examples.

| Asset | Annual volatility | Market weight \\(w_{\text{mkt}}\\) |
|---|---|---|
| US equities | 16% | 60% |
| Korean equities | 22% | 15% |
| US 10-year Treasuries | 8% | 25% |

Correlations: US–Korean equities 0.6, US equities–Treasuries 0.1, Korean equities–Treasuries 0.0. Risk aversion \\(\delta=2.5\\), uncertainty scale \\(\tau=0.05\\).

Assuming the weights held by all market participants are optimal and solving backward gives the equilibrium excess returns.

$$\Pi=\delta\,\Sigma\,w_{\text{mkt}}=\begin{bmatrix}4.71\%\\4.98\%\\0.59\%\end{bmatrix}$$

### 6-2. Writing the AI views as matrices: P, Q, Ω

| View | Content | \\(P\\) row | \\(Q\\) | Forecast error \\(\hat\sigma_e\\) |
|---|---|---|---|---|
| ① Absolute view (AI ERP model) | US equity excess return = −1.15% | [1, 0, 0] | −1.15% | 11.48% (validated in Step 4) |
| ② Relative view (AI country model, assumed) | Korean equities beat US equities by 2.0%p | [−1, 1, 0] | +2.00% | 10.00% (assumed) |

**The key is \\(\Omega\\).** The uncertainty of each view is set not by "gut feeling" but by **the forecast error measured in walk-forward validation**. We multiply by \\(\tau\\) to keep the same scale as the prior uncertainty \\(\tau\Sigma\\).

$$\Omega_{\text{AI}}=\tau\cdot\operatorname{diag}\big(\hat\sigma_{e,1}^2,\;\hat\sigma_{e,2}^2\big)=\operatorname{diag}(0.00066,\;0.00050)$$

The more accurate the model, the smaller \\(\hat\sigma_e\\), and the more weight its view receives.

### 6-3. Posterior expected returns

$$\mu_{\text{BL}}=\Big[(\tau\Sigma)^{-1}+P^{\top}\Omega_{\text{AI}}^{-1}P\Big]^{-1}\Big[(\tau\Sigma)^{-1}\Pi+P^{\top}\Omega_{\text{AI}}^{-1}Q_{\text{AI}}\Big]$$

| Asset | Equilibrium \\(\Pi\\) | AI view | Posterior \\(\mu_{\text{BL}}\\) |
|---|---|---|---|
| US equities | 4.71% | −1.15% | **0.81%** |
| Korean equities | 4.98% | (+2.0%p vs US) | **2.55%** |
| US 10-year Treasuries | 0.59% | – | **0.37%** |

The expected return on US equities moved **about 67%** of the way from the 4.71% equilibrium toward the −1.15% AI view, ending at 0.81%. Korean equities also fell because of their 0.6 correlation with US equities, but the relative view keeps them 1.74%p above the US.

### 6-4. Asset allocation

$$w^\ast=\arg\max_w\;w^{\top}\mu_{\text{BL}}-\frac{\delta}{2}\,w^{\top}\Sigma w\quad\text{s.t.}\quad \mathbf 1^{\top}w=1,\;\;w\ge0,\;\;|w-w_{\text{mkt}}|\le 15\%\text{p}$$

| Asset | Market weight | BL (long-only, no limit) | **BL (market weight ±15%p)** |
|---|---|---|---|
| US equities | 60% | 0% | **45%** |
| Korean equities | 15% | 27.6% | **15%** |
| US 10-year Treasuries | 25% | 72.4% | **40%** |
| Expected excess return / volatility | 0.96% / 12.20% | 0.97% / 8.39% | 0.89% / 10.30% |

Without limits, mean-variance optimization produces the extreme solution of cutting US equities to 0%. In practice we set **tilt limits relative to market weights (e.g. ±15%p) or a tracking-error limit** to cap losses if the AI view turns out wrong.

### 6-5. Sensitivity to model accuracy

The same view is reflected to a different degree depending on how accurate the model is (\\(\hat\sigma_e\\)).

| Forecast error \\(\hat\sigma_e\\) | Posterior US equity \\(\mu_{\text{BL}}\\) | Unconstrained weights (US / Korea / Treasuries) |
|---|---|---|
| 5% (very accurate) | −0.63% | −29.9% / 22.7% / 25% |
| **11.48% (this model)** | **0.81%** | −9.5% / 25.2% / 25% |
| 25% (inaccurate) | 2.90% | 20.3% / 28.8% / 25% |

The less accurate the model, the more the posterior returns to the equilibrium value (4.71%). As a rule, a model with \\(R^2_{OS}\le0\\) in validation should not be used as a view at all.

---

## Practical checklist

1. **Align the timing of targets and features** — enter indicators with publication lags (earnings, macro data) as of their actual release dates.
2. **Validate overlapping returns with purging and embargoes** — use a forecast as a view only when its out-of-sample \\(R^2\\) beats the historical mean.
3. **Set \\(\Omega\\) from validation error** — using a rolling 36–60-month forecast error automatically shrinks the view's weight when the model's performance deteriorates.
4. **Beware of inputs outside the training range** — tree models (GBM) extrapolate poorly to levels never seen before (e.g. a very low yield gap). Ensembling with a linear model compensates.
5. **Set tilt limits** — Black-Litterman is still mean-variance optimization, so weight limits or tracking-error constraints are needed.

## Supporting files {#download}

[📦 Download the ERP_BL_example files (zip, about 100KB)](/downloads/erp-bl-example-2026-12-04.zip)

- **ERP_BlackLitterman_Example.xlsx** — six sheets: Summary, Data, OOS validation, Ridge, BL and Sensitivity. Every calculation is a cell formula (including MMULT and MINVERSE array formulas), so changing an input recalculates everything.
- **erp_bl_example.py** — the full Python code, from data generation to walk-forward validation, Black-Litterman and constrained optimization
- **build_excel.py** — runs the analysis and rebuilds the workbook above
- **README.txt**, **requirements.txt**

🔒 The zip is AES-256 encrypted. Please contact the Research Center for the password. Windows' built-in extractor does not support AES encryption, so open it with **7-Zip** or **Bandizip** (**Keka** on Mac). The workbook is in Korean.

## Coming next week

We plan to apply the same procedure to real US data (Shiller CAPE earnings yield, US Treasuries, corporate bond spreads, VIX) and present a dynamic Black-Litterman backtest using a rolling \\(\Omega\\).

**References:** Black & Litterman (1992), *Global Portfolio Optimization*; He & Litterman (1999), *The Intuition Behind Black-Litterman Model Portfolios*; Campbell & Thompson (2008), *Predicting Excess Stock Returns Out of Sample*; Gu, Kelly & Xiu (2020), *Empirical Asset Pricing via Machine Learning*.

> This report is provided for research and information purposes only and does not recommend buying or selling any financial product. All figures in the example are computed from simulated data.
