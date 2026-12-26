---
layout: post
title: "[Données de marché] 10 décembre — KOSPI, actions américaines, taux du Trésor, matières premières et change après le FOMC"
date: 2026-12-10 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-10-market-data.html
---
## Actions coréennes (clôture du 9 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 260,88** | −67,53 pts (−1,27 %) |
| KOSDAQ | **724,63** | −4,90 pts (−0,67 %) |
| USD/KRW | **1 319,9 wons** | −0,3 won |

| Flux sur le KOSPI par investisseur (Sisa Journal e) | Achats nets |
|---|---|
| Étrangers | −1 115,9 milliards de wons |
| Institutionnels | −517,9 milliards de wons |
| Particuliers | +673,4 milliards de wons |
| Autres sociétés | +956,0 milliards de wons |

## Actions américaines (clôture du 9 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| Dow Jones | 50 735,17 | −3,63 (−0,01 %) |
| S&P 500 | 7 258,07 | +0,99 (+0,01 %) |
| Nasdaq Composite | 24 063,38 | +37,28 (+0,16 %) |
| Russell 2000 | 2 734,86 | +18,36 (+0,68 %) |
| VIX | 20,57 | −1,26 (−5,78 %) |
| SPY (ETF S&P 500) | 724,75 $ | +0,39 (+0,05 %) |

## Taux du Trésor américain (données du Trésor, 9 décembre)

| Échéance | Taux | Variation |
|---|---|---|
| 3 mois | 4,38 % | +1 pb |
| 6 mois | 4,54 % | 0 pb |
| 1 an | 4,70 % | −1 pb |
| 2 ans | 4,78 % | −5 pb |
| 5 ans | 4,78 % | −7 pb |
| 10 ans | 4,92 % | −9 pb |
| 30 ans | 5,31 % | −7 pb |

Le jour de la hausse, les taux longs ont davantage reculé que les taux courts, ramenant l’écart 10 ans − 2 ans à +14 pb, contre +18 pb la veille.

## Matières premières et cryptoactifs

| Actif | Prix | Variation | Référence |
|---|---|---|---|
| Or (contrat à terme) | 3 801,80 $ | +4,70 (+0,12 %) | cotation FMP |
| Pétrole brut (janvier) | 82,18 $ | −0,11 (−0,13 %) | Vistap Global |
| Bitcoin | environ 50 280 $ | environ +6,1 % | Vistap Global |

## Résultat du FOMC et indicateurs économiques

| Élément | Détails |
|---|---|
| Taux directeur | 4,00–4,25 % (+0,25 point, à l’unanimité) |
| « Dot plot » | Deux nouvelles hausses envisagées en 2027 |
| Inflation PCE américaine d’octobre | +3,8 % sur un an |
| Ventes de logements anciens aux États-Unis | −6,2 % (3,49 millions en rythme annualisé) |
| Taux hypothécaire fixe à 30 ans | environ 7,37 % |
| Prochaine échéance | CPI américain de novembre (jeudi ; +3,7 % attendu) |

## Commentaire

- **Les taux longs baissent malgré une « hausse restrictive »** : la Fed a relevé son taux de 0,25 point à 4,00–4,25 % et signalé deux hausses de plus en 2027, mais le 10 ans a perdu 9 pb. Le marché estime qu’un resserrement fort finira par freiner la croissance et faire baisser l’inflation de long terme.
- **Écart resserré** : l’écart 10 ans − 2 ans s’est réduit à +14 pb. Une courbe qui s’aplatit à mesure que le taux directeur monte est typique de la fin d’un cycle de resserrement.
- **L’immobilier se refroidit** : ventes de logements anciens −6,2 %, taux hypothécaire à 30 ans vers 7,37 % : les taux élevés frappent d’abord le logement. Le KOSPI a cédé 1,27 % sur fond de ventes étrangères.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,54 % | −1,01 | 0,01 | 0,134 | 9,3 pb | 4,65 % | 5,02 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 2 ans (+13,1 pb), la plus chère le 3 mois (−16,0 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 4,92 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,81 % (4,22–5,40 %) | 4,51 % (3,43–5,58 %) | 34,0 % (± 0,10 pt) | 2,12× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 211 869 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Allonger la duration ?** : en fin de cycle, les taux longs culminent souvent avant le taux directeur. Dans le scénario OU ci-dessous, la moyenne à 12 mois est aussi inférieure au niveau actuel : renforcer progressivement les obligations longues mérite réflexion, à condition d’acheter par étapes vu l’intervalle à 90 % très large.
- **Secteurs** : des taux durablement élevés pèsent sur le logement, la construction et les foncières. Si l’idée d’un pic des taux gagne, les valeurs de croissance de longue duration pourraient réagir les premières.

**Sources :** [Sisa Journal e](https://www.sisajournal-e.com/news/articleView.html?idxno=425678), [Vistap Global](https://vistapglobal.com/sp-500-dow-and-nasdaq-close-little-changed-as-the-fed-signals-more-hikes-bitcoin-gold-micron-and-chewy-in-focus-december-9-2026-ant-avgo-chwy-coin-eprx-jpm-modd-mu-nvda-ser-s/), [Eurasia Business News](https://eurasiabusinessnews.com/2026/12/09/stock-market-today-december-9-2026-fed-raises-rates-to-4-00-4-25-and-stocks-slip-as-warsh-speaks/), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
