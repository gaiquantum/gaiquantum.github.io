---
layout: post
title: "[Données de marché] 15 décembre — KOSPI, actions américaines, taux du Trésor, matières premières et change en un coup d’œil"
date: 2026-12-15 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-15-market-data.html
---
## Actions coréennes (clôture du 14 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 131,24** | +66,92 pts (+1,32 %) |
| KOSDAQ | **734,17** | +26,29 pts (+3,71 %) |
| USD/KRW (15 h 30) | **1 322,3 wons** | −5,4 wons |

| Flux sur le KOSPI par investisseur (Seoul Shinmun) | Achats nets |
|---|---|
| Étrangers | −964,3 Md KRW |
| Institutionnels | +418,3 Md KRW |
| Particuliers | −392,2 Md KRW |
| Programmes, total | +170,4 Md KRW |

Les échanges sur le KOSPI ont atteint 12 175,6 milliards de wons.

## Actions américaines (clôture du 14 décembre)

| Indice | Clôture | Variation | Depuis le record |
|---|---|---|---|
| Dow Jones | 48 499,55 | −494,33 (−1,01 %) | −10,8 % |
| S&P 500 | 6 984,58 | −81,59 (−1,15 %) | −10,7 % |
| Nasdaq Composite | 23 308,75 | −279,21 (−1,18 %) | −15,5 % |
| Russell 2000 | 2 620,58 | −25,58 (−0,97 %) | −14,6 % |
| Semi-conducteurs PHLX | 8 886,08 | −281,76 (−3,07 %) | |
| VIX | 24,61 | +1,36 (+5,85 %) | |
| SPY (ETF S&P 500) | 697,43 $ | −7,86 (−1,11 %) | |

## Taux du Trésor américain (Trésor, 14 décembre)

| Échéance | Rendement | Variation |
|---|---|---|
| 3 mois | 4,39 % | +2 pb |
| 6 mois | 4,58 % | +3 pb |
| 1 an | 4,69 % | 0 pb |
| 2 ans | 4,72 % | −2 pb |
| 5 ans | 4,70 % | −3 pb |
| 10 ans | 4,86 % | −2 pb |
| 30 ans | 5,24 % | −2 pb |

Les taux courts ont monté tandis que les taux à moyen et long terme ont baissé. L’écart 10 ans − 2 ans est de +14 pb.

## Matières premières et cryptoactifs

| Actif | Prix | Variation | Base |
|---|---|---|---|
| Or à terme | 3 689,60 $ | −54,10 (−1,45 %) | Cotation FMP |
| Brent | 84,78 $ | +0,01 | Règlement (The Company Chronicle) |
| Bitcoin | environ 46 320 $ | environ −3 % sur 24 h | Coinbase, 16 h 41 (New York) |

## Calendrier économique de la semaine

| Date (États-Unis) | Publication |
|---|---|
| Mardi 15 décembre | Prix à la production (PPI) |
| Mercredi 16 décembre | Ventes au détail |

## Commentaire

- **Wall Street entre en correction** : le S&P 500 et le Dow sont environ 11 % sous leurs sommets et le Nasdaq 15,5 %, au-delà du seuil habituel de « correction » de 10 %. L’indice des puces a perdu plus de 3 %, prolongeant la faiblesse de la tech.
- **Une courbe qui se tord** : les taux courts ont monté, les taux moyens et longs ont baissé. Les taux directeurs restent hauts, mais les attentes de croissance à long terme faiblissent.
- **Le KOSDAQ mène en Corée** : le KOSDAQ (+3,71 %) a bien plus progressé que le KOSPI (+1,32 %). Les étrangers ont encore vendu 964,3 milliards de wons.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,68 % | −1,14 | 0,03 | 0,075 | 8,4 pb | 4,63 % | 4,90 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 1 ans (+10,5 pb), la plus chère le 3 mois (−16,3 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 4,86 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,75 % (4,16–5,34 %) | 4,46 % (3,38–5,54 %) | 29,2 % (± 0,10 pt) | 2,02× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 201 585 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Acheter par étapes en correction** : une baisse de 10 à 15 % depuis le sommet peut être une zone d’achats échelonnés pour l’investisseur de long terme, mais avec une volatilité aussi forte (VIX à 24,61), espacez davantage les achats.
- **Les obligations protègent de nouveau** : les taux longs ont baissé quand les actions chutaient, compensant en partie les pertes. La diversification actions-obligations fonctionne à nouveau.

**Sources :** [Seoul Shinmun (en coréen)](https://www.seoul.co.kr/news/economy/securities/2026/12/14/20261214500235), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-back-in-correction-banks-slide-oracle-december-14-2026), [CEO Economy](https://ceoeconomy.com/article/nyse-market-close-2026-12-14), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or à terme, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
