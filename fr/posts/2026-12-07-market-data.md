---
layout: post
title: "[Données de marché] 7 décembre — KOSPI, actions américaines, taux du Trésor, matières premières et change en un coup d’œil"
date: 2026-12-07 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-07-market-data.html
---
## Bourse coréenne (clôture du 4 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 241,55** | −276,72 pts (−5,01 %) |
| KOSDAQ | **711,39** | −44,74 pts (−5,92 %) |
| USD/KRW | **1 322,7 KRW** | +1,4 won |

| KOSPI par investisseur | Solde net |
|---|---|
| Étrangers | −957,9 Md KRW |
| Particuliers | −444,2 Md KRW |
| Institutionnels | +463,3 Md KRW |

## Actions américaines (clôture du 4 décembre)

| Indice | Clôture | Variation | Semaine |
|---|---|---|---|
| Dow Jones | 50 760,79 | −396,08 (−0,77 %) | −0,03 % |
| S&P 500 | 7 297,07 | −108,91 (−1,47 %) | −0,01 % |
| Nasdaq Composite | 24 186,78 | −586,24 (−2,37 %) | +0,24 % |
| SPY (ETF S&P 500) | 728,08 $ | −11,10 (−1,50 %) | |

## Taux du Trésor américain (courbe officielle, 4 décembre)

| Échéance | Taux | Variation |
|---|---|---|
| 3 mois | 4,34 % | 0 pb |
| 1 an | 4,67 % | −4 pb |
| 2 ans | 4,79 % | −7 pb |
| 5 ans | 4,85 % | −7 pb |
| 10 ans | 5,01 % | −7 pb |
| 30 ans | 5,37 % | −5 pb |

Les taux ont baissé sur toute la courbe après le recul de l’emploi. L’écart 10 ans − 2 ans est resté stable à +22 pb.

## Matières premières et cryptoactifs

| Actif | Prix | Variation | Référence |
|---|---|---|---|
| Or (contrat à terme) | 3 783,30 $ | +12,40 (+0,33 %) | Clôture |
| Brent | 90,82 $ | −2,3 % | 10 h 10 (heure de New York) |
| Bitcoin | environ 51 156 $ | Plus bas depuis août 2024 | 6 h (heure de New York) |

## Principaux indicateurs (États-Unis)

| Indicateur | Résultat | Attendu / précédent |
|---|---|---|
| Emplois non agricoles de novembre | −6 000 | Attendu +85 000 à 90 000 |
| Révisions sept.–oct. | −78 000 au total | |
| Taux de chômage de novembre | 4,0 % | Attendu 4,1 % |
| Anticipations d’inflation UMich (prél.) | 3,5 % | Précédent 3,7 % |

Cette semaine : **FOMC les 8 et 9 décembre** (hausse de 25 pb attendue par les marchés).

## Commentaire

- **Choc sur l’emploi** : les créations d’emplois non agricoles de novembre ressortent à −6 000 (attendu +85 000 à 90 000), et septembre-octobre ont été révisés de −78 000 au total. Un signal de ralentissement juste avant une hausse de la Fed.
- **Taux et actions en baisse** : la baisse des taux aide d’ordinaire les actions, mais les deux ont reculé. Le marché a lu la détente des taux comme un « risque de récession » plutôt qu’un « espoir d’assouplissement ». Le Nasdaq (−2,37 %) a le plus baissé.
- **Le KOSPI chute de 5 %** : les étrangers ont vendu 957,9 milliards de wons ; le KOSPI a perdu 5,01 % et le KOSDAQ 5,92 %, effaçant en un jour la flambée précédente.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,47 % | −1,01 | 0,00 | 0,247 | 9,6 pb | 4,68 % | 5,17 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 2 ans (+12,2 pb), la plus chère le 3 mois (−14,5 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 5,01 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,89 % (4,30–5,48 %) | 4,58 % (3,50–5,65 %) | 42,4 % (± 0,10 pt) | 2,29× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 228 980 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Se préparer à un scénario de récession** : un emploi en baisse combiné à une hausse de la Fed accroît le risque d’erreur de politique. Dans ces phases, les obligations d’État longues compensent en partie les pertes sur actions ; les portefeuilles très actions peuvent ajouter des obligations pour s’équilibrer.
- **Gérer la volatilité** : après une chute de 5 % en un jour, la volatilité tend à se concentrer. Réduisez le levier et fixez à l’avance des règles de prise de bénéfices partielle sur les rebonds.

**Sources :** [Seoul Shinmun](https://www.seoul.co.kr/news/economy/securities/2026/12/04/20261204500201), [N Globe News](https://nglobenews.com/en/article/us-stocks-close-dec4-ai-selloff-wipes-week-gains-2026-12-04), [AP via ADN](https://www.adn.com/business-economy/2026/12/04/nvidia-other-ai-stocks-drag-down-wall-street-even-as-most-stocks-rise/), [Eurasia Business News](https://eurasiabusinessnews.com/2026/12/04/stock-market-today-december-4-2026-openai-slowdown-hits-tech-as-jobs-report-lowers-yields/), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (cours du SPY et de l’or)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
