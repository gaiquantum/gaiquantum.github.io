---
layout: post
title: "[Weekly Issue] The US 10-year back above 5% and core PCE at 3.4%, yet the Dow at 50,000 — how long can stocks rise with rates?"
date: 2026-12-25 06:25:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Research Center"
summary: "This week's biggest issue was interest rates. The US 10-year yield went back above 5% and core PCE hit a three-year high of 3.4%, yet the Dow closed above 50,000 for the first time. Using FRED daily data (2017–2026, 2,488 trading days) we measure the stock–rate correlation by regime and regress equity returns on real-yield and breakeven-inflation changes. The last 63 days are a 'rates up, stocks up' regime (correlation +0.37), but most of 2026 was the opposite, and a return to the 2022 regime would double a 60/40 portfolio's 12-month probability of losing 10% or more, from 2.3% to 4.5% (variance-reduced Monte Carlo)."
ko_url: /posts/2026-12-25-weekly-issue-rates-5pct-stocks.html
---
Alongside this week's [AI ERP·Black-Litterman report](/en/posts/2026-12-25-weekly-erp-bl-forecast-combination.html), the weekly issue is **interest rates**. The US 10-year yield closed at 5.02% on 21 December, above 5% for the first time since 8 December ([12/22 hot news](/en/posts/2026-12-22-hot-news.html)). On 23 December core PCE inflation came in at **3.4% year on year, a three-year high**, and the 5-year TIPS auction cleared at a real yield of **2.712%, the highest since 2008** ([12/24 macro](/en/posts/2026-12-24-macro.html)). Yet the same day **the Dow closed at 50,106.46, above 50,000 for the first time** ([12/24 hot news](/en/posts/2026-12-24-hot-news.html)).

It was a week that went against the rule of thumb "when rates rise, stocks fall". This report answers three questions with real data.

1. What is the relation between stocks and rates right now — same direction or opposite?
2. Does the equity response depend on the **cause** of the rate rise (real yields vs expected inflation)?
3. If the relation flips as in 2022, how much riskier does a 60/40 stock–bond portfolio become?

> Bottom line: over the last 63 trading days the correlation between daily S&P 500 returns and changes in the 10-year yield was **+0.37**. Stocks rose on days when yields rose: a **growth-driven regime**. Even rising real yields went with rising stocks (+4.6% for the S&P per +50bp of real yield, t=2.6). But this regime is recent. The 2026 correlation is −0.08, the 63-day rolling correlation was positive on only 22% of 2026's days, and it fell as low as −0.71 in early June. In 2023–2025 rising real yields significantly weighed on stocks (−1.1% per +50bp, t=−3.4). If **inflation becomes the force pushing yields up**, as core PCE at 3.4% suggests it could, we may return to the 2022 pattern where stocks and bonds fall together; then a 60/40 portfolio's 12-month probability of losing 10% or more goes from **2.3% to 4.5%**, and ES 95% from 10.5% to 13.1%. The expected return is the same; only the risk grows.

## This week and the last seven weeks at a glance

| Week ending | S&P 500 | Weekly return | 10y | Δ10y | Δreal yield | ΔBEI |
|---|---|---|---|---|---|---|
| 11/13 | 7,561.67 | +2.51% | 5.15% | +29bp | +28bp | +1bp |
| 11/20 | 6,910.39 | **−8.61%** | 4.92% | −23bp | −14bp | −9bp |
| 11/27 | 7,297.49 | +5.60% | 4.94% | +2bp | +2bp | 0bp |
| 12/04 | 7,297.07 | −0.01% | 5.01% | +7bp | +11bp | −4bp |
| 12/11 | 7,066.17 | −3.16% | 4.88% | −13bp | −11bp | −2bp |
| 12/18 | 7,301.33 | +3.33% | 4.98% | +10bp | +5bp | +5bp |
| 12/22 (latest) | 7,318.07 | +0.23% | **5.02%** | +4bp | +2bp | +2bp |

FRED daily data (Friday closes; the last week runs to 12/22, the latest date on FRED). On 12/23 the S&P 500 closed at 7,378.44 and the 10-year at 5.03% (board hot news). BEI = 10-year breakeven inflation (nominal minus TIPS real yield).

- In six of the last seven weeks, **stocks fell sharply in weeks when yields fell** (third week of November: −23bp, −8.6%) and rose when yields rose (week of 12/18: +10bp, +3.3%). Stocks and bonds moved in opposite directions, so bonds offset equity risk in this period.
- Most of the rise in yields came from **real yields** (week of 11/13: 28bp of 29bp). When real yields rise together with growth expectations, they weigh less on stocks.

## 1. What we computed

| Item | Method | Data |
|---|---|---|
| Equity return | S&P 500 daily log return (%) | FRED SP500 |
| Rate changes | Daily changes (bp) in the 10-year nominal (DGS10), 10-year TIPS real (DFII10) and 10-year breakeven inflation BEI (T10YIE) | FRED, 2017-01-04 to 2026-12-22, 2,488 trading days |
| Correlation | Rolling 63-day (about 3 months) CORREL, EWMA (λ=0.94) | |
| Regression by regime | Return = a + b·Δnominal, and = a + b₁·Δreal + b₂·ΔBEI (OLS) | Periods: 2017–19, 2020–21, 2022, 2023–25, 2026, last 63 days |
| Scenario risk | Simulate the 12-month return distribution of a 60/40 (S&P 500 / 10-year held) portfolio with each regime's stock–bond correlation | Variance-reduced Monte Carlo with antithetic and control variates, 40,000 paths |

The stock–bond correlation is the correlation between equity returns and **bond returns**. Bond prices move opposite to yields, so a stock–yield correlation of +0.37 means a stock–bond correlation of about −0.37.

## 2. Stock–rate correlation — the regime changes often

| Period | Days | Corr (stocks, Δnominal) | Corr (stocks, Δreal) | Corr (stocks, ΔBEI) | Stock–bond corr | Equity vol (ann.) | Rate vol (ann.) |
|---|---|---|---|---|---|---|---|
| 2017–2019 | 748 | +0.39 | +0.24 | +0.38 | −0.39 | 12.9% | 61bp |
| 2020–2021 | 501 | +0.37 | +0.08 | +0.37 | −0.37 | 26.3% | 78bp |
| **2022** | 249 | **−0.18** | **−0.28** | +0.19 | **+0.18** | 24.3% | **124bp** |
| 2023–2025 | 747 | +0.00 | −0.09 | +0.19 | −0.00 | 15.1% | 98bp |
| 2026 | 243 | −0.08 | −0.07 | −0.04 | +0.08 | 16.0% | 76bp |
| **Last 63 days** (9/22–12/22) | 63 | **+0.37** | **+0.35** | +0.21 | **−0.37** | 22.0% | 93bp |

- **In 2017–2021 "rates up, stocks up" was the norm.** With low inflation, rising yields signalled a better economy, and bonds were insurance in equity sell-offs.
- **In 2022 the relation flipped.** Inflation and rapid tightening pushed real yields up, stocks fell (real correlation −0.28), and stocks and bonds lost together. Rate volatility was also the highest, at 124bp a year.
- **In 2023–2025 and 2026 the correlation was near zero.** In 2026 the 63-day rolling correlation fell to −0.71 on 5 June and only recently rose to +0.37. It was positive on only **22%** of 2026's days.
- The latest EWMA (λ=0.94) correlation is **+0.49**, even higher than the rolling value: the co-movement of the last few weeks has been that strong.
- Caution: the standard error of a 63-day correlation is roughly \\(1/\sqrt{63}\approx0.13\\). +0.37 is distinguishable from zero, but it is an estimate that can change a lot within weeks.

## 3. The cause of the rate rise matters — real yields vs expected inflation

We split the change in nominal yields into real yields (TIPS) and expected inflation (BEI) and regressed daily S&P 500 returns on them. Multiplying a coefficient by 50 gives "the equity response (%) to a +50bp rate move".

| Period | Nominal +50bp → stocks | t | **Real +50bp → stocks** | t | BEI +50bp → stocks | t | R² |
|---|---|---|---|---|---|---|---|
| 2017–2019 | +4.1% | 11.6 | +2.7% | 6.2 | +7.2% | 10.7 | 0.18 |
| 2020–2021 | +6.3% | 9.0 | +4.5% | 6.2 | +10.1% | 11.0 | 0.20 |
| **2022** | −1.7% | −2.8 | **−2.3%** | **−3.7** | +1.5% | 1.5 | 0.09 |
| **2023–2025** | +0.0% | 0.1 | **−1.1%** | **−3.4** | +3.7% | 5.7 | 0.05 |
| 2026 | −0.9% | −1.3 | −0.9% | −1.1 | −0.8% | −0.5 | 0.01 |
| **Last 63 days** | **+4.4%** | 3.1 | **+4.6%** | 2.6 | +3.7% | 0.9 | 0.14 |

- **Rising expected inflation went with rising stocks in most periods** (2017–2025, t from 1.5 to 11.0). A moderate rise in inflation expectations comes with expectations of higher nominal earnings.
- **What makes the difference is real yields.** In 2022 and 2023–2025, rising real yields significantly pushed stocks down (the discount-rate effect). In the last 63 days, by contrast, rising real yields came with rising stocks (t=2.6). The market read it as a "good rate rise", with growth data such as 4.3% third-quarter GDP pushing real yields up.
- This week's data is mixed, though. **Core PCE at 3.4% is an inflation signal**, and the Atlanta Fed's GDPNow estimate for the fourth quarter fell from 1.5% to 0.8% ([12/24 macro](/en/posts/2026-12-24-macro.html)). If growth slows while real yields (5-year TIPS 2.712%) stay high, we could return to the 2023–2025 pattern, where rising real yields are read again as a discount-rate burden.

## 4. Valuation — the earnings yield is below the nominal yield

| Item | Value |
|---|---|
| S&P 500 earnings yield E/P (Shiller, December provisional) | 3.99% |
| 10-year nominal / real (TIPS) / BEI (12/22) | 5.02% / 2.86% / 2.16% |
| Nominal gap (E/P − 10y) | **−1.03pp** |
| Real gap (E/P − real yield) | +1.13pp |

Earnings grow with prices, so E/P is a real return concept and, in theory, should be compared with the real yield. On a real basis stocks still offer a 1.1pp risk premium, but compared with the 2010s (real yields around 0%) that margin is very thin. This is also why the combined forecast in this week's [ERP report](/en/posts/2026-12-25-weekly-erp-bl-forecast-combination.html) (+7.3% excess return over 12 months) is below the historical mean (+8.6%).

## 5. If the relation flips — 60/40 12-month loss probability (variance-reduced Monte Carlo)

**Set-up:** 60% equities (S&P 500), 40% bonds (a par 10-year bond held for one year). Equities are lognormal with 15.8% annual volatility (last 252 days). The bond return is \\(y_0-D\,\Delta y+\tfrac12 C\,\Delta y^2\\) (\\(y_0\\)=5.02%, modified duration \\(D\\)=7.79, convexity \\(C\\)=73.5), and the yield change \\(\Delta y\\) is normal with 75bp annual volatility (last 252 days). The expected equity return is assumed to be \\(y_0\\)+3pp. **The only thing that changes between regimes is the stock–bond correlation** (values from the table in section 2).

**Variance reduction** (centre rule: every Monte Carlo uses a variance-reduction technique)

1. **Antithetic variates:** use the random numbers \\((Z_1,Z_2)\\) and \\((-Z_1,-Z_2)\\) as a pair
2. **Control variate:** the linear approximation \\(L=0.6\,\ell_e+0.4\,(y_0-D\,\Delta y)+\text{expected convexity}\\) (\\(\ell_e\\) = equity log return) is exactly normal, so \\(P(L<\ln(1+c))\\) is known analytically. Its indicator is the control variate for the true loss indicator \\(\mathbf 1\{R_p<c\}\\).

$$\hat p=\frac1n\sum_{k=1}^{n}\Big[\bar Y_k-\hat\beta\big(\bar X_k-\Phi\big(\tfrac{\ln(1+c)-m_L}{s_L}\big)\big)\Big],\quad s_L^2=(0.6\sigma_e)^2+(0.4D\sigma_y)^2+2(0.6)(0.4)\sigma_e D\sigma_y\rho_{sb}$$

(\\(\bar Y_k,\bar X_k\\) are antithetic-pair averages; plain MC is compared with 40,000 independent paths, the same number of paths)

| Regime | Stock–bond corr | Loss threshold | Plain MC (s.e.) | Antithetic + control variate (s.e.) | VR factor | Equivalent plain paths |
|---|---|---|---|---|---|---|
| **Last 63 days** | −0.37 | below 0% | 24.02% (0.214pp) | **24.13%** (0.033pp) | **41.6×** | about 1.66m |
| | | −5% or worse | 9.32% (0.145pp) | **9.38%** (0.045pp) | 10.6× | about 430k |
| | | −10% or worse | 2.35% (0.076pp) | **2.31%** (0.038pp) | 4.0× | about 160k |
| 2023–2025 | −0.00 | below 0% | 26.52% (0.221pp) | **26.18%** (0.030pp) | 53.6× | about 2.14m |
| | | −5% or worse | 11.87% (0.162pp) | **11.80%** (0.038pp) | 18.3× | about 730k |
| | | −10% or worse | 3.72% (0.095pp) | **3.73%** (0.037pp) | 6.6× | about 260k |
| **2022** | +0.18 | below 0% | 27.33% (0.223pp) | **27.09%** (0.027pp) | 67.2× | about 2.69m |
| | | −5% or worse | 12.97% (0.168pp) | **12.83%** (0.035pp) | 22.6× | about 900k |
| | | −10% or worse | 4.64% (0.105pp) | **4.47%** (0.036pp) | 8.5× | about 340k |

| Regime | Stock–bond corr | Mean 12-month return | Volatility | VaR 95% | ES 95% |
|---|---|---|---|---|---|
| 2017–2019 | −0.39 | 7.09% | 9.66% | 7.4% | 10.3% |
| **Last 63 days** | −0.37 | 7.11% | 9.79% | 7.5% | 10.5% |
| 2023–2025 | −0.00 | 7.09% | 10.55% | 8.8% | 12.1% |
| 2026 | +0.08 | 7.10% | 10.79% | 9.1% | 12.5% |
| **2022** | +0.18 | 7.12% | 11.13% | 9.8% | 13.1% |

- **The expected return is 7.1% in every regime, but the probability of losing 10% or more almost doubles, from 2.3% to 4.5%.** Only the correlation changed, yet ES 95% is 2.6pp worse. Losing the diversification effect is the biggest risk of a 60/40 portfolio.
- Variance reduction was 42–67× at the 0% threshold. Further into the tail (−10%) the share of paths where the linear approximation and the true loss disagree grows, and the factor falls to 4–9×. Even so, 40,000 paths give the precision of 160,000–340,000 plain paths.
- A correlation of just +0.18 raises the risk this much. In a year like 2022 equity volatility (24%) and rate volatility (124bp) also rose, so the table should be read as **a lower bound that isolates the correlation effect**.

## 6. Summary — lessons from this week's issue

1. **"Yields at 5% and stocks at a record" is not a contradiction.** In the last three months rising yields came with growth expectations (real yields), so stocks and yields moved in the same direction (correlation +0.37, EWMA +0.49).
2. **But this regime is short and unstable.** For most of 2026 the correlation was zero or below, and in June it was −0.71. What separates the regimes is the cause of the rate rise: real yields rising on growth are fine for stocks; yields rising on inflation and tightening push stocks down.
3. **This week's data raised the risk of the latter.** Core PCE 3.4% (three-year high), 5-year TIPS real yield 2.712% (highest since 2008), fourth-quarter GDPNow 0.8% (slowing). If stocks start falling on days when yields rise (rolling correlation below zero), that should be read as a regime-change signal.
4. **For a 60/40 investor the correlation matters more than the expected return.** Moving the correlation alone to its 2022 level doubles the 12-month probability of a 10% loss. The assumption that bonds act as insurance should be checked against the data every week.
5. We will update the 63-day rolling and EWMA correlations every week and track them in the issue reports.

## Downloads {#download}

[📦 Download the weekly issue example (zip, about 0.5MB)](/downloads/weekly-issue-rates-equity-2026-12-25.zip)

- **Rates_Equity_Weekly_Issue_2026-12-25.xlsx**
  - **데이터 / data** — FRED daily raw data (SP500, DGS10, DFII10, T10YIE) with returns and rate changes as cell formulas
  - **상관 / correlation** — rolling 63-day CORREL, EWMA variance and covariance recursions and correlation (change λ to recalculate), difference from Python (10⁻¹⁴), share of positive correlation days in 2026, chart
  - **구간회귀 / regression by period** — correlations, coefficients, t-values and R² from `SLOPE` and `LINEST`, response to a +50bp shock
  - **주간 / weekly** — changes over the last seven weeks (formulas referencing the data sheet)
  - **밸류에이션 / valuation** — earnings yield and the nominal and real yield gaps
  - **몬테카를로 / Monte Carlo** — volatilities (`STDEV.S`), duration and convexity (cash-flow table formulas), exact control-variate probabilities (`NORM.S.DIST`, 10⁻¹⁵ from Python), Python MC results and VR factors
- **rates_equity.py** (full analysis), **fetch_fred.py** (FRED download; key read from the FRED_API_KEY environment variable), **build_excel.py**, **data/** (FRED daily CSV), **README.txt**

🔒 The archive is AES-256 encrypted; please contact the research centre for the password. Windows' built-in extractor does not support AES, so use **7-Zip** or **Bandizip** (**Keka** on Mac).

**Data sources:** FRED [SP500](https://fred.stlouisfed.org/series/SP500), [DGS10](https://fred.stlouisfed.org/series/DGS10), [DFII10](https://fred.stlouisfed.org/series/DFII10), [T10YIE](https://fred.stlouisfed.org/series/T10YIE) (2017-01-03 to 2026-12-22). Index levels and economic data — centre board ([12/22 hot news](/en/posts/2026-12-22-hot-news.html), [12/24 hot news](/en/posts/2026-12-24-hot-news.html), [12/24 macro](/en/posts/2026-12-24-macro.html)). E/P — Shiller data (December provisional).

**References:** Campbell, Sunderam & Viceira (2017), *Inflation Bets or Deflation Hedges? The Changing Risks of Nominal Bonds*; Baele, Bekaert & Inghelbrecht (2010), *The Determinants of Stock and Bond Return Comovements*; Ilmanen (2003), *Stock-Bond Correlations*; Asness (2003), *Fight the Fed Model*; J.P. Morgan/Reuters (1996), *RiskMetrics — Technical Document*; Glasserman (2003), *Monte Carlo Methods in Financial Engineering*.

> This report is for research and information only and does not recommend buying or selling any financial product. Results computed on historical data and simulations do not guarantee future performance.
