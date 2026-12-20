---
layout: post
title: "[학술] 주가는 실적이 아니라 기대의 변화에 반응한다 — 어닝 서프라이즈(SUE)와 성장률 수정의 가격 효과"
date: 2026-12-21 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "리서치 센터"
title_en: "[Research] Prices react to changes in expectations, not to earnings — earnings surprises (SUE) and the price effect of growth revisions"
title_ja: "[学術] 株価は業績ではなく期待の変化に反応する — 決算サプライズ（SUE）と成長率修正の価格効果"
title_fr: "[Recherche] Les cours réagissent aux changements d’anticipations, pas aux résultats — surprises de résultats (SUE) et effet prix des révisions de croissance"
---
지난 금요일 마이크론은 **사상 최대 분기 매출(636.1억 달러)**을 발표하고도 주가가 **6.2%** 내렸습니다. 다음 분기 매출 가이던스 680억 달러는 중간값 기준 성장률이 6.9%로, 직전 분기의 17.3%보다 크게 낮았기 때문입니다(The Company Chronicle). 좋은 실적에 주가가 떨어지는 현상을 두 가지 도구로 설명합니다.

## 1. 표준화 예상외이익(SUE)

시장이 반응하는 것은 실적의 **수준**이 아니라 **예상과의 차이**입니다. 이를 표준화한 지표가 SUE(Standardized Unexpected Earnings)입니다.

$$\text{SUE}_{i,t}=\frac{E_{i,t}-\mathbb{E}_{t-1}\!\left[E_{i,t}\right]}{\sigma_i}$$

여기서 \\(E_{i,t}\\)는 기업 \\(i\\)의 \\(t\\)분기 실제 이익, \\(\mathbb{E}\_{t-1}[E\_{i,t}]\\)는 발표 직전의 컨센서스, \\(\sigma_i\\)는 과거 예상외이익의 표준편차입니다. 사상 최대 실적이라도 컨센서스가 더 높았다면 SUE는 음수가 됩니다.

Bernard와 Thomas(1989)는 SUE 상위 종목이 발표 후에도 수개월 동안 초과수익을 내고, 하위 종목은 반대로 움직이는 **실적 발표 후 표류(PEAD)** 현상을 보고했습니다. 시장이 새 정보를 한 번에 반영하지 못한다는 뜻입니다.

## 2. 성장률 수정이 가격에 미치는 효과

마이크론의 경우 이번 분기 실적보다 **다음 분기 성장률**이 문제였습니다. 고든 성장모형으로 그 민감도를 볼 수 있습니다.

$$P_0=\frac{D_1}{r-g}$$

\\(r\\)은 요구수익률, \\(g\\)는 장기 성장률입니다. \\(D_1\\)이 그대로일 때 성장률이 \\(g_0\\)에서 \\(g_1\\)으로 수정되면

$$\frac{P_1}{P_0}=\frac{r-g_0}{r-g_1},\qquad \frac{\partial \ln P_0}{\partial g}=\frac{1}{r-g}$$

입니다. \\(1/(r-g)\\)는 주식의 **듀레이션**과 같은 역할을 합니다. \\(r-g\\)가 작을수록, 즉 성장 기대가 높은 주식일수록 같은 크기의 성장률 수정에도 주가가 크게 움직입니다.

## 3. 가상 예시

요구수익률 \\(r=10\%\\)를 가정하고 성장률을 0.5%포인트 낮추면 다음과 같습니다. 아래 수치는 개념 설명을 위한 가상 예시이며 특정 기업의 추정치가 아닙니다.

| 성장 기대 | \\(g_0\\) | \\(g_1\\) | \\(r-g_0\\) | \\(r-g_1\\) | 주가 변화 |
|---|---|---|---|---|---|
| 저성장 | 3.0% | 2.5% | 7.0% | 7.5% | −6.7% |
| 중간 | 6.0% | 5.5% | 4.0% | 4.5% | −11.1% |
| 고성장 | 8.0% | 7.5% | 2.0% | 2.5% | −20.0% |

같은 0.5%포인트 하향이라도 고성장 기대 주식은 저성장 주식보다 세 배 가까이 크게 하락합니다. 기대가 높은 AI·반도체 종목이 가이던스에 민감한 이유입니다.

## 4. 실무 포인트

- **실적 발표는 컨센서스 대비로 읽어야 합니다.** 사상 최대 실적이라는 표현만으로는 주가 방향을 알 수 없습니다.
- **가이던스와 성장률 수정이 이번 분기 숫자보다 중요할 때가 많습니다.** 특히 \\(r-g\\)가 작은 고평가 성장주에서 그렇습니다.
- **금리도 같은 식에 들어갑니다.** 요구수익률 \\(r\\)이 오르면 \\(r-g\\)가 커져 주가가 내립니다. 지난주 미 2년물 금리 급등이 성장주에 부담이 되는 경로입니다.
- 꼬리 위험은 [VaR·ES 글](/posts/2026-12-07-var-expected-shortfall.html)을, 누적 손실은 [낙폭 글](/posts/2026-12-15-drawdown-recovery.html)을 참고하세요.

**출처·자료:** 마이크론 실적·가이던스·주가는 [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026)을 따랐습니다. SUE와 PEAD는 Bernard, V. L. and J. K. Thomas (1989), "Post-Earnings-Announcement Drift: Delayed Price Response or Risk Premium?", *Journal of Accounting Research* 27, 고든 성장모형은 Gordon, M. J. (1959), "Dividends, Earnings, and Stock Prices", *Review of Economics and Statistics* 41을 참고했습니다. 표의 수치는 연구센터가 위 공식으로 계산한 가상 예시입니다.

> 본 자료는 연구 목적의 정보 제공 자료이며 투자 권유가 아닙니다.
