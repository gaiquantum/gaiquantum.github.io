---
layout: post
title: "[Données de marché] 9 décembre — KOSPI, actions américaines, taux du Trésor, matières premières et change en un coup d’œil"
date: 2026-12-09 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-09-market-data.html
---
## Actions coréennes (clôture du 8 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 328,41** | +104,47 pts (+2,00 %) |
| KOSDAQ | **729,53** | +22,26 pts (+3,15 %) |
| USD/KRW | **1 320,2 wons** | +5,8 wons |

| Flux sur le KOSPI par investisseur | Achats nets |
|---|---|
| Institutionnels | +308,3 milliards de wons |
| Étrangers | −1 005 milliards de wons |
| Particuliers | −217,6 milliards de wons |

## Actions américaines (clôture du 8 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| Dow Jones | 50 738,80 | +318,19 (+0,63 %) |
| S&P 500 | 7 257,08 | +34,54 (+0,48 %) |
| Nasdaq Composite | 24 026,11 | +200,07 (+0,84 %) |
| Russell 2000 | 2 716,49 | −8,76 (−0,32 %) |
| VIX | 21,73 | −1,53 (−6,58 %) |
| SPY (ETF S&P 500) | 724,36 $ | +3,22 (+0,45 %) |

## Taux du Trésor américain (données du Trésor, 8 décembre)

| Échéance | Taux | Variation |
|---|---|---|
| 3 mois | 4,37 % | 0 pb |
| 6 mois | 4,54 % | 0 pb |
| 1 an | 4,71 % | +3 pb |
| 2 ans | 4,83 % | +4 pb |
| 5 ans | 4,85 % | +1 pb |
| 10 ans | 5,01 % | 0 pb |
| 30 ans | 5,38 % | +1 pb |

Avant la hausse attendue au FOMC, le 2 ans a monté et l’écart 10 ans − 2 ans s’est resserré à +18 pb, contre +22 pb la veille.

## Matières premières et cryptoactifs

| Actif | Prix | Variation | Référence |
|---|---|---|---|
| Or (contrat à terme) | 3 797,10 $ | +12,30 (+0,32 %) | cotation FMP |
| WTI (janvier) | 82,29 $ | +0,70 (+0,86 %) | règlement |
| Brent (février) | 90,75 $ | +0,86 (+0,96 %) | règlement |
| Bitcoin | environ 47 500 $ | environ −0,4 % | mardi, heure de l’Est des États-Unis |

## Principaux indicateurs économiques

| Indicateur | Résultat | Précédent |
|---|---|---|
| Productivité américaine T3 (révisée) | +4,9 % | 3,6 % |
| Coûts unitaires de main-d’œuvre américains T3 | −2 % | |
| Balance commerciale américaine d’octobre | −120,3 milliards $ | −104,5 milliards $ |
| Optimisme des petites entreprises NFIB (novembre) | 95,2 (plus bas sur deux ans) | |
| Taux directeur de la Banque de réserve d’Australie | maintenu à 4,85 % | |
| Production industrielle allemande d’octobre | −2,8 % | |

Aujourd’hui : **décision du FOMC (10 décembre tôt, heure de Corée)** — hausse de 0,25 point à 4,00–4,25 % attendue (probabilité d’environ 95 % dans les contrats à terme).

## Commentaire

- **Rebond et ventes étrangères simultanés** : le KOSPI a rebondi de 2,00 % et le KOSDAQ de 3,15 %, mais les étrangers ont vendu plus de 1 000 milliards de wons. Institutions et particuliers ont porté le rebond : la qualité des flux reste faible.
- **Aplatissement avant le FOMC** : le 2 ans a gagné 4 pb, ramenant l’écart 10 ans − 2 ans à +18 pb. Le marché jugeait la hausse (environ 95 % intégrés par les contrats à terme) quasi certaine.
- **Données contrastées** : la productivité a bondi de 4,9 % et les coûts salariaux unitaires ont baissé de 2 %, réduisant la pression inflationniste d’origine salariale. L’indice d’optimisme des petites entreprises NFIB est en revanche au plus bas depuis deux ans (95,2).

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,50 % | −1,00 | 0,00 | 0,217 | 9,7 pb | 4,69 % | 5,16 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 2 ans (+14,2 pb), la plus chère le 3 mois (−15,6 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 5,01 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,89 % (4,30–5,48 %) | 4,58 % (3,50–5,65 %) | 42,4 % (± 0,10 pt) | 2,29× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 228 980 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **La productivité, atout de long terme** : une productivité en hausse et des coûts salariaux en baisse soutiennent les marges et réduisent le besoin d’un long cycle de hausses. Signal favorable aux actions à moyen et long terme.
- **Stratégie de court terme** : le VIX à 21,73 reste au-dessus de 20 : la volatilité est forte. En attendant le FOMC, réduire la taille des positions permet de gérer le risque d’événement.

**Sources :** [Seoul Shinmun](https://www.seoul.co.kr/news/economy/securities/2026/12/08/20261208500239), [News1](https://www.news1.kr/finance/market-exr/6379993), [Vistap Global](https://vistapglobal.com/wall-street-closes-higher-as-tech-rebounds-ahead-of-wednesdays-fed-decision-daily-market-summary-for-tuesday-december-8-2026-amzn-ant-bug-eprx-gs-googl-modd-nvda-okta-panw-sail-ser/), [Eurasia Business News](https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-u-s-stocks-edge-higher-before-the-fed-as-teslas-slide-deepens-oil-price-at-82/), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
