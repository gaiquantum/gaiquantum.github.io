---
layout: post
title: "[Recherche] Les cours réagissent aux changements d’anticipations, pas aux résultats — surprises de résultats (SUE) et effet prix des révisions de croissance"
date: 2026-12-21 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-21-earnings-expectations.html
---
Vendredi dernier, Micron a publié un **chiffre d’affaires trimestriel record (63,61 milliards de dollars)**, et pourtant son action a reculé de **6,2 %**. Sa prévision de 68,0 milliards pour le trimestre suivant implique une croissance médiane de 6,9 %, bien inférieure aux 17,3 % du trimestre précédent (The Company Chronicle). Cette note explique, à l’aide de deux outils, pourquoi de bons résultats peuvent faire baisser un titre.

## 1. Bénéfice inattendu standardisé (SUE)

Le marché ne réagit pas au **niveau** des résultats mais à l’**écart par rapport aux attentes**. La mesure standardisée de cet écart est le SUE (Standardized Unexpected Earnings).

$$\text{SUE}_{i,t}=\frac{E_{i,t}-\mathbb{E}_{t-1}\!\left[E_{i,t}\right]}{\sigma_i}$$

Ici, \\(E_{i,t}\\) est le bénéfice effectif de l’entreprise \\(i\\) au trimestre \\(t\\), \\(\mathbb{E}\_{t-1}[E\_{i,t}]\\) le consensus juste avant la publication et \\(\sigma_i\\) l’écart type des bénéfices inattendus passés. Même un résultat record donne un SUE négatif si le consensus était plus élevé.

Bernard et Thomas (1989) ont mis en évidence la **dérive post-publication (PEAD)** : les titres au SUE le plus élevé continuent de dégager des rendements excédentaires pendant des mois après la publication, et ceux au SUE le plus faible évoluent en sens inverse. Le marché n’intègre pas une information nouvelle d’un seul coup.

## 2. L’effet prix d’une révision de croissance

Pour Micron, le problème tenait à la **croissance du trimestre suivant** plutôt qu’aux résultats du trimestre. Le modèle de croissance de Gordon en montre la sensibilité.

$$P_0=\frac{D_1}{r-g}$$

\\(r\\) est le rendement exigé et \\(g\\) le taux de croissance à long terme. Si \\(D_1\\) est inchangé et que la croissance est révisée de \\(g_0\\) à \\(g_1\\),

$$\frac{P_1}{P_0}=\frac{r-g_0}{r-g_1},\qquad \frac{\partial \ln P_0}{\partial g}=\frac{1}{r-g}$$

Le terme \\(1/(r-g)\\) joue le rôle de la **duration** de l’action. Plus \\(r-g\\) est petit, c’est-à-dire plus les attentes de croissance sont élevées, plus le cours bouge pour une même révision de croissance.

## 3. Un exemple hypothétique

Supposons un rendement exigé \\(r=10\%\\) et une baisse de la croissance de 0,5 point. Les chiffres ci-dessous illustrent le concept de façon hypothétique et ne constituent pas des estimations pour une entreprise donnée.

| Attente de croissance | \\(g_0\\) | \\(g_1\\) | \\(r-g_0\\) | \\(r-g_1\\) | Variation du cours |
|---|---|---|---|---|---|
| Faible croissance | 3,0 % | 2,5 % | 7,0 % | 7,5 % | −6,7 % |
| Moyenne | 6,0 % | 5,5 % | 4,0 % | 4,5 % | −11,1 % |
| Forte croissance | 8,0 % | 7,5 % | 2,0 % | 2,5 % | −20,0 % |

Pour une même baisse de 0,5 point, le titre à forte croissance recule presque trois fois plus que le titre à faible croissance. C’est pourquoi les valeurs de l’IA et des puces, très attendues, sont si sensibles aux prévisions.

## 4. Points pratiques

- **Lisez les résultats par rapport au consensus.** L’expression « résultats record » ne dit pas à elle seule dans quel sens le titre évoluera.
- **Les prévisions et les révisions de croissance comptent souvent davantage que les chiffres du trimestre**, en particulier pour les valeurs de croissance chèrement valorisées dont \\(r-g\\) est faible.
- **Les taux d’intérêt entrent dans la même formule.** Quand le rendement exigé \\(r\\) monte, \\(r-g\\) s’élargit et les cours baissent. C’est par ce canal que la forte hausse du taux américain à 2 ans la semaine dernière pèse sur les valeurs de croissance.
- Pour le risque extrême, voir la [note sur la VaR et l’ES](/fr/posts/2026-12-07-var-expected-shortfall.html) ; pour les pertes cumulées, la [note sur les drawdowns](/fr/posts/2026-12-15-drawdown-recovery.html).

**Sources et données :** les résultats, prévisions et cours de Micron proviennent de [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-nasdaq-up-1-9-percent-sp500-3-3-percent-week-micron-falls-6-2-percent-december-18-2026). Pour le SUE et la PEAD, voir Bernard, V. L. et J. K. Thomas (1989), « Post-Earnings-Announcement Drift: Delayed Price Response or Risk Premium? », *Journal of Accounting Research* 27 ; pour le modèle de Gordon, Gordon, M. J. (1959), « Dividends, Earnings, and Stock Prices », *Review of Economics and Statistics* 41. Les chiffres du tableau sont un exemple hypothétique calculé par le Centre de recherche à l’aide des formules ci-dessus.

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
