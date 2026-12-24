---
layout: post
title: "[Research] Is the Santa Claus rally real? — testing calendar effects and the multiple-testing trap"
date: 2026-12-25 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-25-santa-rally-seasonality.html
---
Every year end, people talk about the "Santa Claus rally." Hirsch's *Stock Trader's Almanac* defines it as a gain over **the last five trading days of December and the first two of January**, seven trading days in all. But does the fact that stocks did better than average in some period make the effect "real"? Let us examine it statistically.

## 1. Testing seasonality with a dummy regression

For daily returns \\(R_t\\), regress on a dummy \\(D_t\\) that equals 1 in the period of interest and 0 otherwise.

$$R_t=a+b\,D_t+\varepsilon_t$$

\\(\hat b\\) equals "average return in the period of interest minus average return in the rest." More simply, take one return per year for the period of interest, giving \\(n\\) observations. With sample mean \\(\bar R_S\\), standard deviation \\(s\\) and normal expected return \\(\mu_0\\) for a period of the same length,

$$t=\frac{\bar R_S-\mu_0}{s/\sqrt{n}}$$

and \\(\lvert t\rvert>1.96\\) is significant at the 5% level.

## 2. The multiple-testing trap

The problem is that researchers **don't test the Santa rally alone**. If you look at \\(K\\) calendar windows, such as the January effect, the turn of the month, day-of-the-week and pre-holiday effects, and pick the most convincing one, at least one is likely to look significant even if no effect exists. Across \\(K\\) independent tests, the probability that at least one is significant by chance is

$$P(\text{false discoveries}\ge 1)=1-(1-\alpha)^K$$

With \\(\alpha=5\%\\) and \\(K=20\\), that is about **64%**. The simplest correction is the Bonferroni threshold.

$$\alpha^{*}=\frac{\alpha}{K}=\frac{0.05}{20}=0.0025\quad\Rightarrow\quad \lvert t\rvert>3.02$$

## 3. A hypothetical example

**Assume** the yearly excess return over the seven-day Santa window (relative to normal) averages 1.0 percentage point over \\(n=70\\) years. The figures below are a hypothetical illustration, not actual index statistics.

| Assumed standard deviation \\(s\\) | \\(t\\) | Single test (1.96) | Bonferroni \\(K=20\\) (3.02) |
|---|---|---|---|
| 2.5% | 3.35 | Significant | Significant |
| 3.0% | 2.79 | Significant | Not significant |
| 4.0% | 2.09 | Significant | Not significant |

With the same 1-point average, large year-to-year variation makes significance disappear once you account for having searched across many calendar effects.

## 4. Practical points

- **Out-of-sample checks**: see whether the effect persists after it was first reported. McLean and Pontiff (2016) found that returns to anomalies published in academic journals fall sharply after publication.
- **Trading costs**: even with few trades, slippage and taxes can easily wipe out the average excess return of a seven-day effect.
- **Multiple-testing correction**: Bonferroni is conservative; when evaluating many strategies at once, raising the \\(t\\) threshold to around 3, as Harvey, Liu and Zhu (2016) suggest, is a starting point.
- Use seasonality only as **conditioning information**, and measure event shocks such as policy news separately with the method in the [event study note](/en/posts/2026-12-23-event-study.html).

**Sources and data:** the Santa rally definition follows Hirsch, *Stock Trader's Almanac*. On multiple testing and anomaly decay, see Harvey, C. R., Y. Liu and H. Zhu (2016), "…and the Cross-Section of Expected Returns", *Review of Financial Studies* 29(1), and McLean, R. D. and J. Pontiff (2016), "Does Academic Research Destroy Stock Return Predictability?", *Journal of Finance* 71(1). The table figures are a hypothetical example computed by the Research Center with the formulas above.

> This material is provided for research and information purposes only and is not investment advice.
