---
layout: post
title: "[Données de marché] 21 décembre — KOSPI, bilan hebdomadaire des actions américaines, taux du Trésor, matières premières et change en un coup d’œil"
date: 2026-12-21 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-21-market-data.html
---
## Actions coréennes (clôture du 18 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 150,48** | −3,18 (−0,06 %) |
| KOSDAQ | **746,92** | +3,46 (+0,47 %) |
| USD/KRW | **1 338,1** | −6,7 wons |

La fourchette intrajournalière du KOSPI a été de 5 113,76 à 5 236,44.

| Achats nets sur le KOSPI par investisseur | BusinessKorea | Economic Times |
|---|---|---|
| Étrangers | −293,7 Md KRW | −604,3 Md KRW |
| Institutionnels | +422,8 Md KRW | +571,8 Md KRW |
| Particuliers | −200,8 Md KRW | −67,9 Md KRW |

Les deux médias ont arrêté leur décompte à des heures différentes, d’où l’écart. Le sens est le même (ventes des étrangers, achats des institutionnels), et les étrangers sont vendeurs nets depuis 11 séances. Sur le KOSDAQ, étrangers (+72,4 Md KRW) et institutionnels (+105,8 Md KRW) ont été acheteurs nets (BusinessKorea).

| Valeurs clés | Clôture | Variation |
|---|---|---|
| Samsung Electronics | 178 100 KRW | −0,50 % |
| SK hynix | 1 225 000 KRW | +0,08 % |
| Hyundai Motor | 272 500 KRW | +2,83 % |
| Hyundai Mobis | 412 000 KRW | +5,64 % |

## Actions américaines (clôture du 18 décembre)

| Indice | Clôture | Variation du jour | Variation hebdomadaire |
|---|---|---|---|
| Dow Jones | 49 574,63 | +600,84 (+1,23 %) | +1,19 % |
| S&P 500 | 7 301,33 | +104,73 (+1,46 %) | +3,33 % |
| Nasdaq Composite | 24 888,18 | +468,00 (+1,92 %) | +5,51 % |
| Russell 2000 | 2 687,17 | +19,31 (+0,72 %) | +1,55 % |
| Semi-conducteurs de Philadelphie | 10 194,41 | +0,14 % | |
| VIX | 17,39 | veille 20,38 | |
| SPY (ETF S&P 500) | 727,39 $ | +10,59 (+1,48 %) | |

| Valeurs clés | Clôture | Variation |
|---|---|---|
| Micron | 806,37 $ | −6,2 % |
| Nvidia | 141,22 $ | +2,5 % |
| CrowdStrike | 255,14 $ | +5,8 % |
| Fortinet | 189,82 $ | +5,8 % |
| Palo Alto Networks | 487,45 $ | +4,6 % |
| Darden Restaurants | 245,37 $ | +6,0 % |

Indices, valeurs et VIX : The Company Chronicle ; SPY : FMP.

## Taux du Trésor américain (Trésor, 18 décembre)

| Échéance | Taux | Variation |
|---|---|---|
| 3 mois | 4,42 % | +2 pb |
| 6 mois | 4,61 % | +1 pb |
| 1 an | 4,74 % | +1 pb |
| 2 ans | 4,81 % | 0 pb |
| 5 ans | 4,82 % | 0 pb |
| 10 ans | 4,98 % | −1 pb |
| 30 ans | 5,37 % | −1 pb |

L’écart 10 ans − 2 ans est de +17 pb.

## Matières premières et change

| Actif | Prix | Variation | Base |
|---|---|---|---|
| Or à terme | 3 669,30 $ | −1,7 % | The Company Chronicle |
| Or à terme (cotation du week-end) | 3 677,90 $ | | FMP |
| WTI | environ 80,95 $ | −0,7 % | vers 16 h 30 (The Company Chronicle) |
| Indice du dollar | environ 106,1 | | The Company Chronicle |

## Calendrier économique de la semaine

| Date | Publication |
|---|---|
| Mer. 23 | PIB américain du troisième trimestre |
| Mer. 23 | Inscriptions hebdomadaires au chômage aux États-Unis |

## Commentaire

- **Redressement hebdomadaire aux États-Unis** : le Nasdaq a gagné 5,51 % et le S&P 500 3,33 % sur la semaine, effaçant une bonne part de la chute de mi-décembre. Le VIX est retombé à 17,39, hors de la « zone de peur ».
- **Le leadership tourne** : Micron a perdu 6,2 %, tandis que la cybersécurité (CrowdStrike et Fortinet +5,8 %) et la consommation (Darden +6,0 %) progressaient. Le rallye s’élargit au-delà des puces.
- **Pause en Corée** : le KOSPI est stable (−0,06 %) et les étrangers vendent net pour la 11e séance d’affilée. L’automobile, avec Hyundai Motor et Hyundai Mobis, s’est distinguée.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,62 % | −1,05 | 0,00 | 0,129 | 8,9 pb | 4,70 % | 5,07 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 2 ans (+11,6 pb), la plus chère le 3 mois (−16,7 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 4,98 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,86 % (4,27–5,45 %) | 4,55 % (3,48–5,63 %) | 39,5 % (± 0,10 pt) | 2,23× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 222 786 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **L’élargissement est bon signe** : quand un rallye passe de quelques fabricants de puces à de nombreux secteurs, il tend à durer. Mieux vaut répartir entre logiciel, consommation et automobile que tout concentrer sur les puces.
- **Rester vigilant sur les taux** : le 10 ans est à 4,98 %, juste sous 5 %. Un PIB du 3e trimestre solide la semaine prochaine pourrait le faire repasser au-dessus : gardez une duration neutre.

**Sources :** [BusinessKorea (en coréen)](https://www.businesskorea.co.kr/news/articleView.html?idxno=284173), [Economic Times (en coréen)](https://www.ket.kr/news/article.html?no=42788), [Sisa Journal-e (en coréen)](https://www.sisajournal-e.com/news/articleView.html?idxno=425890), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or à terme, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
