---
layout: post
title: "[Knowledge] Reading the economy and monetary policy from the yield curve — the 2s10s spread"
date: 2026-12-01 09:00:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-01-yield-curve-basics.html
---
The Treasury yield curve connects interest rates across maturities. Its **level, slope and curvature** capture, respectively, the average rate level the market expects, the outlook for the economy and monetary policy, and the risk premium in the middle of the curve.

## 1. The expectations hypothesis and the term premium

A long-term yield can be seen as the average of expected future short-term rates plus a term premium.

$$y_t^{(n)} = \frac{1}{n}\sum_{i=0}^{n-1}\mathbb{E}_t\big[r_{t+i}\big] + \mathrm{TP}_t^{(n)}$$

- When expectations of Fed hikes rise, the short end (2-year) moves up first.
- When fiscal deficits or inflation uncertainty grow, the long end (10- and 30-year) rises through the term premium.

## 2. The 2-year–10-year spread

$$S_t = y_t^{(10)} - y_t^{(2)}$$

- \\(S_t<0\\) (inversion): read as the market expecting future rate cuts, i.e. an economic slowdown.
- A widening \\(S_t\\) led by long rates (**bear steepening**) points to a rising term premium; a rise led by short rates (**bear flattening**) points to stronger tightening expectations.

## 3. Summarizing the curve with the Nelson–Siegel model

$$y(\tau)=\beta_0+\beta_1\frac{1-e^{-\lambda\tau}}{\lambda\tau}+\beta_2\left(\frac{1-e^{-\lambda\tau}}{\lambda\tau}-e^{-\lambda\tau}\right)$$

\\(\beta_0,\beta_1,\beta_2\\) are the level, slope and curvature factors. The Center uses the time series of these three factors as macro inputs to its machine-learning asset allocation models.

## 4. Today's curve

As of November 30, the US 2-year yield was 4.74% and the 10-year 4.93%, a spread of about **+19bp**. The curve still slopes upward, but lately short rates have been rising faster, a bear-flattening pattern.

> This material is provided for research and information purposes only and is not investment advice.
