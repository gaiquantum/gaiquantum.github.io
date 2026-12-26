---
layout: post
title: "[Données de marché] 22 décembre — KOSPI, actions américaines, taux du Trésor, matières premières, change et calendrier de la semaine de Noël en un coup d’œil"
date: 2026-12-22 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-22-market-data.html
---
## Actions coréennes (clôture du 21 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 290,34** | +139,86 (+2,72 %) |
| KOSDAQ | **759,19** | +12,27 (+1,64 %) |
| USD/KRW | **1 332,4** | −5,7 wons |

La fourchette intrajournalière du KOSPI a été de 5 156,03 à 5 305,79, pour un volume d’échanges de 14 524,5 milliards de wons.

| Achats nets par investisseur | KOSPI | KOSDAQ |
|---|---|---|
| Étrangers | −421,0 Md KRW | −102,5 Md KRW |
| Institutionnels | +1 296,2 Md KRW | +128,4 Md KRW |
| Particuliers | −907,6 Md KRW | +4,6 Md KRW |

Les étrangers ont été vendeurs nets du KOSPI pour la 12e séance consécutive.

| Valeurs clés | Clôture | Variation |
|---|---|---|
| Samsung Electronics | 185 600 KRW | +4,21 % |
| SK hynix | 1 247 000 KRW | +1,80 % |
| Hyundai Motor | 314 000 KRW | +15,23 % |
| Samsung Life | | +7,37 % |
| Samsung C&T | | +6,94 % |

## Actions américaines (clôture du 21 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| Dow Jones | 49 799,83 | +225,20 (+0,45 %) |
| S&P 500 | 7 349,16 | +47,83 (+0,66 %) |
| Nasdaq Composite | 25 017,28 | +129,10 (+0,52 %) |
| Russell 2000 | 2 695,66 | +8,49 (+0,32 %) |
| Semi-conducteurs de Philadelphie | 10 125,62 | −0,67 % |
| VIX | 17,00 | veille 17,39 |
| SPY (ETF S&P 500) | 731,48 $ | +4,09 (+0,56 %) |

| Valeurs clés | Clôture | Variation |
|---|---|---|
| GM | 91,43 $ | +7,44 % |
| Ford | 12,50 $ | +5,40 % |
| Alphabet | 290,16 $ | +2,7 % |
| Broadcom | 399,79 $ | +2,2 % |
| Amazon | 269,62 $ | +2,0 % |
| Microsoft | 458,76 $ | +1,5 % |
| Nvidia | 141,44 $ | +0,2 % |
| AMD | 504,94 $ | −1,5 % |

Indices, VIX et grandes valeurs technologiques : The Company Chronicle ; GM et Ford : aktiencheck ; SPY : FMP.

## Taux du Trésor américain (Trésor, 21 décembre)

| Échéance | Taux | Variation |
|---|---|---|
| 3 mois | 4,45 % | +3 pb |
| 6 mois | 4,65 % | +4 pb |
| 1 an | 4,76 % | +2 pb |
| 2 ans | 4,86 % | +5 pb |
| 5 ans | 4,86 % | +4 pb |
| 10 ans | 5,02 % | +4 pb |
| 30 ans | 5,41 % | +4 pb |

L’écart 10 ans − 2 ans est de +16 pb. Le mouvement s’apparente à une hausse parallèle de toute la courbe.

## Matières premières

| Actif | Prix | Variation | Base |
|---|---|---|---|
| Or à terme | 3 634,70 $ | −43,20 (−1,17 %) | cotation FMP |
| WTI février | environ 81,81 $ | +1,4 % | lundi en fin de journée (The Company Chronicle) |
| Brent février | environ 90,77 $ | +0,8 % | lundi en fin de journée (The Company Chronicle) |

## Calendrier de la semaine

| Date | Événement |
|---|---|
| Mer. 23 | PIB américain définitif du troisième trimestre, inscriptions hebdomadaires au chômage |
| Jeu. 24 | Clôture anticipée des marchés actions américains à 13 h (heure de l’Est) |
| Ven. 25 | Marchés actions américains fermés pour Noël |

## Commentaire

- **Hyundai Motor +15 %, KOSPI +2,7 %** : Hyundai Motor (+15,23 %) et Samsung Electronics (+4,21 %) ont porté l’indice, et aux États-Unis GM (+7,44 %) et Ford (+5,40 %) ont aussi bondi : l’automobile a brillé partout.
- **Une hausse sans les étrangers** : les institutionnels ont acheté 1 300 milliards de wons, les étrangers vendant net pour la 12e séance d’affilée. Comme la semaine précédente, la hausse vient des institutions locales.
- **Hausse parallèle des taux** : les taux du Trésor ont pris environ 4 pb sur toute la courbe, ramenant le 10 ans au-dessus de 5 %, à 5,02 %. Le retour de l’appétit pour le risque a réduit la demande de valeurs refuges.

## Analyse par modèle

Analyse ajoutée le 2026-12-26 avec les seules données publiées à la date de cet article. Les formules et hypothèses du modèle figurent dans [l’article de données de marché du 25 décembre](/fr/posts/2026-12-25-market-data.html).

**① Courbe de Nelson-Siegel**

| Niveau β0 | Pente β1 | Courbure β2 | λ | Erreur (RMSE) | Terme dans 1 an | Terme dans 5 ans |
|---|---|---|---|---|---|---|
| 5,65 % | −1,05 | 0,01 | 0,134 | 9,1 pb | 4,73 % | 5,11 % |

La maturité la moins chère par rapport à la courbe (taux au-dessus de l’ajustement) est le 2 ans (+12,9 pb), la plus chère le 3 mois (−16,9 pb).

**② Prévision du 10 ans par retour à la moyenne (OU)**

Estimé sur le 10 ans mensuel (janvier 2000 à novembre 2026, n=322) : b=0,9786, moyenne de long terme θ=3,11 %, demi-vie d’environ 32 mois. Le point de départ est le 10 ans de cet article, 5,02 %.

| Moyenne à 3 mois (intervalle à 90 %) | Moyenne à 12 mois (intervalle à 90 %) | Probabilité de toucher 5,25 % ou plus en 12 mois | Facteur de réduction de variance |
|---|---|---|---|
| 4,90 % (4,31–5,49 %) | 4,58 % (3,51–5,66 %) | 43,5 % (± 0,10 pt) | 2,31× |

La probabilité repose sur 100 000 trajectoires de Monte-Carlo observées en fin de mois. Les variables antithétiques et une variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », de probabilité connue exactement) donnent la précision d’environ 230 544 trajectoires de Monte-Carlo simple. La moyenne de long terme θ est très marquée par les taux bas des années 2000 et 2010 : cette prévision est donc **un scénario qui suppose que le retour à la moyenne tient**.

## Pistes d’investissement

- **Une réévaluation de l’automobile ?** : la hausse conjointe des constructeurs coréens et américains suggère une réévaluation du secteur. Après un bond de 15 % en un jour, la volatilité augmente : mieux vaut attendre un repli que courir après la hausse.
- **Le 10 ans repasse 5 %** : dans le scénario OU ci-dessous, la probabilité de dépasser 5,25 % en 12 mois dépasse 40 %. Achetez du long progressivement au-dessus de 5 %, sans allonger fortement la duration d’un coup.

**Sources :** [Seoul Shinmun (en coréen)](https://www.seoul.co.kr/news/economy/securities/2026/12/21/20261221500215), [Newspim (en coréen)](https://www.newspim.com/news/view/20261221000944), [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-fourth-gain-10-year-back-above-5-percent-december-21-2026), [aktiencheck](https://aktiencheck.de/en/artikel/sp-500-analyse-des-tages-21-12-2026), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or à terme, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
