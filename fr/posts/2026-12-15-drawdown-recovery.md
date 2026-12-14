---
layout: post
title: "[Recherche] Les mathématiques des corrections et des drawdowns — pourquoi une baisse de 10,7 % exige une hausse de 12,0 % pour se rétablir"
date: 2026-12-15 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-15-drawdown-recovery.html
---
Le 14 décembre, le S&P 500 a clôturé 10,7 % sous son record et est repassé en « correction ». Les marchés appellent généralement **correction** une baisse d’au moins 10 % depuis le plus haut, et **marché baissier** (bear market) une baisse d’au moins 20 %. Cette note présente la notion de **drawdown** (baisse depuis le plus haut) qui fonde ces catégories, et explique pourquoi un marché doit monter davantage qu’il n’a baissé pour revenir à son niveau initial.

## 1. Drawdown et drawdown maximal

Soit \\(M_t=\max_{s\le t}P_s\\) le plus haut atteint jusqu’ici par le prix \\(P_t\\). Le drawdown à la date \\(t\\) vaut

$$D_t=1-\frac{P_t}{M_t}$$

Le plus grand drawdown de toute la période est le **drawdown maximal (MDD)**.

$$\mathrm{MDD}=\max_{t}D_t$$

Contrairement à la volatilité, le MDD montre directement « combien on aurait perdu au pire en achetant au sommet », d’où son usage très répandu en pratique. Le **ratio de Calmar**, rendement annuel moyen divisé par le MDD, mesure le rendement par unité de drawdown.

$$\text{Calmar}=\frac{\bar r_{\text{annuel}}}{|\mathrm{MDD}|}$$

## 2. Le rendement nécessaire pour se rétablir

Après un drawdown \\(d\\), le rendement \\(g\\) nécessaire pour retrouver le plus haut précédent est

$$(1-d)(1+g)=1\quad\Rightarrow\quad g=\frac{1}{1-d}-1=\frac{d}{1-d}$$

Plus \\(d\\) est grand, plus \\(g\\) augmente vite par rapport à \\(d\\).

| Drawdown \\(d\\) | Hausse nécessaire \\(g\\) |
|---|---|
| 10 % | 11,1 % |
| 20 % | 25,0 % |
| 30 % | 42,9 % |
| 50 % | 100,0 % |

Sur la base des clôtures du 14 décembre :

| Indice | Baisse depuis le record | Hausse nécessaire pour retrouver le record |
|---|---|---|
| S&P 500 | 10,7 % | 12,0 % |
| Dow Jones | 10,8 % | 12,1 % |
| Russell 2000 | 14,6 % | 17,1 % |
| Nasdaq Composite | 15,5 % | 18,3 % |

## 3. En rendements logarithmiques, tout devient symétrique

En rendements logarithmiques, la baisse et le rétablissement ont la même taille. Un drawdown \\(d\\) a une taille logarithmique \\(\ell=-\ln(1-d)\\), et se rétablir demande exactement \\(\ell\\) de rendement logarithmique. Si le rendement logarithmique annuel attendu est \\(\mu\\), la durée approximative de rétablissement, en ignorant les fluctuations, est

$$T\approx\frac{-\ln(1-d)}{\mu}$$

À titre d’exemple, avec \\(\mu=7\%\\), le drawdown de 10,7 % du S&P 500 (\\(\ell=0{,}113\\)) demanderait environ **1,6 an**, et celui de 15,5 % du Nasdaq (\\(\ell=0{,}168\\)) environ **2,4 ans**. Il s’agit d’une hypothèse illustrative : les rétablissements réels peuvent être beaucoup plus rapides ou plus lents selon la volatilité et la trajectoire des prix.

## 4. Points pratiques

- **Plus de volatilité, des drawdowns plus profonds.** À rendement attendu égal, un actif plus volatil subit plus souvent des drawdowns plus profonds. Pour les variations attendues tirées du VIX, voir [l’article sur le VIX](/fr/posts/2026-12-11-vix-implied-move.html).
- **Le MDD dépend de l’échantillon.** Le MDD tend à augmenter avec la longueur de la période observée : on ne doit pas comparer directement les MDD de stratégies mesurées sur des périodes différentes.
- **À utiliser avec le risque de queue.** Il est utile de combiner les deux : la [VaR et l’Expected Shortfall (ES)](/fr/posts/2026-12-07-var-expected-shortfall.html) pour la distribution des pertes quotidiennes, et le drawdown pour la profondeur des pertes cumulées.

**Sources et données :** les baisses depuis le record de chaque indice proviennent de [The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-back-in-correction-banks-slide-oracle-december-14-2026) (clôtures du 14 décembre) ; les hausses nécessaires et les durées de rétablissement ont été calculées par le Centre de recherche avec les formules ci-dessus.

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
