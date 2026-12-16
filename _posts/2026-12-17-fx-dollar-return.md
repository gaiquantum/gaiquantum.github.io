---
layout: post
title: "[학술] 외국인은 코스피를 달러로 본다 — 주가와 환율이 함께 움직일 때의 수익률·변동성 분해"
date: 2026-12-17 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "리서치 센터"
title_en: "[Research] Foreign investors see the KOSPI in dollars — decomposing return and volatility when stocks and the currency move together"
title_ja: "[学術] 外国人はKOSPIをドルで見る — 株価と為替が連動するときのリターンとボラティリティの分解"
title_fr: "[Recherche] Les investisseurs étrangers voient le KOSPI en dollars — décomposer rendement et volatilité quand actions et devise évoluent ensemble"
---
외국인 투자자는 코스피 9거래일 연속 순매도를 이어 가고 있고, 원/달러 환율은 1,350원까지 올랐습니다. 달러로 투자하는 외국인에게는 주가 하락과 원화 약세가 **겹쳐서** 손실로 잡힙니다. 그 구조를 수식으로 정리합니다.

## 1. 달러 기준 수익률

원/달러 환율을 \\(S_t\\)(1달러당 원), 코스피를 \\(P_t\\)라고 하면 달러로 환산한 지수는 \\(P_t/S_t\\)입니다. 따라서 달러 기준 수익률은

$$1+r^{\$}=\frac{P_1/S_1}{P_0/S_0}=(1+r^{\text{KRW}})\cdot\frac{S_0}{S_1}$$

입니다. 로그수익률로 쓰면 깔끔하게 더하기·빼기로 나뉩니다.

$$\ln\frac{P_1/S_1}{P_0/S_0}=\underbrace{\ln\frac{P_1}{P_0}}_{\text{주가}}-\underbrace{\ln\frac{S_1}{S_0}}_{\text{환율 상승}=\text{원화 약세}}$$

## 2. 최근 4거래일 사례

12월 10일 종가에서 12월 16일 종가까지 계산하면 다음과 같습니다.

| 항목 | 12월 10일 | 12월 16일 | 변화 |
|---|---|---|---|
| 코스피 | 5,351.09 | 5,039.69 | −5.82% |
| 원/달러 | 1,321.2원 | 1,350.0원 | +2.18% (원화 가치 −2.13%) |
| 코스피 (달러 환산) | | | **−7.83%** |

원화 기준으로는 5.8% 손실이지만 달러 기준으로는 7.8% 손실입니다. 환율 변동이 손실을 약 2%포인트 키웠습니다.

## 3. 변동성 분해 — 상관관계가 핵심

로그수익률 \\(r^{\\$}=r_P-r_S\\)의 분산은

$$\sigma_{\$}^2=\sigma_P^2+\sigma_S^2-2\rho\,\sigma_P\sigma_S$$

입니다. 여기서 \\(\rho\\)는 주가 수익률과 환율 변화율의 상관계수입니다. 한국처럼 **주가가 떨어질 때 환율이 오르는**(원화 약세) 경향이 있으면 \\(\rho<0\\)이 되고, 마지막 항이 양수가 되어 달러 기준 변동성이 원화 기준보다 커집니다. 이번 주처럼 외국인 매도가 주가 하락과 원화 약세를 함께 부르면 이 효과가 그대로 나타납니다.

예를 들어 \\(\sigma_P=20\%\\), \\(\sigma_S=8\%\\), \\(\rho=-0.4\\)라고 가정하면

$$\sigma_{\$}=\sqrt{0.20^2+0.08^2+2(0.4)(0.20)(0.08)}=\sqrt{0.0592}\approx24.3\%$$

로, 원화 기준 20%보다 약 4%포인트 높아집니다. (수치는 설명을 위한 가정입니다.)

## 4. 환헤지와 그 비용

외국인은 선물환으로 환율 위험을 없앨 수 있습니다. 커버드 금리평가(CIP)에 따르면 \\(\tau\\)년 선물환율은

$$F=S_0\cdot\frac{1+i_{\text{KRW}}\tau}{1+i_{\text{USD}}\tau}$$

입니다. 헤지하면 수익률은 대략 \\(r^{\text{KRW}}+(i_{\text{USD}}-i_{\text{KRW}})\\)가 됩니다. 원화 금리가 달러 금리보다 낮으면 \\(F<S_0\\)이어서 헤지한 외국인은 금리차만큼 **헤지 이익**을 얻고, 높으면 **헤지 비용**을 치르게 됩니다. 미국 단기금리가 4%대(재무부 고시 3개월물 4.39%)인 지금은 이 금리차가 외국인의 헤지 여부와 수익률에 중요한 변수입니다.

## 5. 실무 포인트

- **외국인 수급은 달러 기준 성과로 판단해야 합니다.** 원화 기준으로 작은 조정도 달러 기준으로는 큰 손실일 수 있습니다.
- **환율과 주가의 상관관계는 위기 때 더 강해지는 경향**이 있어, 평소 추정한 \\(\rho\\)로 계산한 위험은 과소평가될 수 있습니다. 꼬리 위험은 [VaR·ES 글](/posts/2026-12-07-var-expected-shortfall.html)을, 누적 손실은 [낙폭 글](/posts/2026-12-15-drawdown-recovery.html)을 참고하세요.

**출처·자료:** 12월 10일 코스피·환율은 [뉴스핌](https://www.newspim.com/news/view/20261210001022), 12월 16일 수치는 [비즈니스코리아](https://www.businesskorea.co.kr/news/articleView.html?idxno=283936), 미국 3개월물 금리는 [미 재무부](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve)를 따랐습니다. 수익률과 변동성은 연구센터가 위 공식으로 계산했습니다.

> 본 자료는 연구 목적의 정보 제공 자료이며 투자 권유가 아닙니다.
