---
layout: post
title: "[Recherche] Que signifie un VIX à 26 ? — Lire les variations attendues sur un jour et un mois grâce à la volatilité implicite"
date: 2026-12-11 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-11-vix-implied-move.html
---
Le 10 décembre, pendant que le S&P 500 reculait de 2,91 %, l’indice de volatilité (VIX) a bondi de 26,5 %, de 20,73 à **26,23**. Cette note explique ce que mesure le VIX et comment traduire ce chiffre en « de combien le marché peut-il bouger ».

## 1. Définition du VIX

Le VIX est la **volatilité attendue sur les 30 prochains jours** (annualisée, en %) contenue dans les prix des options sur le S&P 500. Cboe ne s’appuie sur aucun modèle d’évaluation particulier : il calcule la variance à partir d’une somme pondérée des prix d’options hors de la monnaie sur de nombreux prix d’exercice.

$$\sigma^2=\frac{2}{T}\sum_i\frac{\Delta K_i}{K_i^2}\,e^{RT}\,Q(K_i)-\frac{1}{T}\left(\frac{F}{K_0}-1\right)^2,\qquad \mathrm{VIX}=100\,\sigma$$

- \\(Q(K_i)\\) : prix de l’option hors de la monnaie au prix d’exercice \\(K_i\\) (milieu de la fourchette achat-vente)
- \\(\Delta K_i\\) : écart entre prix d’exercice voisins, \\(F\\) : niveau à terme de l’indice, \\(K_0\\) : premier prix d’exercice sous \\(F\\)
- \\(T\\) : temps jusqu’à l’échéance en années, \\(R\\) : taux sans risque. Deux échéances d’options sont interpolées pour obtenir exactement 30 jours.

Cette formule a la même structure que le **prix équitable d’un swap de variance**. Autrement dit, \\(\mathrm{VIX}^2\\) est le prix que le marché des options attribue à la variance réalisée des 30 prochains jours.

## 2. De la volatilité annualisée à la variation sur une période

Si les rendements sont à peu près normaux et indépendants d’un jour à l’autre, la variation à un écart-type sur un horizon \\(h\\) (en années) vaut

$$\sigma_h=\frac{\mathrm{VIX}}{100}\sqrt{h}$$

Pour une séance, on prend \\(h=1/252\\) ; pour un mois (30 jours calendaires), \\(h=30/365\\).

| VIX | 1σ sur 1 jour (\\(\sqrt{1/252}\\)) | 1σ sur 30 jours (\\(\sqrt{30/365}\\)) |
|---|---|---|
| 20,73 (9 décembre) | ±1,31 % | ±5,94 % |
| **26,23 (10 décembre)** | **±1,65 %** | **±7,52 %** |

Sous une loi normale, le marché reste dans cette fourchette environ 68 % du temps. Un VIX à 26 signifie que le marché des options s’attend à ce que le S&P 500 évolue dans une fourchette d’environ ±7,5 % au cours du mois à venir.

## 3. De combien de σ était la baisse d’hier ?

Le 1σ sur un jour impliqué par le VIX de 20,73 du 9 décembre était de 1,31 %. La baisse de 2,91 % du 10 décembre représente

$$z=\frac{2{,}91\%}{1{,}31\%}\approx2{,}2\sigma$$

Sous une loi normale, une variation plus forte dans un sens ou dans l’autre a une probabilité d’environ 2,6 %, soit à peu près une fois tous les mois et demi (environ 39 séances). Les rendements réels des actions ont des queues épaisses, si bien que de telles journées surviennent plus souvent (voir [l’article sur la VaR et l’Expected Shortfall](/fr/posts/2026-12-07-var-expected-shortfall.html)).

## 4. Points pratiques

- **Le VIX est généralement supérieur à la volatilité réalisée.** L’écart (\\(\mathrm{VIX}^2-\sigma^2_{\text{réalisée}}\\)) s’appelle la **prime de risque de variance** : elle existe parce que les investisseurs paient un supplément pour se protéger contre les baisses.
- **Le VIX et les actions évoluent souvent en sens inverse.** La volatilité augmente quand les cours baissent (effet de levier), si bien que les envolées du VIX accompagnent généralement les fortes baisses.
- **Le VIX est un prix, pas une prévision.** Il montre combien le marché fait payer le risque, pas dans quelle direction il ira. Nos résultats sur l’utilisation du VIX pour prévoir la prime de risque actions avec des données réelles figurent dans [le rapport hebdomadaire de cette semaine](/fr/posts/2026-12-11-weekly-erp-black-litterman-real-data.html).

**Sources et données :** clôture du VIX selon [Vistap Global](https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/) (26,23 le 10 décembre, +5,50) ; la formule suit le [livre blanc du VIX de Cboe](https://cdn.cboe.com/api/global/us_indices/governance/VIX_Methodology.pdf). Les chiffres du tableau ont été calculés par le Centre de recherche avec les formules ci-dessus.

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
