---
layout: post
title: "[Recherche] La prime de risque actions à l’heure des taux à 5 % — modèle de Gordon et écart de rendement"
date: 2026-12-03 12:00:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-03-equity-risk-premium.html
---
Avec un taux américain à 10 ans au-dessus de 5 %, la question « les actions restent-elles plus attractives que les obligations ? » revient. L’outil de référence pour y répondre de façon quantitative est la **prime de risque actions (ERP)**.

## 1. Le rendement attendu dans le modèle de croissance de Gordon

Si les dividendes croissent à un rythme constant \\(g\\), le prix de l’action s’écrit

$$P_0=\frac{D_1}{r-g}\quad\Longrightarrow\quad r=\frac{D_1}{P_0}+g$$

Autrement dit, le rendement attendu des actions \\(r\\) est la somme du rendement du dividende et du taux de croissance.

## 2. L’écart de rendement (yield gap) et l’ERP

L’écart entre le rendement bénéficiaire (l’inverse du PER) et le taux souverain est souvent utilisé comme indicateur simple de l’ERP.

$$\mathrm{ERP}_t \approx \frac{E_t}{P_t} - y^{(10)}_t$$

Par exemple, si le S&P 500 se traite à 25 fois les bénéfices, le rendement bénéficiaire est de 4 % ; avec un 10 ans à 5,08 %, l’écart est d’environ **−1,1 point**. Un écart négatif signifie que les actions sont valorisées sur l’hypothèse d’une forte croissance des bénéfices.

## 3. Raisonner en termes réels

En remplaçant le taux nominal par le taux réel des obligations indexées sur l’inflation (TIPS) \\(r^{\text{real}}\\), on neutralise l’effet de l’inflation.

$$\mathrm{ERP}^{\text{real}}_t \approx \frac{E_t}{P_t} - r^{\text{real}}_t$$

## 4. Prévoir l’ERP avec l’IA

Le Centre prévoit le rendement excédentaire des actions à 12 mois avec des modèles d’apprentissage automatique dont les variables incluent l’écart de rendement, les spreads de crédit, la volatilité (VIX) et la pente de la courbe des taux.

$$\hat{R}^{e}_{t\rightarrow t+12}=f_\theta\big(\mathrm{ERP}_t,\;S^{10-2}_t,\;\mathrm{CS}_t,\;\mathrm{VIX}_t,\dots\big)$$

Cette prévision sert de vue IA \\(Q_{\text{AI}}\\) dans le modèle de Black-Litterman décrit dans notre [méthodologie](/fr/methodology.html#allocation).

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
