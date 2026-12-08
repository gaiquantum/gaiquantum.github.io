---
layout: post
title: "[Research] How much does a 0.25-point rate hike move bond and stock prices? — Duration, convexity and the Gordon growth model"
date: 2026-12-09 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-09-rate-hike-duration.html
---
Tonight the FOMC is expected to raise its policy rate by 0.25 point. Here is why, and by how much, bond and stock prices move when rates rise, explained with **duration** and the **Gordon growth model**.

## 1. Bonds: duration and convexity

When the yield of a bond priced \\(P(y)\\) changes by \\(\Delta y\\), a Taylor expansion gives

$$\frac{\Delta P}{P}\approx -D_{\mathrm{mod}}\,\Delta y+\tfrac12\,C\,(\Delta y)^2,\qquad D_{\mathrm{mod}}=\frac{D_{\mathrm{Mac}}}{1+y/m}$$

Here \\(D_{\mathrm{Mac}}\\) is the Macaulay duration, the present-value-weighted average timing of the cash flows; \\(m\\) is the number of coupon payments per year; and \\(C=\frac{1}{P}\frac{\partial^2P}{\partial y^2}\\) is convexity.

**Example**: a 10-year bond bought at par with a coupon (paid semiannually) equal to the December 8 10-year yield of 5.01% gives the following.

| Item | Value |
|---|---|
| Macaulay duration | 7.99 years |
| Modified duration | 7.79 |
| Convexity | 73.6 |

| Yield change | Duration only | Duration + convexity | Exact repricing |
|---|---|---|---|
| +0.25 pt | −1.95% | −1.92% | −1.92% |
| +1.00 pt | −7.79% | −7.42% | −7.44% |

For small changes duration alone is enough, but the larger the rate move, the more the convexity correction matters. Note, however, that a policy-rate hike does not lift long-term yields by the same amount. On December 8, the 2-year rose 4 bp while the 10-year was unchanged.

## 2. Stocks: the Gordon growth model

If next year's dividend \\(D_1\\) grows at \\(g\\) forever and the discount rate is \\(r\\),

$$P_0=\frac{D_1}{r-g},\qquad \frac{\partial P_0/\partial r}{P_0}=-\frac{1}{r-g}$$

So a stock's "duration" is \\(1/(r-g)\\): the smaller \\(r-g\\) (the more growth-oriented the stock), the more rate-sensitive it is. If the discount rate rises by 0.25 point and growth is unchanged:

| \\(r-g\\) | Stock duration \\(1/(r-g)\\) | Price change (exact) |
|---|---|---|
| 3% | 33.3 | −7.69% |
| 4% | 25.0 | −5.88% |
| 5% | 20.0 | −4.76% |

This means that for the same 0.25 point, stock prices can react much more than a 10-year bond (−1.9%).

## 3. Practical points

- **A hike that is already priced in does not move prices much.** The calculations above apply to an unexpected change in the discount rate. If markets already price a hike at 95% probability, the real shock comes from the dot plot and the future path.
- The discount rate \\(r\\) is the risk-free rate plus the equity risk premium (ERP). Even if rates rise, stock prices can hold up if the ERP shrinks (see the [equity risk premium post](/en/posts/2026-12-03-equity-risk-premium.html)).
- If a rate hike raises expectations of an economic slowdown, \\(g\\) falls as well, widening \\(r-g\\) further — a double effect. Why short- and long-term rates move differently is covered in the [yield curve post](/en/posts/2026-12-01-yield-curve-basics.html).

**Sources and data:** example yields from [US Treasury yields](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve) (December 8); FOMC expectations from [Vistap Global](https://vistapglobal.com/wall-street-closes-higher-as-tech-rebounds-ahead-of-wednesdays-fed-decision-daily-market-summary-for-tuesday-december-8-2026-amzn-ant-bug-eprx-gs-googl-modd-nvda-okta-panw-sail-ser/). The figures in the tables were calculated by the Research Center using the formulas above.

> This material is provided for research and information purposes only and is not investment advice.
