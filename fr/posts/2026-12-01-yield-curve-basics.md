---
layout: post
title: "[Savoir] Lire l’économie et la politique monétaire dans la courbe des taux — l’écart 2 ans-10 ans"
date: 2026-12-01 09:00:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-01-yield-curve-basics.html
---
La courbe des taux souverains relie les taux d’intérêt selon leur échéance. Son **niveau**, sa **pente** et sa **courbure** reflètent respectivement le niveau moyen des taux anticipé par le marché, les perspectives économiques et monétaires, et la prime de risque sur la partie intermédiaire.

## 1. L’hypothèse des anticipations et la prime de terme

Un taux long peut se voir comme la moyenne des taux courts futurs anticipés, augmentée d’une prime de terme.

$$y_t^{(n)} = \frac{1}{n}\sum_{i=0}^{n-1}\mathbb{E}_t\big[r_{t+i}\big] + \mathrm{TP}_t^{(n)}$$

- Quand les anticipations de hausse de la Fed s’accentuent, la partie courte (2 ans) monte la première.
- Quand le déficit budgétaire ou l’incertitude sur l’inflation augmentent, la partie longue (10 et 30 ans) monte via la prime de terme.

## 2. L’écart 2 ans–10 ans

$$S_t = y_t^{(10)} - y_t^{(2)}$$

- \\(S_t<0\\) (inversion) : interprété comme l’anticipation par le marché de futures baisses de taux, c’est-à-dire d’un ralentissement économique.
- Une hausse de \\(S_t\\) tirée par les taux longs (**pentification baissière**) signale une prime de terme plus élevée ; une hausse tirée par les taux courts (**aplatissement baissier**) signale des anticipations de resserrement plus fortes.

## 3. Résumer la courbe avec le modèle de Nelson-Siegel

$$y(\tau)=\beta_0+\beta_1\frac{1-e^{-\lambda\tau}}{\lambda\tau}+\beta_2\left(\frac{1-e^{-\lambda\tau}}{\lambda\tau}-e^{-\lambda\tau}\right)$$

\\(\beta_0,\beta_1,\beta_2\\) sont les facteurs de niveau, de pente et de courbure. Le Centre utilise les séries temporelles de ces trois facteurs comme variables macroéconomiques d’entrée de ses modèles d’allocation d’actifs par apprentissage automatique.

## 4. La courbe actuelle

Au 30 novembre, le 2 ans américain était à 4,74 % et le 10 ans à 4,93 %, soit un écart d’environ **+19 pb**. La courbe reste positive, mais les taux courts montent récemment plus vite : un mouvement d’aplatissement baissier.

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
