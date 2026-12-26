---
layout: post
title: "[Données de marché] 11 décembre — KOSPI, actions américaines, taux du Trésor, matières premières et change en un coup d’œil"
date: 2026-12-11 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-11-market-data.html
---
## Actions coréennes (clôture du 10 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 351,09** | +90,21 pts (+1,71 %) |
| KOSDAQ | **733,78** | +9,15 pts (+1,26 %) |
| USD/KRW (15 h 30) | **1 321,2 wons** | +1,3 won |

| Flux sur le KOSPI par investisseur (Newspim) | Achats nets |
|---|---|
| Étrangers | −271,1 Md KRW |
| Institutionnels | +307,4 Md KRW |
| Particuliers | −980,6 Md KRW |
| Autres sociétés | +944,3 Md KRW |

## Actions américaines (clôture du 10 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| Dow Jones | 49 148,59 | −1 586,58 (−3,13 %) |
| S&P 500 | 7 046,57 | −211,50 (−2,91 %) |
| Nasdaq Composite | 23 334,34 | −729,04 (−3,03 %) |
| Russell 2000 | 2 653,03 | −81,83 (−2,99 %) |
| VIX | 26,23 | +5,50 (+26,51 %) |
| SPY (ETF S&P 500) | 703,50 $ | −21,25 (−2,93 %) |

## Taux du Trésor américain (Trésor, 10 décembre)

| Échéance | Rendement | Variation |
|---|---|---|
| 3 mois | 4,36 % | −2 pb |
| 6 mois | 4,54 % | 0 pb |
| 1 an | 4,70 % | 0 pb |
| 2 ans | 4,78 % | 0 pb |
| 5 ans | 4,78 % | 0 pb |
| 10 ans | 4,93 % | +1 pb |
| 30 ans | 5,30 % | −1 pb |

Malgré la chute des actions, les taux ont à peine bougé. L’écart 10 ans − 2 ans est de +15 pb.

## Matières premières et cryptoactifs

| Actif | Prix | Variation | Base |
|---|---|---|---|
| Or à terme | 3 745,80 $ | −56,00 (−1,47 %) | Cotation FMP |
| WTI janvier | 81,40 $ | −0,61 (−0,74 %) | Vistap Global |
| Brent | 90,18 $ | +0,5 % | Règlement (AP) |
| Bitcoin | environ 47 357 $ | −5,28 % | Vistap Global |

## Indicateurs clés (prix à la consommation américains de novembre)

| Indicateur | Sur un mois | Sur un an |
|---|---|---|
| CPI | −0,1 % | +3,7 % |
| CPI sous-jacent | +0,2 % | +2,9 % |

Les deux chiffres étaient globalement conformes aux attentes du marché (AP, Vistap Global).

## Commentaire

- **Une chute des actions sans lien avec les taux** : le S&P 500 a perdu 2,91 % et le Dow 3,13 %, mais les taux du Trésor ont à peine bougé. Le CPI de novembre était aussi proche des attentes : la baisse semble venir d’un risque propre aux actions (valorisations, sentiment) plutôt que des taux ou de l’inflation.
- **L’indice de la peur s’envole** : le VIX a bondi de 26,5 % en un jour, à 26,23. Même l’or a reculé de 1,47 % et le bitcoin de plus de 5 % : les investisseurs ont liquidé sur l’ensemble des actifs risqués.
- **Le KOSPI a résisté** : lors de la séance précédant la chute américaine, le KOSPI a gagné 1,71 %. Le risque était que le choc américain se répercute le lendemain.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,48 % | −0,97 | 0,00 | 0,158 | 9,6 pb | 4,65 % | 5,04 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 2 ans (+13,1 pb), la plus chère le 3 mois (−16,9 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 4,93 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,82 % (4,23–5,41 %) | 4,51 % (3,44–5,59 %) | 34,8 % (± 0,10 pt) | 2,14× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 214 012 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **L’inflation envoie un signal de stabilité** : un CPI sous-jacent à 2,9 % sur un an approche l’objectif de la Fed. Si la chute ne vient pas des taux et que les fondamentaux ont peu changé, les niveaux de survente peuvent offrir une occasion d’achats échelonnés.
- **Repenser les couvertures** : dans une chute brutale comme celle-ci, l’or et le bitcoin peuvent baisser aussi. Ce sont la trésorerie et les bons du Trésor courts qui ont réellement protégé : garder une part stable d’actifs quasi monétaires compte.

**Sources :** [Newspim (en coréen)](https://www.newspim.com/news/view/20261210001022), [Vistap Global](https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/), [AP via 947QDR](https://www.947qdr.com/2026/12/10/19866/), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or à terme, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
