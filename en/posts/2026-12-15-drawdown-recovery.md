---
layout: post
title: "[Research] The math of corrections and drawdowns — why a 10.7% fall needs a 12.0% gain to recover"
date: 2026-12-15 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-15-drawdown-recovery.html
---
On December 14 the S&P 500 closed 10.7% below its record close, putting it back in a "correction." Markets usually call a fall of 10% or more from the high a **correction** and a fall of 20% or more a **bear market**. This note explains the idea of a **drawdown** behind these labels, and why a market has to rise by more than it fell to get back to where it was.

## 1. Drawdown and maximum drawdown

Let \\(M_t=\max_{s\le t}P_s\\) be the running high of the price \\(P_t\\). The drawdown at time \\(t\\) is

$$D_t=1-\frac{P_t}{M_t}$$

The largest drawdown over the whole period is the **maximum drawdown (MDD)**.

$$\mathrm{MDD}=\max_{t}D_t$$

Unlike volatility, MDD shows directly "how much you would have lost at worst if you had bought at the top," which is why it is widely used in practice. The **Calmar ratio**, the average annual return divided by MDD, measures return per unit of drawdown.

$$\text{Calmar}=\frac{\bar r_{\text{annual}}}{|\mathrm{MDD}|}$$

## 2. The return needed to recover

After a drawdown \\(d\\), the return \\(g\\) needed to get back to the previous high is

$$(1-d)(1+g)=1\quad\Rightarrow\quad g=\frac{1}{1-d}-1=\frac{d}{1-d}$$

As \\(d\\) grows, \\(g\\) grows faster than \\(d\\).

| Drawdown \\(d\\) | Gain needed to recover \\(g\\) |
|---|---|
| 10% | 11.1% |
| 20% | 25.0% |
| 30% | 42.9% |
| 50% | 100.0% |

Based on the December 14 closes:

| Index | Drawdown from high | Gain needed to regain the high |
|---|---|---|
| S&P 500 | 10.7% | 12.0% |
| Dow Jones | 10.8% | 12.1% |
| Russell 2000 | 14.6% | 17.1% |
| Nasdaq Composite | 15.5% | 18.3% |

## 3. In log returns, it becomes symmetric

In log returns, the fall and the recovery are the same size. A drawdown \\(d\\) has log size \\(\ell=-\ln(1-d)\\), and recovering takes exactly \\(\ell\\) in log return. If the expected annual log return is \\(\mu\\), the rough recovery time, ignoring fluctuations, is

$$T\approx\frac{-\ln(1-d)}{\mu}$$

As an example, assuming \\(\mu=7\%\\), the S&P 500's 10.7% drawdown (\\(\ell=0.113\\)) would take about **1.6 years** and the Nasdaq's 15.5% drawdown (\\(\ell=0.168\\)) about **2.4 years**. This is an illustrative assumption; actual recoveries can be much faster or slower depending on volatility and the path of prices.

## 4. Practical points

- **Higher volatility means deeper drawdowns.** Even with the same expected return, a more volatile asset suffers deeper drawdowns more often. For expected moves read from the VIX, see [the VIX post](/en/posts/2026-12-11-vix-implied-move.html).
- **MDD depends on the sample.** MDD tends to grow with the length of the observation period, so MDDs of strategies measured over different periods should not be compared directly.
- **Use it alongside tail risk.** It helps to use both: [VaR and Expected Shortfall (ES)](/en/posts/2026-12-07-var-expected-shortfall.html) for the distribution of daily losses, and drawdown for the depth of cumulative losses.

**Sources and data:** drawdowns from each index's high follow [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-back-in-correction-banks-slide-oracle-december-14-2026) (December 14 closes); recovery gains and recovery times were calculated by the Research Center using the formulas above.

> This material is provided for research and information purposes only and is not investment advice.
