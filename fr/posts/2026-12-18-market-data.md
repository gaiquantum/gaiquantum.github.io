---
layout: post
title: "[Données de marché] 18 décembre — KOSPI, actions américaines, taux du Trésor, matières premières et change en un coup d’œil"
date: 2026-12-18 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-18-market-data.html
---
## Actions coréennes (clôture du 17 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 153,66** | +113,97 (+2,26 %) |
| KOSDAQ | **743,46** | +10,94 (+1,49 %) |
| USD/KRW | **1 344,8** | −5,2 wons |

| Achats nets par investisseur | KOSPI | KOSDAQ |
|---|---|---|
| Étrangers | −483,0 Md KRW | +34,4 Md KRW |
| Institutionnels | +837,4 Md KRW | +89,1 Md KRW |
| Particuliers | −376,7 Md KRW | −132,1 Md KRW |

Les étrangers ont été vendeurs nets du KOSPI pour la 10e séance d’affilée. Par secteur, l’assurance s’est distinguée (+7,1 %) ; par valeur, SK hynix (+4,08 %).

## Actions américaines (clôture du 17 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| Dow Jones | 48 973,79 | +1 057,37 (+2,21 %) |
| S&P 500 | 7 196,60 | +222,52 (+3,19 %) |
| Nasdaq Composite | 24 420,18 | +971,68 (+4,14 %) |
| Russell 2000 | 2 667,86 | +61,09 (+2,34 %) |
| Semi-conducteurs de Philadelphie | | +8,65 % |
| VIX | 20,38 | veille 23,77 (−14,26 %) |
| SPY (ETF S&P 500) | 719,01 $ | +22,86 (+3,28 %) |

| Valeurs clés | Clôture | Variation |
|---|---|---|
| Nvidia | 137,77 $ | +11,75 % |
| AMD | 507,18 $ | +11,6 % |
| Broadcom | 389,05 $ | +7,87 % |
| Micron | 859,81 $ | +7,24 % (environ 810 $ hors séance) |

Indices, valeurs et VIX : The Company Chronicle ; SPY : FMP.

## Taux du Trésor américain (Trésor, 17 décembre)

| Échéance | Taux | Variation |
|---|---|---|
| 3 mois | 4,40 % | +1 pb |
| 6 mois | 4,60 % | +2 pb |
| 1 an | 4,73 % | +4 pb |
| 2 ans | 4,81 % | +10 pb |
| 5 ans | 4,82 % | +9 pb |
| 10 ans | 4,99 % | +9 pb |
| 30 ans | 5,38 % | +8 pb |

L’écart 10 ans − 2 ans est de +18 pb, légèrement plus étroit que la veille (+19 pb). Les échéances courtes ont davantage monté : un aplatissement baissier (bear flattening).

## Matières premières et change

| Actif | Prix | Variation | Base |
|---|---|---|---|
| Or à terme | 3 734,60 $ | +95,80 (+2,63 %) | cotation FMP |
| WTI | environ 80,64 $ | +2,94 % | dernière cotation avant règlement (The Company Chronicle) |
| Brent | 87,51 $ | +1,54 % | dernière cotation avant règlement (The Company Chronicle) |
| Indice du dollar | 106,06 | −0,53 % | dernière cotation avant règlement (The Company Chronicle) |

## Indicateurs économiques (États-Unis, publiés le 17 décembre)

| Indicateur | Résultat |
|---|---|
| Inscriptions hebdomadaires au chômage | 181 000 |

## Commentaire

- **Rallye des puces d’IA** : l’indice des semi-conducteurs a bondi de 8,65 %, mené par Nvidia (+11,75 %) et AMD (+11,6 %), et le Nasdaq a gagné 4,14 %. Le VIX est retombé à 20,38 : la peur s’est nettement apaisée.
- **Aplatissement haussier des taux** : le 2 ans a pris 10 pb et le 10 ans 9 pb, à 4,99 %. Le rebond des actions a dissipé la peur de la récession et fait remonter les taux.
- **La Corée suit** : le KOSPI a gagné 2,26 %, mais les étrangers ont vendu net pour la 10e séance d’affilée. Les institutionnels (+837,4 milliards de wons) ont porté le rebond.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,61 % | −1,06 | 0,01 | 0,139 | 9,2 pb | 4,69 % | 5,09 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 2 ans (+12,1 pb), la plus chère le 3 mois (−17,2 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 4,99 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,87 % (4,28–5,46 %) | 4,56 % (3,49–5,64 %) | 40,5 % (± 0,10 pt) | 2,25× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 224 670 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Tester la solidité du rebond** : des hausses de plus de 3 % en un jour sont fréquentes même dans les rebonds de marché baissier. Il faut un retour des achats nets étrangers et un VIX durablement sous 20 pour parler de retournement.
- **Actions et taux en hausse ensemble** : si la reprise des actions fait remonter les taux, les valorisations des valeurs de croissance en souffrent. Dans le scénario OU ci-dessous, la probabilité que le 10 ans dépasse 5,25 % en 12 mois est d’environ 40 % : le risque d’une remontée des taux est difficile à ignorer.

**Sources :** [Market Times (en coréen)](https://markettimes.co.kr/2026/12/17/krx-%EB%A7%88%EA%B0%90-12%EC%9B%94-17%EC%9D%BC-%EB%B0%98%EB%8F%84%EC%B2%B4-%ED%9B%88%ED%92%8D%EC%97%90-%EC%BD%94%EC%8A%A4%ED%94%BC-226-%EC%83%81%EC%8A%B9%EC%BD%94%EC%8A%A4%EB%8B%A5-149/), [Asia Economy (en coréen)](https://view.asiae.co.kr/article/2026121715333344276), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-up-3-2-percent-nasdaq-4-1-percent-chips-december-17-2026), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or à terme, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
