---
layout: post
title: "[학술] 금리 0.25%p 인상은 채권과 주식 가격을 얼마나 바꾸나 — 듀레이션·볼록성과 고든 성장모형"
date: 2026-12-09 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "리서치 센터"
title_en: "[Research] How much does a 0.25-point rate hike move bond and stock prices? — Duration, convexity and the Gordon growth model"
title_ja: "[学術] 0.25%ポイントの利上げは債券と株式の価格をどれだけ動かすか — デュレーション・コンベクシティとゴードン成長モデル"
title_fr: "[Recherche] De combien une hausse de 0,25 point fait-elle varier le prix des obligations et des actions ? — Duration, convexité et modèle de Gordon"
---
오늘 밤 FOMC는 정책금리를 0.25%p 올릴 것으로 예상됩니다. 금리가 오르면 채권과 주식 가격이 왜, 얼마나 움직이는지 **듀레이션**과 **고든 성장모형**으로 정리합니다.

## 1. 채권: 듀레이션과 볼록성

가격 \\(P(y)\\)인 채권의 수익률이 \\(\Delta y\\)만큼 변하면 테일러 전개로

$$\frac{\Delta P}{P}\approx -D_{\mathrm{mod}}\,\Delta y+\tfrac12\,C\,(\Delta y)^2,\qquad D_{\mathrm{mod}}=\frac{D_{\mathrm{Mac}}}{1+y/m}$$

입니다. \\(D_{\mathrm{Mac}}\\)은 현금흐름 시점을 현재가치로 가중평균한 맥컬리 듀레이션, \\(m\\)은 연간 이자 지급 횟수, \\(C=\frac{1}{P}\frac{\partial^2P}{\partial y^2}\\)는 볼록성입니다.

**예시**: 12월 8일 10년물 금리 5.01%와 같은 쿠폰(반기 지급)의 10년 만기 채권을 액면가에 산 경우를 계산하면 다음과 같습니다.

| 항목 | 값 |
|---|---|
| 맥컬리 듀레이션 | 7.99년 |
| 수정 듀레이션 | 7.79 |
| 볼록성 | 73.6 |

| 수익률 변화 | 듀레이션만 | 듀레이션+볼록성 | 정확한 재계산 |
|---|---|---|---|
| +0.25%p | −1.95% | −1.92% | −1.92% |
| +1.00%p | −7.79% | −7.42% | −7.44% |

작은 변화에서는 듀레이션만으로 충분하지만, 금리가 크게 움직일수록 볼록성 보정이 중요해집니다. 다만 정책금리 인상이 장기금리를 같은 폭으로 올리지는 않습니다. 12월 8일에도 2년물은 4bp 올랐지만 10년물은 그대로였습니다.

## 2. 주식: 고든 성장모형

다음 해 배당 \\(D_1\\)이 매년 \\(g\\)씩 영원히 늘고, 할인율이 \\(r\\)이면

$$P_0=\frac{D_1}{r-g},\qquad \frac{\partial P_0/\partial r}{P_0}=-\frac{1}{r-g}$$

입니다. 즉 주식의 "듀레이션"은 \\(1/(r-g)\\)이며, \\(r-g\\)가 작을수록(성장주일수록) 금리에 민감합니다. 할인율이 0.25%p 오르고 성장률은 그대로일 때:

| \\(r-g\\) | 주식 듀레이션 \\(1/(r-g)\\) | 가격 변화 (정확) |
|---|---|---|
| 3% | 33.3 | −7.69% |
| 4% | 25.0 | −5.88% |
| 5% | 20.0 | −4.76% |

같은 0.25%p라도 10년 채권(−1.9%)보다 주식 가격이 훨씬 크게 반응할 수 있다는 뜻입니다.

## 3. 실무 포인트

- **이미 반영된 인상은 가격을 크게 바꾸지 않습니다.** 위 계산은 예상하지 못한 할인율 변화에 대한 것입니다. 시장이 95% 확률로 인상을 반영하고 있다면 실제 충격은 점도표와 향후 경로에서 나옵니다.
- 할인율 \\(r\\)은 무위험금리와 주식위험프리미엄(ERP)의 합입니다. 금리가 올라도 ERP가 줄면 주가는 버틸 수 있습니다([주식위험프리미엄 글](/posts/2026-12-03-equity-risk-premium.html) 참고).
- 금리 인상이 경기 둔화 기대를 낳으면 \\(g\\)도 함께 내려 \\(r-g\\)가 더 커지는 이중 효과가 생깁니다. 단기·장기 금리가 다르게 움직이는 이유는 [수익률곡선 글](/posts/2026-12-01-yield-curve-basics.html)에 정리했습니다.

**출처·자료:** 예시 금리는 [미 재무부 국채금리](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve)(12월 8일), FOMC 예상은 [Vistap Global](https://vistapglobal.com/wall-street-closes-higher-as-tech-rebounds-ahead-of-wednesdays-fed-decision-daily-market-summary-for-tuesday-december-8-2026-amzn-ant-bug-eprx-gs-googl-modd-nvda-okta-panw-sail-ser/). 표의 수치는 연구센터가 위 공식으로 직접 계산했습니다.

> 본 자료는 연구 목적의 정보 제공 자료이며 투자 권유가 아닙니다.
