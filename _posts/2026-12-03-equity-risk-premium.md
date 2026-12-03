---
layout: post
title: "[학술] 금리 5% 시대의 주식 위험 프리미엄 — 고든 모형과 일드 갭"
date: 2026-12-03 12:00:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "리서치 센터"
title_en: "[Research] The equity risk premium in a 5% rate world — the Gordon model and the yield gap"
title_ja: "[学術] 金利5%時代の株式リスクプレミアム — ゴードンモデルとイールドギャップ"
title_fr: "[Recherche] La prime de risque actions à l’heure des taux à 5 % — modèle de Gordon et écart de rendement"
---
미 10년물 금리가 5%를 넘어서면서 "주식이 채권보다 여전히 매력적인가"라는 질문이 다시 나오고 있습니다. 이를 정량적으로 따져 보는 대표적인 도구가 **주식 위험 프리미엄(ERP)**입니다.

## 1. 고든 성장 모형에서의 기대수익률

배당이 일정한 속도 \\(g\\)로 성장한다고 하면 주가는

$$P_0=\frac{D_1}{r-g}\quad\Longrightarrow\quad r=\frac{D_1}{P_0}+g$$

로 쓸 수 있습니다. 즉 주식의 기대수익률 \\(r\\)은 배당수익률과 성장률의 합입니다.

## 2. 일드 갭(Yield Gap)과 ERP

이익수익률(PER의 역수)과 국채금리의 차이를 간단한 ERP 지표로 많이 씁니다.

$$\mathrm{ERP}_t \approx \frac{E_t}{P_t} - y^{(10)}_t$$

예를 들어 S&P 500의 PER이 25배라면 이익수익률은 4%이고, 10년물이 5.08%일 때 일드 갭은 약 **−1.1%p**가 됩니다. 일드 갭이 음수라는 것은 주식이 높은 이익 성장을 전제로 가격이 매겨져 있다는 뜻입니다.

## 3. 실질 기준으로 보정하기

명목 국채금리 대신 물가연동채(TIPS) 실질금리 \\(r^{\text{real}}\\)를 쓰면 인플레이션의 영향을 걸러낼 수 있습니다.

$$\mathrm{ERP}^{\text{real}}_t \approx \frac{E_t}{P_t} - r^{\text{real}}_t$$

## 4. AI로 ERP를 예측하는 방법

센터에서는 일드 갭, 신용스프레드, 변동성(VIX), 수익률곡선 기울기 등을 특성으로 하는 머신러닝 모형으로 향후 12개월 주식 초과수익률을 예측합니다.

$$\hat{R}^{e}_{t\rightarrow t+12}=f_\theta\big(\mathrm{ERP}_t,\;S^{10-2}_t,\;\mathrm{CS}_t,\;\mathrm{VIX}_t,\dots\big)$$

이 예측치는 [분석방법론](/methodology.html#allocation)의 블랙-리터만 모형에서 AI 전망 \\(Q_{\text{AI}}\\)로 쓰입니다.

> 본 자료는 연구 목적의 정보 제공 자료이며 투자 권유가 아닙니다.
