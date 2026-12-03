---
layout: post
title: "주간 리포팅을 시작합니다 — 리포트 구성과 발행 안내"
categories: [weekly]
tag: "안내"
section: /weekly.html
author: "리서치 센터"
summary: "매주 발행되는 글로벌 AIQUANTUM 금융연구센터 주간 리포트의 구성, 핵심 지표의 정의, 발행 일정을 안내합니다."
title_en: "Weekly reporting begins — report structure and publication guide"
title_ja: "週間レポートを開始します — レポートの構成と発行案内"
title_fr: "Lancement des rapports hebdomadaires — structure et calendrier de publication"
summary_en: "How the Global AIQUANTUM Financial Research Center weekly report is organized, how its key indicators are defined, and when it is published."
summary_ja: "毎週発行するグローバルAIQUANTUM金融研究センター週間レポートの構成、主要指標の定義、発行スケジュールをご案内します。"
summary_fr: "Structure du rapport hebdomadaire du Centre de recherche financière GLOBAL AIQUANTUM, définition de ses indicateurs clés et calendrier de publication."
---
글로벌 AIQUANTUM 금융연구센터는 매주 시장 동향과 AI 모델 시그널, 리스크 지표를 정리한 **주간 리포트**를 발행합니다. 이 글에서는 리포트의 구성과 주요 지표의 정의를 안내합니다.

## 1. 시장 요약

국내외 주요 주가지수, 국고채·미국채 금리, 원/달러 환율, 원자재 가격의 주간 변화를 정리합니다. 주간 수익률은 로그수익률로 계산합니다.

$$r_{w}=\ln\frac{P_{t}}{P_{t-5}}$$

## 2. AI 시그널

AI 종목선택 모델의 상·하위 종목군 성과와 정보계수(IC), 팩터별 주간 성과, 시장 국면(HMM) 확률을 보고합니다.

$$\mathrm{IC}_t=\rho_{\text{rank}}\big(\hat r_{\cdot,t+1},\,r_{\cdot,t+1}\big)$$

## 3. 리스크 대시보드

하이브리드 변동성 모형으로 추정한 99% VaR와 기대손실(ES), 신용 스프레드와 부도거리(DD) 변화를 점검합니다.

$$\mathrm{ES}_{\alpha}=\mathbb{E}\big[L \mid L \ge \mathrm{VaR}_{\alpha}\big]$$

## 4. 연구 노트

그 주에 진행한 방법론 연구, 백테스트 결과, AI 금융 아티팩트 사례를 짧게 소개합니다.

> 본 리포트는 연구 목적의 정보 제공 자료이며 특정 금융상품의 매매를 권유하지 않습니다.
