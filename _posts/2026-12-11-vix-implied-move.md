---
layout: post
title: "[학술] VIX 26은 무슨 뜻인가 — 내재변동성으로 읽는 하루·한 달 예상 변동폭"
date: 2026-12-11 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "리서치 센터"
title_en: "[Research] What does a VIX of 26 mean? — Reading expected daily and monthly moves from implied volatility"
title_ja: "[学術] VIX26は何を意味するか — インプライド・ボラティリティで読む1日・1カ月の想定変動幅"
title_fr: "[Recherche] Que signifie un VIX à 26 ? — Lire les variations attendues sur un jour et un mois grâce à la volatilité implicite"
---
12월 10일 S&P 500이 2.91% 떨어지는 동안 변동성지수(VIX)는 20.73에서 **26.23**으로 26.5% 뛰었습니다. VIX가 무엇을 재는지, 그리고 이 숫자를 "앞으로 얼마나 움직일 수 있나"로 바꾸는 방법을 정리합니다.

## 1. VIX의 정의

VIX는 S&P 500 옵션 가격에 담긴 **향후 30일 기대 변동성**(연율, %)입니다. CBOE는 특정 가격결정 모형에 기대지 않고, 여러 행사가격의 외가격 옵션 가격을 가중합해 분산을 계산합니다.

$$\sigma^2=\frac{2}{T}\sum_i\frac{\Delta K_i}{K_i^2}\,e^{RT}\,Q(K_i)-\frac{1}{T}\left(\frac{F}{K_0}-1\right)^2,\qquad \mathrm{VIX}=100\,\sigma$$

- \\(Q(K_i)\\): 행사가격 \\(K_i\\)의 외가격 옵션 가격(매수·매도 호가 중간값)
- \\(\Delta K_i\\): 인접 행사가격 간격, \\(F\\): 지수 선도가격, \\(K_0\\): \\(F\\) 바로 아래 행사가격
- \\(T\\): 만기까지 연 단위 시간, \\(R\\): 무위험금리. 만기가 다른 두 옵션 묶음을 보간해 정확히 30일로 맞춥니다.

이 식은 **분산 스왑의 공정가격**과 같은 구조입니다. 즉 \\(\mathrm{VIX}^2\\)은 향후 30일 실현분산을 옵션시장이 얼마로 보느냐를 나타냅니다.

## 2. 연율 변동성을 기간 변동폭으로 바꾸기

수익률이 대략 정규분포이고 날짜마다 독립이라고 보면, 기간 \\(h\\)(년)의 1표준편차 변동폭은

$$\sigma_h=\frac{\mathrm{VIX}}{100}\sqrt{h}$$

입니다. 거래일 기준으로 하루는 \\(h=1/252\\), 한 달(30 달력일)은 \\(h=30/365\\)를 씁니다.

| VIX | 하루 1σ (\\(\sqrt{1/252}\\)) | 30일 1σ (\\(\sqrt{30/365}\\)) |
|---|---|---|
| 20.73 (12월 9일) | ±1.31% | ±5.94% |
| **26.23 (12월 10일)** | **±1.65%** | **±7.52%** |

정규분포라면 약 68% 확률로 이 범위 안에서 움직인다는 뜻입니다. VIX 26은 "향후 한 달 동안 S&P 500이 ±7.5% 안팎에서 움직일 것"으로 옵션시장이 보고 있다는 의미입니다.

## 3. 어제 하락은 몇 σ였나

12월 9일 VIX 20.73이 말해 준 하루 1σ는 1.31%였습니다. 12월 10일 하락폭 2.91%는

$$z=\frac{2.91\%}{1.31\%}\approx2.2\sigma$$

입니다. 정규분포에서 양쪽으로 이보다 큰 움직임의 확률은 약 2.6%, 대략 한 달 반(약 39거래일)에 한 번꼴입니다. 실제 주가 수익률은 꼬리가 두꺼워 이런 날이 이보다 자주 나옵니다([VaR와 기대손실 글](/posts/2026-12-07-var-expected-shortfall.html) 참고).

## 4. 실무 포인트

- **VIX는 대체로 실현변동성보다 높습니다.** 둘의 차이(\\(\mathrm{VIX}^2-\sigma^2_{\text{실현}}\\))를 **분산 위험 프리미엄**이라고 부르며, 투자자가 하락 위험을 피하려고 옵션에 웃돈을 내기 때문에 생깁니다.
- **VIX와 주가는 반대로 움직이는 경향이 강합니다.** 주가가 떨어질 때 변동성이 커지는 비대칭(레버리지 효과)이 있어, VIX 급등은 대개 주가 급락과 함께 나타납니다.
- **VIX는 예측이 아니라 가격입니다.** "시장이 위험을 얼마에 사고팔고 있는가"를 보여 줄 뿐, 방향을 알려 주지는 않습니다. 실제 데이터로 VIX를 주식 초과수익률 예측에 써 본 결과는 [이번 주 주간 리포트](/posts/2026-12-11-weekly-erp-black-litterman-real-data.html)에 정리했습니다.

**출처·자료:** VIX 종가는 [Vistap Global](https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/)(12월 10일 26.23, +5.50), 계산식은 [CBOE VIX 백서](https://cdn.cboe.com/api/global/us_indices/governance/VIX_Methodology.pdf)를 따랐습니다. 표의 수치는 연구센터가 위 공식으로 계산했습니다.

> 본 자료는 연구 목적의 정보 제공 자료이며 투자 권유가 아닙니다.
