---
layout: post
title: "[Research] Foreign investors see the KOSPI in dollars — decomposing return and volatility when stocks and the currency move together"
date: 2026-12-17 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-17-fx-dollar-return.html
---
Foreign investors have been net sellers of the KOSPI for nine straight sessions, and the won has weakened to 1,350 per dollar. For a foreign investor who invests in dollars, a falling stock market and a weaker won **add up** as losses. This note sets out that structure with formulas.

## 1. Dollar-based return

Let \\(S_t\\) be the won-dollar rate (won per dollar) and \\(P_t\\) the KOSPI. The index in dollars is \\(P_t/S_t\\), so the dollar-based return is

$$1+r^{\$}=\frac{P_1/S_1}{P_0/S_0}=(1+r^{\text{KRW}})\cdot\frac{S_0}{S_1}$$

In log returns it splits neatly into an addition and a subtraction.

$$\ln\frac{P_1/S_1}{P_0/S_0}=\underbrace{\ln\frac{P_1}{P_0}}_{\text{stocks}}-\underbrace{\ln\frac{S_1}{S_0}}_{\text{rate up}=\text{weaker won}}$$

## 2. The last four sessions

From the December 10 close to the December 16 close:

| Item | December 10 | December 16 | Change |
|---|---|---|---|
| KOSPI | 5,351.09 | 5,039.69 | −5.82% |
| USD/KRW | KRW 1,321.2 | KRW 1,350.0 | +2.18% (won value −2.13%) |
| KOSPI (in dollars) | | | **−7.83%** |

The loss is 5.8% in won but 7.8% in dollars. The currency move widened the loss by about 2 percentage points.

## 3. Decomposing volatility — correlation is the key

The variance of the log return \\(r^{\\$}=r_P-r_S\\) is

$$\sigma_{\$}^2=\sigma_P^2+\sigma_S^2-2\rho\,\sigma_P\sigma_S$$

where \\(\rho\\) is the correlation between stock returns and changes in the exchange rate. When, as in Korea, the exchange rate tends to **rise when stocks fall** (a weaker won), \\(\rho<0\\), the last term becomes positive, and dollar-based volatility exceeds won-based volatility. When foreign selling drives both lower stocks and a weaker won, as this week, this effect shows up directly.

For example, assuming \\(\sigma_P=20\%\\), \\(\sigma_S=8\%\\) and \\(\rho=-0.4\\),

$$\sigma_{\$}=\sqrt{0.20^2+0.08^2+2(0.4)(0.20)(0.08)}=\sqrt{0.0592}\approx24.3\%$$

about 4 percentage points higher than the 20% in won. (The figures are illustrative assumptions.)

## 4. Currency hedging and its cost

Foreign investors can remove currency risk with FX forwards. Under covered interest parity (CIP), the \\(\tau\\)-year forward rate is

$$F=S_0\cdot\frac{1+i_{\text{KRW}}\tau}{1+i_{\text{USD}}\tau}$$

With a hedge, the return is roughly \\(r^{\text{KRW}}+(i_{\text{USD}}-i_{\text{KRW}})\\). If won rates are below dollar rates, \\(F<S_0\\) and a hedged foreign investor earns the rate gap as a **hedging gain**; if they are above, the investor pays a **hedging cost**. With US short-term rates in the 4% range (Treasury 3-month at 4.39%), this rate gap is an important variable for whether foreigners hedge and for their returns.

## 5. Practical points

- **Judge foreign flows by dollar performance.** A small correction in won can be a large loss in dollars.
- **The correlation between the currency and stocks tends to strengthen in a crisis**, so risk calculated with a \\(\rho\\) estimated in normal times may be understated. For tail risk see [the VaR and ES post](/en/posts/2026-12-07-var-expected-shortfall.html), and for cumulative losses see [the drawdown post](/en/posts/2026-12-15-drawdown-recovery.html).

**Sources and data:** December 10 KOSPI and exchange rate from [Newspim](https://www.newspim.com/news/view/20261210001022), December 16 figures from [BusinessKorea](https://www.businesskorea.co.kr/news/articleView.html?idxno=283936), and the US 3-month rate from the [US Treasury](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve). Returns and volatility were calculated by the Research Center using the formulas above.

> This material is provided for research and information purposes only and is not investment advice.
