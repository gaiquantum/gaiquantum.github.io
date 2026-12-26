---
layout: post
title: "[Données de marché] 14 décembre — KOSPI, actions américaines, taux du Trésor, matières premières et change en un coup d’œil"
date: 2026-12-14 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-14-market-data.html
---
## Actions coréennes (clôture du 11 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 064,32** | −286,77 pts (−5,36 %) |
| KOSDAQ | **707,88** | −25,90 pts (−3,53 %) |
| USD/KRW | **1 327,7 wons** | +6,5 wons |

| Flux sur le KOSPI par investisseur (Seoul Shinmun) | Achats nets |
|---|---|
| Étrangers | −2 691,8 Md KRW |
| Institutionnels | −539,2 Md KRW |
| Particuliers | +2 354,9 Md KRW |
| Programmes, total | −1 852,5 Md KRW |

Les échanges sur le KOSPI ont atteint 14 311,7 milliards de wons.

## Actions américaines (clôture du 11 décembre)

| Indice | Clôture | Variation | Semaine |
|---|---|---|---|
| Dow Jones | 48 993,88 | −154,71 (−0,31 %) | −3,5 % |
| S&P 500 | 7 066,17 | +19,60 (+0,28 %) | −3,2 % |
| Nasdaq Composite | 23 587,96 | +253,62 (+1,09 %) | −2,5 % |
| Russell 2000 | 2 646,16 | −6,87 (−0,26 %) | |
| VIX | 23,25 | −2,98 | |
| SPY (ETF S&P 500) | 705,29 $ | +1,79 (+0,25 %) | |

## Taux du Trésor américain (Trésor, 11 décembre)

| Échéance | Rendement | Variation |
|---|---|---|
| 3 mois | 4,37 % | +1 pb |
| 6 mois | 4,55 % | +1 pb |
| 1 an | 4,69 % | −1 pb |
| 2 ans | 4,74 % | −4 pb |
| 5 ans | 4,73 % | −5 pb |
| 10 ans | 4,88 % | −5 pb |
| 30 ans | 5,26 % | −4 pb |

Les taux à moyen et long terme ont baissé. L’écart 10 ans − 2 ans est de +14 pb.

## Matières premières, change et cryptoactifs

| Actif | Prix | Variation | Base |
|---|---|---|---|
| Or à terme | 3 743,70 $ | −2,10 (−0,06 %) | Cotation FMP |
| Brent février | 84,77 $ | −5,41 (−6,00 %) | Eurasia Business News |
| WTI | 77,20 $ | −7,16 % sur la semaine | Eurasia Business News |
| Indice du dollar | 105,51 | −0,15 % | Portfolio Terminal |
| Bitcoin | environ 47 200 à 47 600 $ | | Samedi matin |

## Indicateurs clés

Le CPI américain de novembre (+3,7 % sur un an, sous-jacent +2,9 %) et la hausse de 0,25 point de la Fed (à 4,00–4,25 %) ont guidé les marchés cette semaine. Nos sources ne signalent aucune publication majeure le 11 décembre.

## Commentaire

- **Nouvelle chute de 5 % du KOSPI** : sous l’effet de la baisse américaine, le KOSPI a perdu 5,36 %. Les étrangers ont vendu 2 690 milliards de wons et les programmes 1 850 milliards, ajoutant des ventes mécaniques.
- **Wall Street tente de se stabiliser** : vendredi, le S&P 500 (+0,28 %) et le Nasdaq (+1,09 %) ont légèrement rebondi, mais ont perdu environ 3 % sur la semaine. Le VIX reste élevé, à 23,25.
- **Pétrole en chute, taux en baisse** : le Brent a perdu 6 % en un jour et le 10 ans est revenu à 4,88 %. La crainte d’un ralentissement commence à l’emporter sur celle de l’inflation.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,55 % | −1,03 | −0,01 | 0,109 | 9,0 pb | 4,63 % | 4,95 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 1 ans (+11,3 pb), la plus chère le 3 mois (−16,7 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 4,88 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,77 % (4,18–5,36 %) | 4,48 % (3,40–5,55 %) | 30,7 % (± 0,10 pt) | 2,05× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 204 966 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Après la panique** : les jours où étrangers et programmes vendent ensemble sont souvent proches d’un creux de court terme, mais un retournement ne se confirme que lorsque les ventes étrangères cessent. Engager une partie de la trésorerie par étapes est une approche raisonnable.
- **Gagnants d’un pétrole moins cher** : la baisse du pétrole profite aux secteurs à forts coûts comme l’aérien, le transport et la chimie, et à l’économie coréenne importatrice d’énergie.

**Sources :** [Seoul Shinmun (en coréen)](https://www.seoul.co.kr/news/economy/securities/2026/12/11/20261211500209), [Portfolio Terminal](https://portfolio-terminal.com/markets/stock-market-close/december-11-2026), [Eurasia Business News](https://eurasiabusinessnews.com/2026/12/12/stock-market-at-close-december-11-2026-nasdaq-rebounds-1-1-but-wall-street-ends-a-rough-week/), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or à terme, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
