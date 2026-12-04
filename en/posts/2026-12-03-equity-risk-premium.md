---
layout: post
title: "[Research] The equity risk premium in a 5% rate world — the Gordon model and the yield gap"
date: 2026-12-03 12:00:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-03-equity-risk-premium.html
---
With the US 10-year yield above 5%, the question "are stocks still more attractive than bonds?" is back. The standard tool for answering it quantitatively is the **equity risk premium (ERP)**.

## 1. Expected return in the Gordon growth model

If dividends grow at a constant rate \\(g\\), the stock price can be written as

$$P_0=\frac{D_1}{r-g}\quad\Longrightarrow\quad r=\frac{D_1}{P_0}+g$$

In other words, the expected return on equity \\(r\\) is the dividend yield plus the growth rate.

## 2. The yield gap and the ERP

The difference between the earnings yield (the inverse of the P/E ratio) and the government bond yield is widely used as a simple ERP gauge.

$$\mathrm{ERP}_t \approx \frac{E_t}{P_t} - y^{(10)}_t$$

For example, if the S&P 500 trades at 25 times earnings, the earnings yield is 4%; with the 10-year at 5.08%, the yield gap is about **−1.1%p**. A negative yield gap means stocks are priced on the assumption of strong earnings growth.

## 3. Adjusting to real terms

Using the real yield on inflation-linked bonds (TIPS) \\(r^{\text{real}}\\) instead of the nominal yield filters out the effect of inflation.

$$\mathrm{ERP}^{\text{real}}_t \approx \frac{E_t}{P_t} - r^{\text{real}}_t$$

## 4. Forecasting the ERP with AI

The Center forecasts 12-month equity excess returns with machine-learning models whose features include the yield gap, credit spreads, volatility (VIX) and the slope of the yield curve.

$$\hat{R}^{e}_{t\rightarrow t+12}=f_\theta\big(\mathrm{ERP}_t,\;S^{10-2}_t,\;\mathrm{CS}_t,\;\mathrm{VIX}_t,\dots\big)$$

This forecast is used as the AI view \\(Q_{\text{AI}}\\) in the Black-Litterman model described in our [Methodology](/en/methodology.html#allocation).

> This material is provided for research and information purposes only and is not investment advice.
