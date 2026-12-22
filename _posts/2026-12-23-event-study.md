---
layout: post
title: "[학술] 정책 뉴스의 충격을 어떻게 재는가 — 사건연구(이벤트 스터디)와 초과수익률·누적초과수익률(CAR)"
date: 2026-12-23 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "리서치 센터"
title_en: "[Research] How to measure the shock of policy news — event studies, abnormal returns and cumulative abnormal returns (CAR)"
title_ja: "[学術] 政策ニュースの衝撃をどう測るか — イベントスタディと超過リターン・累積超過リターン（CAR）"
title_fr: "[Recherche] Comment mesurer le choc d’une nouvelle politique — études d’événements, rendements anormaux et rendements anormaux cumulés (CAR)"
---
어제(현지 22일) 미 의회가 대중 AI 반도체 수출통제 법안을 통과시키자 엔비디아는 4.6%, 케이던스는 13.9% 내렸습니다. 그런데 같은 날 S&P 500도 0.42% 내렸습니다. 주가 하락 가운데 **얼마가 이 뉴스 때문인지**를 재는 표준 도구가 사건연구(event study)입니다.

## 1. 시장모형과 초과수익률

먼저 사건과 무관한 기간(추정 구간)의 데이터로 종목 \\(i\\)와 시장 \\(m\\)의 관계를 추정합니다.

$$R_{i,t}=\alpha_i+\beta_i R_{m,t}+\varepsilon_{i,t}$$

사건일의 **초과수익률(abnormal return)**은 실제 수익률에서 시장모형이 예측한 '정상' 수익률을 뺀 값입니다.

$$AR_{i,t}=R_{i,t}-\left(\hat\alpha_i+\hat\beta_i R_{m,t}\right)$$

뉴스가 하루에 다 반영되지 않을 수 있으므로 사건 창 \\([\tau_1,\tau_2]\\) 동안 더한 **누적초과수익률**을 봅니다.

$$CAR_i(\tau_1,\tau_2)=\sum_{t=\tau_1}^{\tau_2}AR_{i,t}$$

## 2. 통계적 유의성

초과수익률이 우연인지 판단하려면 추정 구간 잔차의 표준편차 \\(\hat\sigma_{\varepsilon,i}\\)와 비교합니다. 창의 길이를 \\(L=\tau_2-\tau_1+1\\)이라 하면

$$t_i=\frac{CAR_i(\tau_1,\tau_2)}{\hat\sigma_{\varepsilon,i}\sqrt{L}}$$

이고, 대략 \\(\lvert t\rvert >1.96\\)이면 5% 수준에서 유의하다고 봅니다. 같은 사건을 겪은 \\(N\\)개 종목을 묶으면 평균 \\(\overline{CAR}=\frac{1}{N}\sum_i CAR_i\\)로 잡음을 줄일 수 있습니다.

## 3. 가상 예시 — 어제 수익률로 계산

실제 수익률은 어제 종가 기준이고, \\(\hat\alpha=0\\)과 아래의 \\(\hat\beta\\), \\(\hat\sigma_\varepsilon\\)는 **설명을 위해 가정한 값**입니다(실제 추정치가 아닙니다). 미국 종목의 시장수익률은 S&P 500(−0.42%), 한국 종목은 코스피(−2.21%)입니다.

| 종목 | 실제 수익률 | 가정 \\(\hat\beta\\) | 정상 수익률 | 초과수익률 | 가정 \\(\hat\sigma_\varepsilon\\) | \\(t\\) |
|---|---|---|---|---|---|---|
| 엔비디아 | −4.60% | 1.8 | −0.76% | −3.84% | 2.5% | −1.54 |
| 케이던스 | −13.90% | 1.3 | −0.55% | −13.35% | 2.0% | −6.68 |
| SK하이닉스 | −5.21% | 1.4 | −3.09% | −2.12% | 2.5% | −0.85 |
| 삼성전자 | −3.61% | 1.1 | −2.43% | −1.18% | 1.8% | −0.66 |

엔비디아의 초과수익률 −3.84%는 커 보이지만, 평소 변동성이 크다고 가정하면 하루치로는 \\(\lvert t\rvert <1.96\\)이어서 통계적으로 뚜렷하지 않습니다. 반면 케이던스는 평소보다 훨씬 큰 충격입니다. SK하이닉스의 −5.21% 중 상당 부분은 코스피 전체 하락(시장 요인)으로 설명되고, 고유 충격은 −2.12%에 그칩니다.

## 4. 실무 포인트

- **사건일을 정확히 잡아야 합니다.** 미국 뉴스는 한국 시장에 다음 거래일에 반영되므로, 한국 종목은 창을 하루 뒤로 넓혀야 합니다.
- **추정 구간에 다른 큰 사건이 섞이지 않게** 해야 \\(\hat\beta\\)와 \\(\hat\sigma_\varepsilon\\)가 오염되지 않습니다.
- 같은 날 여러 종목이 함께 충격을 받으면 잔차끼리 상관되어 \\(\overline{CAR}\\)의 표준오차가 과소평가됩니다. 이때는 업종 포트폴리오로 묶어 검정하는 편이 안전합니다.
- 어제처럼 동일가중 지수(−0.1%)와 시가총액가중 지수(−0.42%)의 차이가 크다면, 충격이 소수 대형 업종에 집중됐다는 신호입니다. 관련 내용은 [어닝 서프라이즈 글](/posts/2026-12-21-earnings-expectations.html)도 참고하세요.

**출처·자료:** 미국 종목·지수 수익률은 [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026), 한국 종목·코스피 수익률은 [뉴스핌](https://www.newspim.com/news/view/20261222000968)을 따랐습니다. 방법론은 MacKinlay, A. C. (1997), "Event Studies in Economics and Finance", *Journal of Economic Literature* 35(1)과 Fama, E. F., L. Fisher, M. C. Jensen and R. Roll (1969), "The Adjustment of Stock Prices to New Information", *International Economic Review* 10(1)을 참고했습니다. 표의 \\(\hat\beta\\), \\(\hat\sigma_\varepsilon\\)는 가정값이며 계산은 연구센터가 했습니다.

> 본 자료는 연구 목적의 정보 제공 자료이며 투자 권유가 아닙니다.
