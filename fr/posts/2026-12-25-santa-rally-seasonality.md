---
layout: post
title: "[Recherche] Le rallye de Noël existe-t-il ? — tester les effets calendaires et le piège des tests multiples"
date: 2026-12-25 07:30:00 +0900
categories: [board]
tag: "지식·학술"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-25-santa-rally-seasonality.html
---
Chaque fin d’année, on parle du « rallye du Père Noël » (Santa Claus rally). Le *Stock Trader's Almanac* de Hirsch le définit comme une hausse sur **les cinq dernières séances de décembre et les deux premières de janvier**, soit sept séances au total. Mais le fait que les actions aient fait mieux que la moyenne sur une période suffit-il à rendre l’effet « réel » ? Examinons-le statistiquement.

## 1. Tester la saisonnalité par une régression sur variable indicatrice

Pour les rendements quotidiens \\(R_t\\), on régresse sur une variable indicatrice \\(D_t\\) égale à 1 pendant la période étudiée et à 0 sinon.

$$R_t=a+b\,D_t+\varepsilon_t$$

\\(\hat b\\) est égal à « rendement moyen de la période étudiée moins rendement moyen du reste ». Plus simplement, on peut prendre un rendement par an pour la période étudiée, soit \\(n\\) observations. Avec une moyenne \\(\bar R_S\\), un écart type \\(s\\) et un rendement normal attendu \\(\mu_0\\) pour une période de même longueur,

$$t=\frac{\bar R_S-\mu_0}{s/\sqrt{n}}$$

et \\(\lvert t\rvert>1{,}96\\) est significatif au seuil de 5 %.

## 2. Le piège des tests multiples

Le problème est que les chercheurs **ne testent pas le seul rallye de Noël**. Si l’on examine \\(K\\) fenêtres calendaires, comme l’effet janvier, le changement de mois, le jour de la semaine ou la veille des jours fériés, et que l’on retient la plus convaincante, au moins une a de bonnes chances de paraître significative même en l’absence de tout effet. Sur \\(K\\) tests indépendants, la probabilité qu’au moins un soit significatif par hasard est

$$P(\text{fausses découvertes}\ge 1)=1-(1-\alpha)^K$$

Avec \\(\alpha=5\%\\) et \\(K=20\\), elle est d’environ **64 %**. La correction la plus simple est le seuil de Bonferroni.

$$\alpha^{*}=\frac{\alpha}{K}=\frac{0{,}05}{20}=0{,}0025\quad\Rightarrow\quad \lvert t\rvert>3{,}02$$

## 3. Un exemple hypothétique

**Supposons** que le rendement excédentaire annuel (par rapport à la normale) sur la fenêtre de sept séances soit en moyenne de 1,0 point sur \\(n=70\\) ans. Les chiffres ci-dessous sont une illustration hypothétique et non des statistiques réelles d’indice.

| Écart type supposé \\(s\\) | \\(t\\) | Test unique (1,96) | Bonferroni \\(K=20\\) (3,02) |
|---|---|---|---|
| 2,5 % | 3,35 | Significatif | Significatif |
| 3,0 % | 2,79 | Significatif | Non significatif |
| 4,0 % | 2,09 | Significatif | Non significatif |

Avec la même moyenne de 1 point, une forte variabilité d’une année à l’autre fait disparaître la significativité dès que l’on tient compte de la recherche parmi de nombreux effets calendaires.

## 4. Points pratiques

- **Validation hors échantillon** : vérifiez si l’effet persiste après sa première publication. McLean et Pontiff (2016) ont montré que les rendements des anomalies publiées dans les revues académiques diminuent fortement après publication.
- **Coûts de transaction** : même avec peu d’opérations, le glissement et les impôts peuvent facilement effacer le rendement excédentaire moyen d’un effet de sept séances.
- **Correction des tests multiples** : Bonferroni est conservateur ; pour évaluer plusieurs stratégies à la fois, relever le seuil de \\(t\\) autour de 3, comme le proposent Harvey, Liu et Zhu (2016), est un point de départ.
- N’utilisez la saisonnalité que comme **information conditionnelle**, et mesurez séparément les chocs d’événements, comme les nouvelles politiques, avec la méthode de la [note sur les études d’événements](/fr/posts/2026-12-23-event-study.html).

**Sources et données :** la définition du rallye suit Hirsch, *Stock Trader's Almanac*. Sur les tests multiples et l’atténuation des anomalies, voir Harvey, C. R., Y. Liu et H. Zhu (2016), « …and the Cross-Section of Expected Returns », *Review of Financial Studies* 29(1), et McLean, R. D. et J. Pontiff (2016), « Does Academic Research Destroy Stock Return Predictability? », *Journal of Finance* 71(1). Les chiffres du tableau sont un exemple hypothétique calculé par le Centre de recherche à l’aide des formules ci-dessus.

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
