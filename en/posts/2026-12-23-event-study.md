---
layout: post
title: "[Research] How to measure the shock of policy news — event studies, abnormal returns and cumulative abnormal returns (CAR)"
date: 2026-12-23 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-23-event-study.html
---
Yesterday (the 22nd, US time), when Congress passed a bill curbing AI chip exports to China, Nvidia fell 4.6% and Cadence 13.9%. But the S&P 500 also fell 0.42% that day. The standard tool for measuring **how much of a decline is due to the news** is the event study.

## 1. The market model and abnormal returns

First, estimate the relationship between stock \\(i\\) and the market \\(m\\) using data from a period unrelated to the event (the estimation window).

$$R_{i,t}=\alpha_i+\beta_i R_{m,t}+\varepsilon_{i,t}$$

The **abnormal return** on the event day is the actual return minus the "normal" return predicted by the market model.

$$AR_{i,t}=R_{i,t}-\left(\hat\alpha_i+\hat\beta_i R_{m,t}\right)$$

Because news may not be absorbed in one day, we sum over an event window \\([\tau_1,\tau_2]\\) to get the **cumulative abnormal return**.

$$CAR_i(\tau_1,\tau_2)=\sum_{t=\tau_1}^{\tau_2}AR_{i,t}$$

## 2. Statistical significance

To judge whether an abnormal return is chance, compare it with the standard deviation of the estimation-window residuals, \\(\hat\sigma_{\varepsilon,i}\\). With window length \\(L=\tau_2-\tau_1+1\\),

$$t_i=\frac{CAR_i(\tau_1,\tau_2)}{\hat\sigma_{\varepsilon,i}\sqrt{L}}$$

and roughly \\(\lvert t\rvert >1.96\\) is significant at the 5% level. Pooling \\(N\\) stocks hit by the same event and using the average \\(\overline{CAR}=\frac{1}{N}\sum_i CAR_i\\) reduces noise.

## 3. A hypothetical example — using yesterday's returns

Actual returns are based on yesterday's closes; \\(\hat\alpha=0\\) and the \\(\hat\beta\\) and \\(\hat\sigma_\varepsilon\\) below are **assumed for illustration** (not actual estimates). The market return is the S&P 500 (−0.42%) for US stocks and the KOSPI (−2.21%) for Korean stocks.

| Stock | Actual return | Assumed \\(\hat\beta\\) | Normal return | Abnormal return | Assumed \\(\hat\sigma_\varepsilon\\) | \\(t\\) |
|---|---|---|---|---|---|---|
| Nvidia | −4.60% | 1.8 | −0.76% | −3.84% | 2.5% | −1.54 |
| Cadence | −13.90% | 1.3 | −0.55% | −13.35% | 2.0% | −6.68 |
| SK hynix | −5.21% | 1.4 | −3.09% | −2.12% | 2.5% | −0.85 |
| Samsung Electronics | −3.61% | 1.1 | −2.43% | −1.18% | 1.8% | −0.66 |

Nvidia's −3.84% abnormal return looks large, but if its usual volatility is high, a single day gives \\(\lvert t\rvert <1.96\\) and is not statistically clear. Cadence, by contrast, took a far larger shock than usual. Much of SK hynix's −5.21% is explained by the KOSPI's overall decline (the market factor), leaving a stock-specific shock of only −2.12%.

## 4. Practical points

- **Get the event date right.** US news reaches the Korean market on the next trading day, so for Korean stocks the window should extend one day later.
- **Keep other major events out of the estimation window** so that \\(\hat\beta\\) and \\(\hat\sigma_\varepsilon\\) are not contaminated.
- When many stocks are hit on the same day, their residuals are correlated and the standard error of \\(\overline{CAR}\\) is understated. Testing an industry portfolio is safer.
- A large gap between the equal-weight index (−0.1%) and the cap-weighted index (−0.42%), as yesterday, signals a shock concentrated in a few large industries. See also the [earnings surprise note](/en/posts/2026-12-21-earnings-expectations.html).

**Sources and data:** US stock and index returns follow [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026); Korean stock and KOSPI returns follow [Newspim](https://www.newspim.com/news/view/20261222000968). For methodology, see MacKinlay, A. C. (1997), "Event Studies in Economics and Finance", *Journal of Economic Literature* 35(1), and Fama, E. F., L. Fisher, M. C. Jensen and R. Roll (1969), "The Adjustment of Stock Prices to New Information", *International Economic Review* 10(1). The \\(\hat\beta\\) and \\(\hat\sigma_\varepsilon\\) in the table are assumptions; calculations by the Research Center.

> This material is provided for research and information purposes only and is not investment advice.
