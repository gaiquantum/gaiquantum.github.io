---
layout: post
title: "[Données de marché] 8 décembre — KOSPI, actions américaines, taux du Trésor, matières premières et change en un coup d’œil"
date: 2026-12-08 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-08-market-data.html
---
## Actions coréennes (clôture du 7 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 223,94** | −17,61 pts (−0,34 %) |
| KOSDAQ | **707,27** | −4,12 pts (−0,58 %) |
| USD/KRW (15 h 30) | **1 314,4 wons** | clôture précédente 1 322,7 wons |

| Flux sur le KOSPI par investisseur (Newspim) | Achats nets |
|---|---|
| Étrangers | −775,7 milliards de wons |
| Institutionnels | −267,6 milliards de wons |
| Particuliers | +142,7 milliards de wons |

## Actions américaines (clôture du 7 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| Dow Jones | 50 420,61 | −340,18 (−0,67 %) |
| S&P 500 | 7 222,54 | −74,53 (−1,02 %) |
| Nasdaq Composite | 23 826,04 | −360,74 (−1,49 %) |
| Nasdaq-100 | 26 454,18 | −441,21 (−1,64 %) |
| Semi-conducteurs de Philadelphie | 8 991,85 | −370,63 (−3,96 %) |
| SPY (ETF S&P 500) | 721,19 $ | −6,89 (−0,95 %) |

## Taux du Trésor américain (données du Trésor, 7 décembre)

| Échéance | Taux | Variation |
|---|---|---|
| 3 mois | 4,37 % | +3 pb |
| 6 mois | 4,54 % | +3 pb |
| 1 an | 4,68 % | +1 pb |
| 2 ans | 4,79 % | 0 pb |
| 5 ans | 4,84 % | −1 pb |
| 10 ans | 5,01 % | 0 pb |
| 30 ans | 5,37 % | 0 pb |

L’écart 10 ans − 2 ans est resté inchangé à +22 pb. Dans l’attente d’une hausse au FOMC, seuls les titres courts ont légèrement monté.

## Matières premières, change et cryptoactifs

| Actif | Prix | Variation | Référence |
|---|---|---|---|
| Or (contrat à terme) | 3 784,80 $ | +1,50 (+0,04 %) | clôture |
| WTI | 81,99 $ | −1,4 % | Reuters |
| Brent | 90,48 $ | −1,26 % | Reuters |
| Indice du dollar | 104,67 | −0,26 % | Reuters |
| EUR/USD | 1,0867 | +0,38 % | Reuters |
| USD/JPY | 160,3 yens | −0,24 % | Reuters |
| Bitcoin | environ 47 700 $ | environ +2 à 3 % | lundi soir, heure de l’Est des États-Unis |

## Agenda de la semaine

| Événement | Détails |
|---|---|
| Décision du FOMC (mer. 9 déc. ; 10 déc. tôt, heure de Corée) | Hausse de 0,25 point attendue ; environ 5 % de probabilité pour 0,5 point |
| Date limite du 10-Q de Nvidia (mer.) | Dépôt retardé pour faiblesses de contrôle interne |
| Inflation américaine de novembre, résultats de Broadcom, échéance de dérivés | Facteurs de prudence pour les actions coréennes (Newspim) |

## Commentaire

- **Chute des puces** : l’indice des semi-conducteurs de Philadelphie a perdu 3,96 %, entraînant le Nasdaq 100 (−1,64 %). La même semaine pesait aussi la question du retard du dépôt du 10-Q de Nvidia (faiblesse du contrôle interne).
- **Seuls les taux courts montent avant le FOMC** : les bons à 3 et 6 mois ont gagné 3 pb, le 10 ans est resté stable. La hausse est jugée certaine, mais les perspectives de croissance et d’inflation de long terme n’ont pas changé.
- **Dollar plus faible, won plus fort** : l’indice dollar est tombé à 104,67 et le won s’est raffermi à 1 314,4 pour un dollar, mais les étrangers ont vendu 775,7 milliards de wons d’actions du KOSPI. La crainte sur le cycle des puces a pesé plus que le change.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,51 % | −1,02 | 0,00 | 0,208 | 8,4 pb | 4,68 % | 5,14 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 2 ans (+11,8 pb), la plus chère le 3 mois (−14,3 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 5,01 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,89 % (4,30–5,48 %) | 4,58 % (3,50–5,65 %) | 42,4 % (± 0,10 pt) | 2,29× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 228 980 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Revoir l’exposition aux puces** : la Bourse coréenne pèse lourd en semi-conducteurs et réagit fortement aux chutes de l’indice américain du secteur. Tant qu’on ne sait pas si le problème d’une entreprise s’étend au secteur, mieux vaut observer que renforcer d’un coup.
- **Risque lié au FOMC** : une hausse de 0,5 point (environ 5 % de probabilité) est peu probable, mais un graphique à points restrictif pourrait encore faire monter les taux courts. Garder de la liquidité en titres courts avant la décision est une stratégie judicieuse.

**Sources :** [Newspim](https://www.newspim.com/news/view/20261207000893), [JBizNews](https://jbiznews.com/stocks-fall-as-nvidia-tesla-lead-declines-before-fed-decision/), [Reuters via Euronext](https://live.euronext.com/en/financial-news/stocks-drop-tesla-nvidia-yields-and-dollar-ease-ahead-fed), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
