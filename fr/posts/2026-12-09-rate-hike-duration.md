---
layout: post
title: "[Recherche] De combien une hausse de 0,25 point fait-elle varier le prix des obligations et des actions ? — Duration, convexité et modèle de Gordon"
date: 2026-12-09 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-09-rate-hike-duration.html
---
Ce soir, le FOMC devrait relever son taux directeur de 0,25 point. Voici pourquoi, et de combien, le prix des obligations et des actions varie quand les taux montent, expliqué à l’aide de la **duration** et du **modèle de croissance de Gordon**.

## 1. Obligations : duration et convexité

Quand le rendement d’une obligation de prix \\(P(y)\\) varie de \\(\Delta y\\), un développement de Taylor donne

$$\frac{\Delta P}{P}\approx -D_{\mathrm{mod}}\,\Delta y+\tfrac12\,C\,(\Delta y)^2,\qquad D_{\mathrm{mod}}=\frac{D_{\mathrm{Mac}}}{1+y/m}$$

où \\(D_{\mathrm{Mac}}\\) est la duration de Macaulay, moyenne des dates des flux pondérée par leur valeur actuelle ; \\(m\\) le nombre de coupons par an ; et \\(C=\frac{1}{P}\frac{\partial^2P}{\partial y^2}\\) la convexité.

**Exemple** : une obligation à 10 ans achetée au pair, avec un coupon (semestriel) égal au rendement du 10 ans du 8 décembre, soit 5,01 %, donne les résultats suivants.

| Élément | Valeur |
|---|---|
| Duration de Macaulay | 7,99 ans |
| Duration modifiée | 7,79 |
| Convexité | 73,6 |

| Variation du rendement | Duration seule | Duration + convexité | Réévaluation exacte |
|---|---|---|---|
| +0,25 pt | −1,95 % | −1,92 % | −1,92 % |
| +1,00 pt | −7,79 % | −7,42 % | −7,44 % |

Pour de petites variations, la duration seule suffit, mais plus le mouvement de taux est important, plus la correction de convexité compte. Notons toutefois qu’une hausse du taux directeur ne fait pas monter les taux longs d’autant. Le 8 décembre encore, le 2 ans a pris 4 pb alors que le 10 ans est resté inchangé.

## 2. Actions : le modèle de Gordon

Si le dividende de l’an prochain \\(D_1\\) croît indéfiniment au taux \\(g\\) et que le taux d’actualisation est \\(r\\),

$$P_0=\frac{D_1}{r-g},\qquad \frac{\partial P_0/\partial r}{P_0}=-\frac{1}{r-g}$$

La « duration » d’une action est donc \\(1/(r-g)\\) : plus \\(r-g\\) est faible (plus l’action est une valeur de croissance), plus elle est sensible aux taux. Si le taux d’actualisation augmente de 0,25 point à croissance inchangée :

| \\(r-g\\) | Duration de l’action \\(1/(r-g)\\) | Variation du prix (exacte) |
|---|---|---|
| 3 % | 33,3 | −7,69 % |
| 4 % | 25,0 | −5,88 % |
| 5 % | 20,0 | −4,76 % |

Autrement dit, pour la même hausse de 0,25 point, le prix des actions peut réagir bien plus fortement que celui d’une obligation à 10 ans (−1,9 %).

## 3. Points pratiques

- **Une hausse déjà anticipée fait peu bouger les prix.** Les calculs ci-dessus portent sur une variation inattendue du taux d’actualisation. Si les marchés intègrent déjà une hausse à 95 %, le vrai choc viendra du « dot plot » et de la trajectoire future.
- Le taux d’actualisation \\(r\\) est la somme du taux sans risque et de la prime de risque actions (ERP). Même si les taux montent, les cours peuvent tenir si l’ERP se réduit (voir l’[article sur la prime de risque actions](/fr/posts/2026-12-03-equity-risk-premium.html)).
- Si une hausse de taux fait craindre un ralentissement économique, \\(g\\) baisse aussi, ce qui élargit encore \\(r-g\\) : un double effet. Les raisons pour lesquelles taux courts et taux longs évoluent différemment sont expliquées dans l’[article sur la courbe des taux](/fr/posts/2026-12-01-yield-curve-basics.html).

**Sources et données :** rendements de l’exemple tirés des [taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve) (8 décembre) ; anticipations du FOMC selon [Vistap Global](https://vistapglobal.com/wall-street-closes-higher-as-tech-rebounds-ahead-of-wednesdays-fed-decision-daily-market-summary-for-tuesday-december-8-2026-amzn-ant-bug-eprx-gs-googl-modd-nvda-okta-panw-sail-ser/). Les chiffres des tableaux ont été calculés par le Centre de recherche à l’aide des formules ci-dessus.

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
