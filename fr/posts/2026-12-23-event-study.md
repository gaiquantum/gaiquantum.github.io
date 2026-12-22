---
layout: post
title: "[Recherche] Comment mesurer le choc d’une nouvelle politique — études d’événements, rendements anormaux et rendements anormaux cumulés (CAR)"
date: 2026-12-23 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-23-event-study.html
---
Hier (le 22, heure américaine), quand le Congrès a adopté un projet de loi limitant les exportations de puces d’IA vers la Chine, Nvidia a perdu 4,6 % et Cadence 13,9 %. Mais le S&P 500 a aussi reculé de 0,42 % ce jour-là. L’outil de référence pour mesurer **quelle part de la baisse est due à la nouvelle** est l’étude d’événement (event study).

## 1. Le modèle de marché et les rendements anormaux

On estime d’abord la relation entre le titre \\(i\\) et le marché \\(m\\) à partir de données d’une période sans lien avec l’événement (la fenêtre d’estimation).

$$R_{i,t}=\alpha_i+\beta_i R_{m,t}+\varepsilon_{i,t}$$

Le **rendement anormal** le jour de l’événement est le rendement effectif moins le rendement « normal » prédit par le modèle de marché.

$$AR_{i,t}=R_{i,t}-\left(\hat\alpha_i+\hat\beta_i R_{m,t}\right)$$

Comme une nouvelle peut ne pas être intégrée en un jour, on additionne sur une fenêtre d’événement \\([\tau_1,\tau_2]\\) pour obtenir le **rendement anormal cumulé**.

$$CAR_i(\tau_1,\tau_2)=\sum_{t=\tau_1}^{\tau_2}AR_{i,t}$$

## 2. Significativité statistique

Pour juger si un rendement anormal relève du hasard, on le compare à l’écart type des résidus de la fenêtre d’estimation, \\(\hat\sigma_{\varepsilon,i}\\). Avec une fenêtre de longueur \\(L=\tau_2-\tau_1+1\\),

$$t_i=\frac{CAR_i(\tau_1,\tau_2)}{\hat\sigma_{\varepsilon,i}\sqrt{L}}$$

et, en gros, \\(\lvert t\rvert >1{,}96\\) est significatif au seuil de 5 %. Regrouper \\(N\\) titres touchés par le même événement et utiliser la moyenne \\(\overline{CAR}=\frac{1}{N}\sum_i CAR_i\\) réduit le bruit.

## 3. Un exemple hypothétique — avec les rendements d’hier

Les rendements effectifs reposent sur les clôtures d’hier ; \\(\hat\alpha=0\\) ainsi que les \\(\hat\beta\\) et \\(\hat\sigma_\varepsilon\\) ci-dessous sont **supposés à titre d’illustration** (il ne s’agit pas d’estimations réelles). Le rendement de marché est le S&P 500 (−0,42 %) pour les titres américains et le KOSPI (−2,21 %) pour les titres coréens.

| Titre | Rendement effectif | \\(\hat\beta\\) supposé | Rendement normal | Rendement anormal | \\(\hat\sigma_\varepsilon\\) supposé | \\(t\\) |
|---|---|---|---|---|---|---|
| Nvidia | −4,60 % | 1,8 | −0,76 % | −3,84 % | 2,5 % | −1,54 |
| Cadence | −13,90 % | 1,3 | −0,55 % | −13,35 % | 2,0 % | −6,68 |
| SK hynix | −5,21 % | 1,4 | −3,09 % | −2,12 % | 2,5 % | −0,85 |
| Samsung Electronics | −3,61 % | 1,1 | −2,43 % | −1,18 % | 1,8 % | −0,66 |

Le rendement anormal de Nvidia (−3,84 %) paraît important, mais si sa volatilité habituelle est élevée, une seule journée donne \\(\lvert t\rvert <1{,}96\\) et n’est pas statistiquement nette. Cadence, en revanche, a subi un choc bien plus fort que d’habitude. Une grande partie des −5,21 % de SK hynix s’explique par la baisse générale du KOSPI (le facteur de marché), ne laissant qu’un choc spécifique de −2,12 %.

## 4. Points pratiques

- **Fixez correctement la date de l’événement.** Les nouvelles américaines atteignent le marché coréen à la séance suivante ; pour les titres coréens, la fenêtre doit donc s’étendre d’un jour plus tard.
- **Écartez de la fenêtre d’estimation les autres événements majeurs** afin de ne pas contaminer \\(\hat\beta\\) et \\(\hat\sigma_\varepsilon\\).
- Quand de nombreux titres sont touchés le même jour, leurs résidus sont corrélés et l’erreur type de \\(\overline{CAR}\\) est sous-estimée. Tester un portefeuille sectoriel est alors plus sûr.
- Un grand écart entre l’indice équipondéré (−0,1 %) et l’indice pondéré par la capitalisation (−0,42 %), comme hier, signale un choc concentré sur quelques grands secteurs. Voir aussi la [note sur les surprises de résultats](/fr/posts/2026-12-21-earnings-expectations.html).

**Sources et données :** les rendements des titres et indices américains proviennent de [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-chips-nvidia-cadence-sp500-december-22-2026) ; ceux des titres coréens et du KOSPI, de [Newspim](https://www.newspim.com/news/view/20261222000968). Pour la méthodologie, voir MacKinlay, A. C. (1997), « Event Studies in Economics and Finance », *Journal of Economic Literature* 35(1), et Fama, E. F., L. Fisher, M. C. Jensen et R. Roll (1969), « The Adjustment of Stock Prices to New Information », *International Economic Review* 10(1). Les \\(\hat\beta\\) et \\(\hat\sigma_\varepsilon\\) du tableau sont des hypothèses ; calculs du Centre de recherche.

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
