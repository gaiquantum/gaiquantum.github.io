---
layout: post
title: "[Recherche] Les investisseurs étrangers voient le KOSPI en dollars — décomposer rendement et volatilité quand actions et devise évoluent ensemble"
date: 2026-12-17 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-17-fx-dollar-return.html
---
Les investisseurs étrangers sont vendeurs nets du KOSPI depuis neuf séances consécutives, et le won est tombé à 1 350 pour un dollar. Pour un étranger qui investit en dollars, la baisse des actions et l’affaiblissement du won **s’additionnent** en pertes. Cette note en expose la structure en formules.

## 1. Le rendement en dollars

Soit \\(S_t\\) le cours won-dollar (wons par dollar) et \\(P_t\\) le KOSPI. L’indice exprimé en dollars vaut \\(P_t/S_t\\), d’où le rendement en dollars

$$1+r^{\$}=\frac{P_1/S_1}{P_0/S_0}=(1+r^{\text{KRW}})\cdot\frac{S_0}{S_1}$$

En rendements logarithmiques, il se décompose simplement en une addition et une soustraction.

$$\ln\frac{P_1/S_1}{P_0/S_0}=\underbrace{\ln\frac{P_1}{P_0}}_{\text{actions}}-\underbrace{\ln\frac{S_1}{S_0}}_{\text{cours en hausse}=\text{won plus faible}}$$

## 2. Les quatre dernières séances

De la clôture du 10 décembre à celle du 16 décembre :

| Élément | 10 décembre | 16 décembre | Variation |
|---|---|---|---|
| KOSPI | 5 351,09 | 5 039,69 | −5,82 % |
| USD/KRW | 1 321,2 wons | 1 350,0 wons | +2,18 % (valeur du won −2,13 %) |
| KOSPI (en dollars) | | | **−7,83 %** |

La perte est de 5,8 % en wons mais de 7,8 % en dollars. Le mouvement de change a creusé la perte d’environ 2 points de pourcentage.

## 3. Décomposer la volatilité — la corrélation est essentielle

La variance du rendement logarithmique \\(r^{\\$}=r_P-r_S\\) vaut

$$\sigma_{\$}^2=\sigma_P^2+\sigma_S^2-2\rho\,\sigma_P\sigma_S$$

où \\(\rho\\) est la corrélation entre les rendements des actions et les variations du change. Lorsque, comme en Corée, le cours de change tend à **monter quand les actions baissent** (won plus faible), \\(\rho<0\\) : le dernier terme devient positif et la volatilité en dollars dépasse la volatilité en wons. Quand les ventes étrangères entraînent à la fois la baisse des actions et celle du won, comme cette semaine, cet effet apparaît directement.

Par exemple, avec \\(\sigma_P=20\%\\), \\(\sigma_S=8\%\\) et \\(\rho=-0{,}4\\),

$$\sigma_{\$}=\sqrt{0{,}20^2+0{,}08^2+2(0{,}4)(0{,}20)(0{,}08)}=\sqrt{0{,}0592}\approx24{,}3\%$$

soit environ 4 points de plus que les 20 % en wons. (Les chiffres sont des hypothèses illustratives.)

## 4. La couverture de change et son coût

Les investisseurs étrangers peuvent éliminer le risque de change avec des contrats à terme. Selon la parité couverte des taux d’intérêt (CIP), le cours à terme à \\(\tau\\) ans vaut

$$F=S_0\cdot\frac{1+i_{\text{KRW}}\tau}{1+i_{\text{USD}}\tau}$$

Avec une couverture, le rendement vaut environ \\(r^{\text{KRW}}+(i_{\text{USD}}-i_{\text{KRW}})\\). Si les taux en wons sont inférieurs aux taux en dollars, \\(F<S_0\\) et l’investisseur étranger couvert gagne l’écart de taux sous forme de **gain de couverture** ; s’ils sont supérieurs, il paie un **coût de couverture**. Avec des taux courts américains autour de 4 % (4,39 % pour le 3 mois du Trésor), cet écart de taux est une variable importante pour la décision de couverture des étrangers et pour leur rendement.

## 5. Points pratiques

- **Juger les flux étrangers à l’aune de la performance en dollars.** Une petite correction en wons peut être une perte importante en dollars.
- **La corrélation entre la devise et les actions tend à se renforcer en période de crise** : un risque calculé avec un \\(\rho\\) estimé en temps normal peut être sous-estimé. Pour le risque de queue, voir [l’article sur la VaR et l’ES](/fr/posts/2026-12-07-var-expected-shortfall.html), et pour les pertes cumulées, [l’article sur les drawdowns](/fr/posts/2026-12-15-drawdown-recovery.html).

**Sources et données :** KOSPI et change du 10 décembre selon [Newspim](https://www.newspim.com/news/view/20261210001022), chiffres du 16 décembre selon [BusinessKorea](https://www.businesskorea.co.kr/news/articleView.html?idxno=283936), taux américain à 3 mois selon le [Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve). Rendements et volatilité calculés par le Centre de recherche avec les formules ci-dessus.

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
