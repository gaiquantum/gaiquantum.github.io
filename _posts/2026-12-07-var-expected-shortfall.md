---
layout: post
title: "[학술] 하루 5% 급락은 얼마나 드문가 — VaR와 기대손실(ES), 그리고 두꺼운 꼬리"
date: 2026-12-07 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "리서치 센터"
title_en: "[Research] How rare is a 5% one-day drop? — VaR, expected shortfall and fat tails"
title_ja: "[学術] 1日5%の急落はどれほど珍しいか — VaRと期待ショートフォール（ES）、そして厚い裾"
title_fr: "[Recherche] Une chute de 5 % en un jour est-elle si rare ? — VaR, expected shortfall et queues épaisses"
---
12월 4일 코스피는 하루에 5.01% 떨어졌습니다. 이런 하락이 얼마나 드문 일인지, 그리고 위험을 어떻게 숫자로 관리하는지 **VaR(Value at Risk)**와 **기대손실(ES, Expected Shortfall)**로 정리합니다.

## 1. 정의

신뢰수준 \\(\alpha\\)(예: 99%)에서 하루 손실 \\(L\\)에 대해

$$\mathrm{VaR}_\alpha=\inf\{\ell: P(L\le \ell)\ge\alpha\},\qquad \mathrm{ES}_\alpha=\mathbb E\big[L\,\big|\,L\ge \mathrm{VaR}_\alpha\big]$$

VaR는 "100일 중 99일은 이보다 덜 잃는다"는 경계이고, ES는 "그 경계를 넘는 나쁜 날에 평균적으로 얼마나 잃는가"입니다. 바젤 III의 시장위험 기준(FRTB)은 97.5% ES를 씁니다.

## 2. 정규분포 가정

일간 수익률이 평균 0, 변동성 \\(\sigma\\)인 정규분포라면

$$\mathrm{VaR}_\alpha=\sigma z_\alpha,\qquad \mathrm{ES}_\alpha=\sigma\,\frac{\varphi(z_\alpha)}{1-\alpha}$$

일간 변동성 \\(\sigma=1.5\%\\)(연 약 24%)로 계산하면 다음과 같습니다.

| 신뢰수준 | VaR | ES |
|---|---|---|
| 95% | 2.47% | 3.09% |
| 99% | 3.49% | 4.00% |

5% 하락은 \\(5/1.5=3.33\sigma\\)입니다. 정규분포에서 그 확률은 \\(N(-3.33)\approx0.043\%\\)로, **약 2,330거래일(9년)에 한 번**입니다.

## 3. 두꺼운 꼬리 — t 분포

실제 수익률은 정규분포보다 꼬리가 두껍습니다. 같은 변동성(1.5%)을 갖는 자유도 4의 t 분포로 바꾸면

| 신뢰수준 | VaR | ES |
|---|---|---|
| 95% | 2.26% | 3.40% |
| 99% | 3.97% | 5.54% |

5% 이상 하락 확률은 약 0.46%로 **약 217거래일(10개월)에 한 번**이 됩니다. 정규분포보다 10배 이상 자주 일어납니다. 95% VaR는 오히려 조금 작아지는데, 꼬리 위험은 99% ES처럼 꼬리 안쪽을 보는 지표에서 드러납니다. 이것이 규제가 VaR 대신 ES로 옮겨 간 이유입니다.

## 4. 실무 포인트

- **ES는 하위가법성(subadditivity)을 만족**해 포트폴리오를 합쳤을 때 위험이 커지지 않는다는 성질(분산효과)을 보장합니다. VaR는 그렇지 않을 수 있습니다.
- 꼬리 사건은 표본이 적어 몬테카를로로 추정할 때 오차가 큽니다. **중요도 샘플링**처럼 손실 영역을 더 많이 뽑는 분산감소 기법이 효과적입니다. 예시는 [ELS 연구모형 12단계](/models/structured-els.html)에 있습니다.
- 변동성은 하락장에서 커지므로(GARCH, 확률변동성), 고정된 \\(\sigma\\)로 계산한 VaR는 위기 직전에 위험을 과소평가하기 쉽습니다.

> 본 자료는 연구 목적의 정보 제공 자료이며 투자 권유가 아닙니다.
