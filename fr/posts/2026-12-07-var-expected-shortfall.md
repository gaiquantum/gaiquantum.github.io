---
layout: post
title: "[Recherche] Une chute de 5 % en un jour est-elle si rare ? — VaR, expected shortfall et queues épaisses"
date: 2026-12-07 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-07-var-expected-shortfall.html
---
Le 4 décembre, le KOSPI a perdu 5,01 % en une seule séance. Une telle baisse est-elle rare, et comment ce risque se mesure-t-il ? Voici une synthèse avec la **VaR (Value at Risk)** et l’**expected shortfall (ES)**.

## 1. Définitions

Pour une perte journalière \\(L\\) au niveau de confiance \\(\alpha\\) (par ex. 99 %) :

$$\mathrm{VaR}_\alpha=\inf\{\ell: P(L\le \ell)\ge\alpha\},\qquad \mathrm{ES}_\alpha=\mathbb E\big[L\,\big|\,L\ge \mathrm{VaR}_\alpha\big]$$

La VaR est le seuil « 99 jours sur 100, on perd moins que cela » ; l’ES répond à « les mauvais jours au-delà de ce seuil, combien perd-on en moyenne ». La norme de risque de marché de Bâle III (FRTB) utilise l’ES à 97,5 %.

## 2. Hypothèse de loi normale

Si les rendements journaliers suivent une loi normale de moyenne 0 et de volatilité \\(\sigma\\) :

$$\mathrm{VaR}_\alpha=\sigma z_\alpha,\qquad \mathrm{ES}_\alpha=\sigma\,\frac{\varphi(z_\alpha)}{1-\alpha}$$

Avec une volatilité journalière \\(\sigma=1{,}5\,\%\\) (environ 24 % par an) :

| Niveau de confiance | VaR | ES |
|---|---|---|
| 95 % | 2,47 % | 3,09 % |
| 99 % | 3,49 % | 4,00 % |

Une baisse de 5 % représente \\(5/1{,}5=3{,}33\,\sigma\\). Sous la loi normale, sa probabilité est \\(N(-3{,}33)\approx0{,}043\,\%\\) : **environ une fois tous les 2 330 jours de bourse (9 ans)**.

## 3. Queues épaisses — la loi de Student

Les rendements réels ont des queues plus épaisses que la loi normale. Avec une loi de Student à 4 degrés de liberté et la même volatilité (1,5 %) :

| Niveau de confiance | VaR | ES |
|---|---|---|
| 95 % | 2,26 % | 3,40 % |
| 99 % | 3,97 % | 5,54 % |

La probabilité d’une baisse de 5 % ou plus passe à environ 0,46 %, soit **environ une fois tous les 217 jours de bourse (10 mois)** : plus de dix fois plus souvent que sous la loi normale. La VaR à 95 % diminue même légèrement ; le risque de queue apparaît dans les mesures qui regardent à l’intérieur de la queue, comme l’ES à 99 %. C’est pourquoi la réglementation est passée de la VaR à l’ES.

## 4. Points pratiques

- **L’ES est sous-additive** : regrouper des portefeuilles n’augmente pas le risque (effet de diversification). La VaR peut ne pas l’être.
- Les événements de queue sont rares dans un échantillon, si bien que leurs estimations par Monte-Carlo sont bruitées. Les techniques de réduction de variance comme l’**échantillonnage préférentiel**, qui tire davantage de scénarios dans la zone de perte, sont efficaces ; voir l’exemple à l’[étape 12 du modèle de recherche ELS](/fr/models/structured-els.html).
- La volatilité augmente dans les marchés baissiers (GARCH, volatilité stochastique) : une VaR calculée avec un \\(\sigma\\) fixe tend à sous-estimer le risque juste avant une crise.

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
