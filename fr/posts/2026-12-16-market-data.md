---
layout: post
title: "[Données de marché] 16 décembre — KOSPI, actions américaines, taux du Trésor, matières premières, change et PPI en un coup d’œil"
date: 2026-12-16 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-16-market-data.html
---
## Actions coréennes (clôture du 15 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 010,04** | −121,20 pts (−2,36 %) |
| KOSDAQ | **740,52** | +6,35 pts (+0,86 %) |
| USD/KRW | **1 344,4 wons** | +22,1 wons |

| Flux sur le KOSPI par investisseur (Seoul Shinmun) | Achats nets |
|---|---|
| Étrangers | −2 802,9 Md KRW |
| Institutionnels | +301,5 Md KRW |
| Particuliers | +1 690,5 Md KRW |
| Programmes, total | −2 253,8 Md KRW |

Le plus bas du KOSPI en séance a été de 4 899,99, et les échanges ont atteint 16 317,8 milliards de wons.

## Actions américaines (clôture du 15 décembre)

| Indice | Clôture | Variation | Depuis le 1er janvier |
|---|---|---|---|
| Dow Jones | 47 713,51 | −786,04 (−1,62 %) | −0,7 % |
| S&P 500 | 6 893,46 | −91,12 (−1,30 %) | +0,7 % |
| Nasdaq Composite | 23 106,43 | −202,32 (−0,87 %) | −0,6 % |
| Russell 2000 | 2 585,55 | −35,03 (−1,34 %) | |
| VIX | 25,40 | veille 24,61 | |
| SPY (ETF S&P 500) | 688,69 $ | −8,74 (−1,25 %) | |

Indices et VIX selon The Company Chronicle ; SPY selon FMP.

## Taux du Trésor américain (Trésor, 15 décembre)

| Échéance | Rendement | Variation |
|---|---|---|
| 3 mois | 4,39 % | 0 pb |
| 6 mois | 4,58 % | 0 pb |
| 1 an | 4,67 % | −2 pb |
| 2 ans | 4,67 % | −5 pb |
| 5 ans | 4,66 % | −4 pb |
| 10 ans | 4,84 % | −2 pb |
| 30 ans | 5,24 % | 0 pb |

L’écart 10 ans − 2 ans s’est élargi à +17 pb, contre +14 pb la veille.

## Matières premières et cryptoactifs

| Actif | Prix | Variation | Base |
|---|---|---|---|
| Or à terme | 3 724,90 $ | +35,30 (+0,96 %) | Cotation FMP |
| WTI janvier | environ 76,02 $ | −1,9 % | The Company Chronicle |
| Brent février | environ 83,24 $ | | The Company Chronicle |
| Bitcoin | 45 356,91 $ | −992,54 (−2,14 %) | Vistap Global |

## Indicateurs (prix à la production américains de novembre, publiés le 15 décembre)

| Indicateur | Sur un mois | Prévision | Sur un an |
|---|---|---|---|
| PPI | −0,1 % | −0,1 % | 5,7 % (octobre 6,5 %) |
| PPI sous-jacent (hors alimentation, énergie, services commerciaux) | +0,4 % | +0,2 % | |

**À venir :** mercredi 16 décembre, ventes au détail de novembre (stabilité attendue après +0,2 %) et PMI flash de S&P Global ; jeudi 17 décembre, permis de construire et inscriptions hebdomadaires au chômage.

## Commentaire

- **Le won plonge à 1 344** : le dollar a pris 22,1 wons en un jour et les étrangers ont vendu 2 800 milliards de wons d’actions du KOSPI. Le KOSPI est tombé à 4 899 en séance avant de clôturer à 5 010. Won faible et ventes étrangères s’alimentent mutuellement.
- **Les gains annuels américains effacés** : le Dow et le Nasdaq sont repassés en négatif sur l’année. Le VIX est monté à 25,40.
- **Inflation contrastée** : le PPI de novembre est conforme, mais le PPI sous-jacent (+0,4 %) dépasse les +0,2 % attendus : la pression sur les prix reste présente au stade de la production.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,96 % | −1,43 | 0,06 | 0,050 | 7,6 pb | 4,60 % | 4,86 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 1 ans (+10,2 pb), la plus chère le 3 mois (−15,1 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 4,84 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,73 % (4,14–5,32 %) | 4,45 % (3,37–5,52 %) | 27,7 % (± 0,10 pt) | 1,99× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 199 126 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Gérer le risque de change** : quand le won chute, les actifs en dollars limitent les pertes en wons. Les investisseurs qui couvraient peu leurs actifs étrangers s’en sont mieux tirés.
- **Ce que signifie un écart plus large** : l’écart 10 ans − 2 ans élargi à +17 pb peut indiquer que le marché commence à intégrer des baisses plus lointaines. Le moment est venu d’envisager un glissement progressif des titres courts vers des titres plus longs.

**Sources :** [Seoul Shinmun (en coréen)](https://www.seoul.co.kr/news/economy/securities/2026/12/15/20261215500167), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-dow-nasdaq-negative-for-2026-december-15-2026), [Vistap Global](https://vistapglobal.com/stock-market-today-december-15-2026-bearish-sp-500-falls-1-30-dow-sheds-786-points-as-hot-core-ppi-views-fuel-fed-hike-fears-ant-azn-eprx-kod-modd-net-orcl-ser-spcx-tsla/), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or à terme, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
