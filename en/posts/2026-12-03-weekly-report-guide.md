---
layout: post
title: "Weekly reporting begins — report structure and publication guide"
date: 2026-12-03 09:00:00 +0900
categories: [weekly]
tag: "안내"
section: /weekly.html
author: "Research Center"
summary: "How the Global AIQUANTUM Financial Research Center weekly report is organized, how its key indicators are defined, and when it is published."
ko_url: /posts/2026-12-03-weekly-report-guide.html
---
Every week the Global AIQUANTUM Financial Research Center publishes a **weekly report** summarizing market trends, AI model signals and risk indicators. This post explains how the report is organized and how its key indicators are defined.

## 1. Market summary

We summarize weekly changes in major Korean and global stock indices, Korean and US government bond yields, the KRW/USD exchange rate and commodity prices. Weekly returns are computed as log returns.

$$r_{w}=\ln\frac{P_{t}}{P_{t-5}}$$

## 2. AI signals

We report the performance of the top and bottom groups of the AI stock-selection model, its information coefficient (IC), weekly factor performance and market-regime (HMM) probabilities.

$$\mathrm{IC}_t=\rho_{\text{rank}}\big(\hat r_{\cdot,t+1},\,r_{\cdot,t+1}\big)$$

## 3. Risk dashboard

We review the 99% VaR and expected shortfall (ES) estimated with our hybrid volatility model, along with changes in credit spreads and distance to default (DD).

$$\mathrm{ES}_{\alpha}=\mathbb{E}\big[L \mid L \ge \mathrm{VaR}_{\alpha}\big]$$

## 4. Research notes

A short introduction to the methodology research, backtest results and AI financial artifact cases from that week.

> This report is provided for research and information purposes only and does not recommend buying or selling any financial product.
