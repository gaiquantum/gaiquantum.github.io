---
layout: post
title: "[Données de marché] 17 décembre — KOSPI, actions américaines, taux du Trésor, matières premières, change et ventes au détail en un coup d’œil"
date: 2026-12-17 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-17-market-data.html
---
## Actions coréennes (clôture du 16 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 039,69** | +29,65 pts (+0,59 %) |
| KOSDAQ | **732,52** | −8,00 pts (−1,08 %) |
| USD/KRW | **1 350,0 wons** | +5,6 wons |

| Flux sur le KOSPI par investisseur (BusinessKorea) | Achats nets |
|---|---|
| Étrangers | −941,3 Md KRW |
| Institutionnels | +215,6 Md KRW |
| Particuliers | −198,0 Md KRW |
| Autres sociétés | +923,8 Md KRW |

La fourchette du KOSPI en séance a été de 4 862,12 à 5 079,62. Les étrangers ont vendu au total 1 255,9 milliards de wons sur le KOSPI et le KOSDAQ.

## Actions américaines (clôture du 16 décembre)

| Indice | Clôture | Variation | Depuis le 1er janvier |
|---|---|---|---|
| Dow Jones | 47 916,42 | +202,91 (+0,43 %) | −0,3 % |
| S&P 500 | 6 974,08 | +80,62 (+1,17 %) | +1,9 % |
| Nasdaq Composite | 23 448,50 | +342,07 (+1,48 %) | +0,9 % |
| Russell 2000 | 2 606,77 | +21,22 (+0,82 %) | |
| Semi-conducteurs PHLX | 9 369,93 | +529,74 (+5,99 %) | |
| VIX | 23,77 | veille 25,40 | |
| SPY (ETF S&P 500) | 696,10 $ | +7,53 (+1,09 %) | |

Indices et VIX selon The Company Chronicle ; SPY selon FMP.

## Taux du Trésor américain (Trésor, 16 décembre)

| Échéance | Rendement | Variation |
|---|---|---|
| 3 mois | 4,39 % | 0 pb |
| 6 mois | 4,58 % | 0 pb |
| 1 an | 4,69 % | +2 pb |
| 2 ans | 4,71 % | +4 pb |
| 5 ans | 4,73 % | +7 pb |
| 10 ans | 4,90 % | +6 pb |
| 30 ans | 5,30 % | +6 pb |

L’écart 10 ans − 2 ans est de +19 pb.

## Matières premières, change et cryptoactifs

| Actif | Prix | Variation | Base |
|---|---|---|---|
| Or à terme | 3 638,80 $ | −99,30 (−2,66 %) | Cotation FMP |
| WTI janvier | environ 78,80 $ | +3,6 % | Après la clôture (The Company Chronicle) |
| Brent | 86,65 $ | +4,2 % | Vers 15 h 10 (The Company Chronicle) |
| Indice du dollar | environ 106,6 | environ +0,8 % | The Company Chronicle |
| Bitcoin | 43 720,54 $ | −1 456,53 (−3,22 %) | Vistap Global |

## Indicateurs (ventes au détail américaines de novembre, publiées le 16 décembre)

| Indicateur | Sur un mois | Prévision |
|---|---|---|
| Ventes au détail | 0,0 % | 0,0 % |
| Hors stations-service | +0,5 % | |
| Base (groupe de contrôle) | +0,6 % | +0,4 % |
| Stations-service | −5,3 % | |

**À venir :** jeudi 17 décembre, inscriptions hebdomadaires au chômage (195 000 attendues) et permis de construire (1,31 million attendus).

## Commentaire

- **Rebond des puces** : l’indice des semi-conducteurs de Philadelphie a bondi de 5,99 %, portant le Nasdaq (+1,48 %). Mais l’or a chuté de 2,66 % et l’indice dollar est monté à 106,6 : un mélange de dollar fort et de rebond des actions.
- **Le won à 1 350** : le dollar a atteint 1 350 wons et les étrangers ont vendu net 1 260 milliards de wons sur le KOSPI et le KOSDAQ. Le plus bas de séance du KOSPI était de 4 862.
- **Consommation solide** : les ventes au détail de novembre sont stables, mais le groupe de contrôle progresse de 0,6 %, au-dessus des +0,4 % attendus. Le recul des ventes des stations-service (−5,3 %) reflète la baisse du pétrole.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,71 % | −1,17 | −0,02 | 0,089 | 7,9 pb | 4,63 % | 4,95 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 1 ans (+10,6 pb), la plus chère le 3 mois (−15,7 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 4,90 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,79 % (4,20–5,38 %) | 4,49 % (3,42–5,57 %) | 32,3 % (± 0,10 pt) | 2,08× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 208 273 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Gare à une remontée des taux** : avec une consommation solide, le 10 ans a pris 6 pb en un jour, à 4,90 %. Si la peur de la récession s’estompe, les taux peuvent remonter : rien ne presse pour acheter du long.
- **Ce que signifie 1 350 wons** : un won faible aide les résultats des exportateurs mais pèse sur les flux étrangers. Dans les secteurs exportateurs prisés des étrangers, comme les puces, les deux effets s’opposent.

**Sources :** [BusinessKorea (en coréen)](https://www.businesskorea.co.kr/news/articleView.html?idxno=283936), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-chips-jump-6-percent-10-year-4-90-december-16-2026), [Vistap Global](https://vistapglobal.com/stocks-rebound-as-chips-roar-back-sp-500-gains-1-17-on-december-16-2026-aapl-4ag-amd-amzn-ant-dis-eprx-googl-hl-jbl-modd-mu-nvda-panw-pltr-ser-spcx-tsla/), [Breitbart](https://www.breitbart.com/economy/2026/12/16/retail-sales-november-2026/), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or à terme, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
