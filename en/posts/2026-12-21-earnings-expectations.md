---
layout: post
title: "[Research] Prices react to changes in expectations, not to earnings — earnings surprises (SUE) and the price effect of growth revisions"
date: 2026-12-21 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Research Center"
ko_url: /posts/2026-12-21-earnings-expectations.html
---
Last Friday Micron reported **record quarterly revenue ($63.61 billion)**, yet its shares fell **6.2%**. Its next-quarter revenue guidance of $68.0 billion implies midpoint growth of 6.9%, far below the prior quarter's 17.3% (The Company Chronicle). This note explains why good results can send a stock lower, using two tools.

## 1. Standardized unexpected earnings (SUE)

Markets react not to the **level** of earnings but to the **gap from expectations**. The standardized measure of that gap is SUE (Standardized Unexpected Earnings).

$$\text{SUE}_{i,t}=\frac{E_{i,t}-\mathbb{E}_{t-1}\!\left[E_{i,t}\right]}{\sigma_i}$$

Here \\(E_{i,t}\\) is firm \\(i\\)'s actual earnings in quarter \\(t\\), \\(\mathbb{E}\_{t-1}[E\_{i,t}]\\) is the consensus just before the announcement, and \\(\sigma_i\\) is the standard deviation of past unexpected earnings. Even record earnings give a negative SUE if the consensus was higher.

Bernard and Thomas (1989) documented **post-earnings-announcement drift (PEAD)**: stocks with the highest SUE keep earning excess returns for months after the announcement, and the lowest move the other way. The market does not absorb new information all at once.

## 2. The price effect of a growth revision

For Micron, the issue was **next-quarter growth** rather than this quarter's results. The Gordon growth model shows the sensitivity.

$$P_0=\frac{D_1}{r-g}$$

\\(r\\) is the required return and \\(g\\) the long-run growth rate. If \\(D_1\\) is unchanged and growth is revised from \\(g_0\\) to \\(g_1\\),

$$\frac{P_1}{P_0}=\frac{r-g_0}{r-g_1},\qquad \frac{\partial \ln P_0}{\partial g}=\frac{1}{r-g}$$

The term \\(1/(r-g)\\) acts like the stock's **duration**. The smaller \\(r-g\\), that is, the higher the growth expectation, the more the price moves for the same growth revision.

## 3. A hypothetical example

Assume a required return of \\(r=10\%\\) and cut growth by 0.5 percentage points. The figures below are a hypothetical illustration of the concept, not estimates for any company.

| Growth expectation | \\(g_0\\) | \\(g_1\\) | \\(r-g_0\\) | \\(r-g_1\\) | Price change |
|---|---|---|---|---|---|
| Low growth | 3.0% | 2.5% | 7.0% | 7.5% | −6.7% |
| Medium | 6.0% | 5.5% | 4.0% | 4.5% | −11.1% |
| High growth | 8.0% | 7.5% | 2.0% | 2.5% | −20.0% |

For the same 0.5-point cut, the high-growth stock falls almost three times as much as the low-growth stock. That is why highly anticipated AI and chip stocks are so sensitive to guidance.

## 4. Practical points

- **Read earnings against the consensus.** "Record results" alone does not tell you which way the stock will move.
- **Guidance and growth revisions often matter more than this quarter's numbers**, especially for richly valued growth stocks with a small \\(r-g\\).
- **Interest rates enter the same formula.** When the required return \\(r\\) rises, \\(r-g\\) widens and prices fall. That is how last week's jump in the US 2-year yield weighs on growth stocks.
- For tail risk, see the [VaR and ES note](/en/posts/2026-12-07-var-expected-shortfall.html); for cumulative losses, see the [drawdown note](/en/posts/2026-12-15-drawdown-recovery.html).

**Sources and data:** Micron's results, guidance and share price follow [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026). For SUE and PEAD, see Bernard, V. L. and J. K. Thomas (1989), "Post-Earnings-Announcement Drift: Delayed Price Response or Risk Premium?", *Journal of Accounting Research* 27; for the Gordon growth model, Gordon, M. J. (1959), "Dividends, Earnings, and Stock Prices", *Review of Economics and Statistics* 41. The table figures are a hypothetical example computed by the Research Center with the formulas above.

> This material is provided for research and information purposes only and is not investment advice.
