---
layout: post
title: "[Research] What does a VIX of 26 mean? — Reading expected daily and monthly moves from implied volatility"
date: 2026-12-11 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-11-vix-implied-move.html
---
On December 10, while the S&P 500 fell 2.91%, the volatility index (VIX) jumped 26.5% from 20.73 to **26.23**. This note explains what the VIX measures and how to turn that number into "how much could the market move from here."

## 1. What the VIX is

The VIX is the **expected volatility over the next 30 days** (annualized, %) implied by S&P 500 option prices. Cboe does not rely on any particular pricing model; it computes the variance from a weighted sum of out-of-the-money option prices across many strikes.

$$\sigma^2=\frac{2}{T}\sum_i\frac{\Delta K_i}{K_i^2}\,e^{RT}\,Q(K_i)-\frac{1}{T}\left(\frac{F}{K_0}-1\right)^2,\qquad \mathrm{VIX}=100\,\sigma$$

- \\(Q(K_i)\\): price of the out-of-the-money option at strike \\(K_i\\) (midpoint of bid and ask)
- \\(\Delta K_i\\): spacing between adjacent strikes, \\(F\\): forward index level, \\(K_0\\): first strike below \\(F\\)
- \\(T\\): time to expiry in years, \\(R\\): risk-free rate. Two option expiries are interpolated to get exactly 30 days.

This formula has the same structure as the **fair price of a variance swap**. In other words, \\(\mathrm{VIX}^2\\) is what the options market charges for realized variance over the next 30 days.

## 2. From annualized volatility to a move over a period

If returns are roughly normal and independent from day to day, the one-standard-deviation move over a horizon \\(h\\) (in years) is

$$\sigma_h=\frac{\mathrm{VIX}}{100}\sqrt{h}$$

For one trading day use \\(h=1/252\\); for one month (30 calendar days) use \\(h=30/365\\).

| VIX | 1-day 1σ (\\(\sqrt{1/252}\\)) | 30-day 1σ (\\(\sqrt{30/365}\\)) |
|---|---|---|
| 20.73 (December 9) | ±1.31% | ±5.94% |
| **26.23 (December 10)** | **±1.65%** | **±7.52%** |

Under a normal distribution, the market stays within this range about 68% of the time. A VIX of 26 means the options market expects the S&P 500 to move within roughly ±7.5% over the next month.

## 3. How many σ was yesterday's drop?

The one-day 1σ implied by the December 9 VIX of 20.73 was 1.31%. The December 10 drop of 2.91% was

$$z=\frac{2.91\%}{1.31\%}\approx2.2\sigma$$

Under a normal distribution, a move larger than this in either direction has a probability of about 2.6%, or roughly once every month and a half (about 39 trading days). Actual stock returns have fat tails, so days like this come more often (see [the VaR and Expected Shortfall post](/en/posts/2026-12-07-var-expected-shortfall.html)).

## 4. Practical points

- **The VIX is usually higher than realized volatility.** The gap (\\(\mathrm{VIX}^2-\sigma^2_{\text{realized}}\\)) is called the **variance risk premium**. It exists because investors pay extra for options to protect against losses.
- **The VIX and stocks tend to move in opposite directions.** Volatility rises when prices fall (the leverage effect), so VIX spikes usually come with sharp sell-offs.
- **The VIX is a price, not a forecast.** It shows what the market is charging for risk, not which way the market will go. Our results from using the VIX to predict the equity excess return with real data are in [this week's weekly report](/en/posts/2026-12-11-weekly-erp-black-litterman-real-data.html).

**Sources and data:** VIX close from [Vistap Global](https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/) (26.23 on December 10, +5.50); the formula follows the [Cboe VIX white paper](https://cdn.cboe.com/api/global/us_indices/governance/VIX_Methodology.pdf). Figures in the table were calculated by the Research Center using the formulas above.

> This material is provided for research and information purposes only and is not investment advice.
