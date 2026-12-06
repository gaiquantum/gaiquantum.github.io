---
layout: post
title: "[Research] How rare is a 5% one-day drop? — VaR, expected shortfall and fat tails"
date: 2026-12-07 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-07-var-expected-shortfall.html
---
On December 4 the KOSPI fell 5.01% in a single day. How rare is a drop like that, and how is that risk managed in numbers? Here is a summary using **VaR (Value at Risk)** and **expected shortfall (ES)**.

## 1. Definitions

For a daily loss \\(L\\) at confidence level \\(\alpha\\) (e.g. 99%):

$$\mathrm{VaR}_\alpha=\inf\{\ell: P(L\le \ell)\ge\alpha\},\qquad \mathrm{ES}_\alpha=\mathbb E\big[L\,\big|\,L\ge \mathrm{VaR}_\alpha\big]$$

VaR is the line "on 99 days out of 100 you lose less than this"; ES is "on the bad days beyond that line, how much do you lose on average". The Basel III market-risk standard (FRTB) uses 97.5% ES.

## 2. Assuming a normal distribution

If daily returns are normal with mean 0 and volatility \\(\sigma\\):

$$\mathrm{VaR}_\alpha=\sigma z_\alpha,\qquad \mathrm{ES}_\alpha=\sigma\,\frac{\varphi(z_\alpha)}{1-\alpha}$$

With daily volatility \\(\sigma=1.5\%\\) (about 24% a year):

| Confidence | VaR | ES |
|---|---|---|
| 95% | 2.47% | 3.09% |
| 99% | 3.49% | 4.00% |

A 5% drop is \\(5/1.5=3.33\sigma\\). Under the normal distribution its probability is \\(N(-3.33)\approx0.043\%\\): **about once every 2,330 trading days (9 years)**.

## 3. Fat tails — the t distribution

Real returns have fatter tails than the normal. Switching to a t distribution with 4 degrees of freedom and the same volatility (1.5%):

| Confidence | VaR | ES |
|---|---|---|
| 95% | 2.26% | 3.40% |
| 99% | 3.97% | 5.54% |

The probability of a drop of 5% or more becomes about 0.46%, **about once every 217 trading days (10 months)**, more than ten times as often as under the normal. The 95% VaR actually gets slightly smaller; tail risk shows up in measures that look inside the tail, such as the 99% ES. That is why regulators moved from VaR to ES.

## 4. Practical points

- **ES is subadditive**, which guarantees that combining portfolios does not increase risk (diversification). VaR may not be.
- Tail events are scarce in a sample, so Monte Carlo estimates of them are noisy. Variance reduction such as **importance sampling**, which draws more scenarios in the loss region, works well; see the example in [Step 12 of the ELS research model](/en/models/structured-els.html).
- Volatility rises in falling markets (GARCH, stochastic volatility), so a VaR computed with a fixed \\(\sigma\\) tends to understate risk right before a crisis.

> This material is provided for research and information purposes only and is not investment advice.
