---
layout: post
title: "Bilan de la dernière semaine de novembre — le KOSPI remonte à 5 221, les taux américains stagnent autour de 4,9 %"
date: 2026-11-30 18:00:00 +0900
categories: [board]
tag: "거시변수"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-11-30-weekly-rates-kospi-rebound.html
---
La dernière semaine de novembre a vu le KOSPI rebondir rapidement après une forte baisse, tandis que les taux des bons du Trésor américain stagnaient autour de 4,9 % dans l’attente d’une nouvelle direction.

## KOSPI : clôture à 5 221 grâce aux achats étrangers

- Le 30 novembre, le KOSPI a clôturé à **5 221,17**. Les achats nets des investisseurs étrangers ont soutenu l’indice.
- L’indice, passé brièvement sous 4 700 le 25 novembre, a regagné plus de 500 points en quelques jours seulement.

## Taux des bons du Trésor américain (en %)

| Date | 3 mois | 2 ans | 5 ans | 10 ans | 30 ans |
|---|---|---|---|---|---|
| 25/11 | 4,34 | 4,61 | 4,65 | 4,85 | 5,24 |
| 27/11 | 4,35 | 4,69 | 4,74 | 4,94 | 5,33 |
| 30/11 | 4,32 | 4,74 | 4,76 | 4,93 | 5,31 |

Le 2 ans a pris 13 pb sur la semaine : les taux courts ont bougé les premiers. Nous y voyons le signe que le marché commence à intégrer la possibilité d’un nouveau resserrement de la Fed.

## Points de vigilance

- Première semaine de décembre : JOLTS d’octobre (offres d’emploi), ISM manufacturier de novembre, rapport sur l’emploi de novembre (4/12)
- FOMC les 8 et 9 décembre

## Commentaire

- **Les taux courts ont bougé les premiers** : sur la semaine, le 2 ans a gagné 13 pb et le 10 ans 8 pb. Cet « aplatissement haussier », où les taux courts montent plus vite que les longs, apparaît quand le marché intègre un resserrement supplémentaire de la Fed avant la croissance.
- **Rebond en V du KOSPI** : les achats étrangers ont ramené l’indice de moins de 4 700 le 25 novembre à 5 221. Un rebond aussi rapide après une forte baisse suggère un choc de flux plutôt qu’une dégradation des fondamentaux.
- **Le 10 ans bloqué autour de 4,9 %** : les taux longs n’ont pas choisi de direction juste sous 5 %. Les données d’emploi et d’industrie de la première semaine de décembre devaient trancher.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,46 % | −1,07 | 0,00 | 0,203 | 9,1 pb | 4,58 % | 5,07 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 2 ans (+16,2 pb), la plus chère le 3 mois (−9,5 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à octobre 2026, n=321) : b=0,9790, moyenne de long terme θ=3,13 %, demi-vie d’environ 33 mois. Le point de départ est le 10 ans de cet article, 4,93 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,82 % (4,23–5,41 %) | 4,52 % (3,45–5,60 %) | 35,3 % (± 0,10 pt) | 2,16× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 216 333 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Obligations** : quand le 2 ans monte vite, rien ne presse pour acheter du court. Mieux vaut garder des maturités courtes jusqu’à ce que la trajectoire des taux directeurs se précise, et acheter du long par étapes autour de 5 %.
- **Actions** : un rebond porté par les flux étrangers peut vite s’inverser si les taux américains remontent. Suivre les secteurs prisés des étrangers comme les semi-conducteurs a du sens, mais les positions méritent d’être revues si le 10 ans américain dépasse 5 %.

**Sources :** taux du Trésor américain (données FMP), [Newspim](https://www.newspim.com/news/view/20261202001089), [Seoul Economic Daily (anglais)](https://en.sedaily.com/world/2026/12/02/us-treasury-yields-climb-across-the-board-10-year-tops-5)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
