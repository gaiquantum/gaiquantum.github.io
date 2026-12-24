---
layout: post
title: "[Rapport hebdo] Combinaison de prévisions, rétrécissement vers la moyenne historique et tests de rupture pour la prévision IA de la prime de risque — la moyenne bat-elle la moyenne historique ?"
date: 2026-12-25 06:20:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Centre de recherche"
summary: "Nous avons exécuté les trois étapes fixées la semaine dernière : combinaison des prévisions à un seul prédicteur pour cinq prédicteurs (Rapach, Strauss et Zhou 2010), rétrécissement des modèles IA à mi-chemin vers la moyenne historique, et test de rupture sup-Wald qui repère quand une relation prédictive a changé. La combinaison réduit fortement l’erreur (R²_OS −40,4 % → −6,4 %) sans battre la moyenne historique, et les relations de l’écart CAPE et de l’écart de crédit ont changé de façon significative (seuil 1 %) en 1998–2002. L’allocation reste aux poids de marché 60/15/25."
ko_url: /posts/2026-12-25-weekly-erp-bl-forecast-combination.html
---
Dans le [rapport hebdomadaire de la semaine dernière](/fr/posts/2026-12-18-weekly-erp-bl-model-improvements.html), nous avons appliqué à la prévision IA (Ridge + gradient boosting) de la prime de risque actions américaine (ERP) quatre améliorations fixées à l’avance (rendement des bénéfices CAPE, fenêtre d’apprentissage glissante, contraintes de signe et de monotonie, horizons plus courts) ainsi que l’écart de crédit de la FRED. Même la meilleure combinaison avait un \\(R^2_{OS}=-9{,}8\%\\) hors échantillon et ne battait pas la moyenne historique. Cette semaine, nous avons exécuté tel quel les **trois prochaines étapes** notées alors.

1. **Combinaison de prévisions** — faire la moyenne de plusieurs régressions simples, chacune avec un seul prédicteur (Rapach, Strauss & Zhou 2010)
2. **Rétrécissement vers la moyenne historique** — ramener les prévisions des modèles d’une part fixe vers la moyenne historique
3. **Test de rupture structurelle** — repérer statistiquement quand la relation entre un prédicteur et les rendements a changé

> En bref : la prévision combinée a une erreur bien plus faible que le modèle de base (\\(R^2_{OS}\\) −40,4 % → **−6,4 %**). Le modèle IA combiné (V4) ramené à mi-chemin vers la moyenne historique donne **−1,5 %**, le plus proche de zéro à ce jour, et il est positif sur les trois sous-périodes depuis 2008. Sur toute la période, il ne bat toutefois toujours pas la moyenne historique, et le test de Clark–West n’est pas significatif (p=0,38). Le test de rupture montre que **les relations prédictives de l’écart CAPE (1998-09) et de l’écart de crédit (2002-07) ont changé de façon significative au seuil de 1 %**, ce qui confirme statistiquement l’« inversion de signe de l’écart de crédit » vue la semaine dernière. Le \\(R^2_{OS}\\) glissant sur 60 mois est négatif pour tous les modèles : **cette semaine encore, aucune vue n’est intégrée et les poids de marché 60/15/25 sont conservés**.

## Les résultats en bref

| Étape | Résultat | Cette semaine |
|---|---|---|
| ① Données | Période / dernières entrées | 1990-01 à **2026-12** (décembre = moyenne du mois jusqu’au 23) / écart de rendement −1,08 pt, VIX 20,8, écart de crédit 1,58 pt, 2 ans 4,79 %, 3 mois 4,38 % |
| ② Combinaison | \\(R^2_{OS}\\) à 12 mois (2000-01 à 2025-12, 312 mois) | prédicteurs seuls −8,2 % à −31,1 % → **combinaison équipondérée −6,4 %**, combinaison DMSPE −6,7 %, moyenne des 5 modèles IA −12,2 % |
| ③ Rétrécissement (κ=0,5) | \\(R^2_{OS}\\), même période | V0 −40,4 % → −13,7 %, **V4 −9,8 % → −1,5 %**, moyenne IA −12,2 % → −3,8 % |
| ④ Significativité | p unilatérale de Clark–West | 0,38 à 0,98 — **aucune prévision significative** |
| ⑤ Rupture structurelle | sup-Wald (valeur critique 5 % : 11,79) | **écart CAPE 35,1 (1998-09)** et **écart de crédit 58,6 (2002-07)** significatifs / écart de rendement, pente des taux, VIX non significatifs |
| ⑥ Prévision actuelle | Rendement excédentaire sur 12 mois | V0 de base **+9,49 %** (semaine dernière +8,36 %), combinaison +7,32 %, V4 rétréci +8,12 %, moyenne historique +8,58 % |
| ⑦ Décision | \\(R^2_{OS}\\) glissant sur 60 mois | négatif pour tous les modèles → **pas de vue, 60/15/25 conservé** |

## 1. Mise à jour des données

- **Période :** janvier 1990 à décembre 2026 (444 mois). Les valeurs de décembre sont des **moyennes du mois jusqu’au 23 décembre**. L’indice S&P 500, les bénéfices et le taux à 10 ans sont les valeurs provisoires de décembre de Shiller (indice 7 405,98, 10 ans 5,07 %, CAPE 38,3), inchangées depuis la semaine dernière. Elles seront remplacées par les chiffres définitifs dans le rapport de janvier.
- **VIX :** moyenne de décembre 22,2 → **20,8** (y compris la clôture de 15,73 du 23/12). **Écart de crédit (FRED BAA10Y) :** 1,58 pt, presque inchangé.
- **Correction de la source du taux court :** le taux à 3 mois provenait d’Alpha Vantage TREASURY_YIELD « 3month », qui correspond à la série FRED **DGS3MO** (rendement à maturité constante 3 mois ; octobre 4,23 %, novembre 4,29 %). Le rapport de la semaine dernière l’appelait à tort DTB3 (taux d’escompte des bons à 3 mois). Depuis cette semaine, les valeurs de décembre sont les moyennes mensuelles des données quotidiennes DGS3MO et DGS2 téléchargées directement par l’API FRED (3 mois 4,38 %, 2 ans 4,79 %).
- Aucune nouvelle cible (rendement réalisé 12 mois plus tard) n’est disponible : les scores hors échantillon de V0–V4 sont identiques à ceux de la semaine dernière. Ce qui change, ce sont la **prévision actuelle** et les **nouvelles analyses de combinaison, de rétrécissement et de rupture**.

## 2. Combinaison de prévisions — un prédicteur à la fois, puis la moyenne

Goyal & Welch (2008) ont montré qu’aucun prédicteur ne bat seul la moyenne historique hors échantillon. Rapach, Strauss & Zhou (2010) ont répondu que **faire la moyenne de régressions simples, chacune avec un seul prédicteur,** améliore de façon fiable la performance hors échantillon : le bruit des prévisions individuelles se compense et la prévision combinée est naturellement attirée vers la moyenne historique.

**Protocole (fixé avant de regarder les données)**

- Cinq prédicteurs : écart de rendement (GAP), écart CAPE (CGAP), pente des taux (SLP), VIX, écart de crédit (CS)
- Pour chacun, une régression simple \\(y_{t\to t+12}=a_i+b_i x_{i,t}+e\\), réestimée chaque janvier avec les seules données réalisées à cette date (fenêtre croissante) ; l’échantillon d’apprentissage s’arrête en \\(t-12\\) pour éviter les fuites liées aux cibles à 12 mois qui se chevauchent
- **Combinaison équipondérée :** \\(\hat y^{C}\_t=\frac15\sum\_i \hat y\_{i,t}\\)
- **Combinaison DMSPE :** poids proportionnels à l’inverse des erreurs quadratiques passées, \\(w_{i,t}\propto 1/\sum_{s\le t-12}(y_s-\hat y_{i,s})^2\\) (sans actualisation, θ=1 ; équipondération tant que moins de 60 erreurs sont réalisées)
- **Combinaison IA :** la moyenne des cinq modèles IA de la semaine dernière (V0–V4)
- **Rétrécissement vers la moyenne historique :** \\(\hat y^{S}_t=\bar y_t+\kappa(\hat y_t-\bar y_t)\\), κ=0,5

**Résultats (rendement excédentaire à 12 mois, 2000-01 à 2025-12, 312 mois)**

| Prévision | \\(R^2_{OS}\\) | p CW unilatérale | 2000–07 | 2008–12 | 2013–19 | 2020–26 | Glissant 60 m | Actuelle |
|---|---|---|---|---|---|---|---|---|
| Écart de rendement seul | −18,0 % | 0,75 | −23,7 % | −27,0 % | +10,5 % | +3,1 % | −14,8 % | +7,09 % |
| Écart CAPE seul | −10,7 % | 0,71 | −26,4 % | −3,6 % | **+28,4 %** | +6,7 % | −23,3 % | +4,50 % |
| Pente des taux seule | −8,8 % | 0,89 | −16,4 % | +3,1 % | −2,2 % | −9,9 % | −7,6 % | +8,42 % |
| VIX seul | −8,2 % | 0,98 | −11,6 % | −8,1 % | −10,9 % | +2,7 % | −2,4 % | +8,84 % |
| Écart de crédit seul | −31,1 % | 0,45 | −16,6 % | −79,8 % | −1,2 % | +0,5 % | −1,5 % | +7,77 % |
| **Combinaison équipondérée** | **−6,4 %** | 0,86 | −7,1 % | −13,4 % | +9,4 % | +1,6 % | −9,0 % | **+7,32 %** |
| Combinaison DMSPE | −6,7 % | 0,86 | −7,3 % | −14,2 % | +9,3 % | +1,4 % | −9,2 % | +7,32 % |
| Combinaison IA (moyenne V0–V4) | −12,2 % | 0,65 | −12,6 % | −15,6 % | −26,3 % | +1,3 % | −53,8 % | +9,42 % |
| (réf.) V0 de base | −40,4 % | 0,84 | −17,3 % | −75,5 % | −104,8 % | −18,6 % | −69,5 % | +9,49 % |

- **L’effet de la combinaison est net.** La combinaison équipondérée (−6,4 %) bat même la meilleure des cinq prévisions individuelles (VIX, −8,2 %). L’intérêt de la combinaison est d’atteindre le niveau du « meilleur prédicteur » simplement en faisant la moyenne, sans savoir à l’avance lequel ce sera.
- **La pondération DMSPE est presque identique à l’équipondération** (poids actuels GAP 0,19, CGAP 0,21, SLP 0,21, VIX 0,21, CS 0,18). Les erreurs passées des cinq prédicteurs se ressemblent, donc les poids restent proches de 1/5, ce qui est aussi conforme à la littérature.
- **La moyenne des cinq modèles IA obtient −12,2 %**, bien mieux que V0 mais moins bien que la combinaison de régressions simples. Les cinq modèles IA utilisent les mêmes prédicteurs et se trompent ensemble (erreurs très corrélées) : la moyenne compense peu.
- Néanmoins, **tous les \\(R^2_{OS}\\) sur la période complète sont négatifs**, et en 2000–2012 même la combinaison a perdu face à la moyenne historique. Depuis 2013, la combinaison et l’écart CAPE étaient positifs, mais les dernières valeurs glissantes sur 60 mois sont redevenues négatives.

## 3. Rétrécissement vers la moyenne historique

Une bonne part du succès de la combinaison vient de l’attraction des prévisions vers la moyenne historique. Nous avons donc construit des prévisions rétrécies qui ne font confiance qu’à moitié à chaque modèle IA. κ=0,5 a été fixé à l’avance, et non choisi d’après les données (ce serait du surajustement).

| Prévision | \\(R^2_{OS}\\) initial | \\(R^2_{OS}\\) rétréci | p CW | 2000–07 | 2008–12 | 2013–19 | 2020–26 | Glissant 60 m | Actuelle |
|---|---|---|---|---|---|---|---|---|---|
| V0 de base | −40,4 % | −13,7 % | 0,84 | −3,8 % | −28,1 % | −42,1 % | −5,1 % | −29,2 % | +9,03 % |
| **V4 combiné (CAPE + glissant + contraintes)** | −9,8 % | **−1,5 %** | **0,38** | −9,8 % | **+6,5 %** | **+6,8 %** | **+5,5 %** | −28,5 % | +8,12 % |
| Moyenne des 5 modèles IA | −12,2 % | −3,8 % | 0,65 | −4,3 % | −6,2 % | −8,8 % | +4,1 % | −24,0 % | +9,00 % |

- Le rétrécissement **a fortement relevé le \\(R^2_{OS}\\) de tous les modèles.** Les prévisions des modèles varient beaucoup trop : les erreurs tenaient davantage à l’ampleur qu’à la direction.
- **V4 rétréci, à −1,5 %, est la meilleure de toutes les prévisions testées à ce jour, et il est positif sur chacune des trois sous-périodes depuis 2008.** Presque toute la perte vient de 2000–2007.
- Mais la p de Clark–West (0,38) n’est pas significative et le \\(R^2_{OS}\\) glissant sur 60 mois vaut −28,5 %. Tester de nombreuses variantes et rétrécissements puis retenir le meilleur relève en soi du data mining : **nous ne changeons donc pas de modèle officiel sur ce résultat.** V4 rétréci rejoint V1 (CAPE) comme modèle d’observation publié chaque semaine.

## 4. Test de rupture structurelle — quand les relations ont-elles changé ?

La semaine dernière, la corrélation entre l’écart de crédit et les rendements futurs était de −0,44 dans les années 1990 et de +0,30 à +0,36 ensuite : **le signe s’inversait**. Nous avons vérifié avec le test sup-Wald (Andrews 1993) s’il s’agit du hasard ou d’une vraie rupture structurelle.

$$y_{t\to t+12}=a+b\,x_t+\mathbf 1\{t>\tau\}(\delta_a+\delta_b x_t)+e_t,\qquad H_0:\ \delta_a=\delta_b=0$$

On fait varier la date de rupture \\(\tau\\) sur tous les mois hors des 15 % de chaque extrémité de l’échantillon, on calcule la statistique de Wald (covariance de Newey–West avec 12 retards, pour les cibles à 12 mois qui se chevauchent) et on compare son maximum aux valeurs critiques d’Andrews (2 restrictions : 10 % 10,01, 5 % 11,79, 1 % 15,73). Échantillon : 1990-01 à 2025-12.

| Prédicteur | sup-Wald | Rupture estimée | Pente (avant) | Pente (après) | Verdict |
|---|---|---|---|---|---|
| Écart de rendement | 9,85 | 1999-08 | +3,60 | +2,83 | non significatif |
| **Écart CAPE** | **35,06** | **1998-09** | −7,96 | **+4,46** | **significatif à 1 %** |
| Pente des taux | 9,57 | 1999-01 | −6,29 | +1,63 | non significatif |
| VIX | 7,54 | 2008-12 | −0,17 | +0,59 | non significatif |
| **Écart de crédit** | **58,57** | **2002-07** | **−24,12** | **+5,39** | **significatif à 1 %** |

- **La pente de l’écart de crédit a changé de signe vers juillet 2002** (rendement futur par point d’écart : −24,1 pts → +5,4 pts). C’est la période postérieure qui est conforme à la théorie (un écart large signifie une prime de risque élevée). Cela confirme statistiquement l’interprétation de la semaine dernière : V0, entraîné sur une fenêtre croissante, traînait la relation inverse des années 1990, d’où ses mauvais scores.
- **L’écart CAPE a lui aussi changé de signe vers septembre 1998.** Les valorisations n’ont fonctionné dans le sens normal qu’après la fin de la période « cher et encore en hausse » de la bulle internet.
- Les deux dates de rupture se situent **juste avant le début de l’évaluation hors échantillon (2000-01)**. Pendant tout le début des années 2000, les modèles à fenêtre croissante avaient l’ancienne relation dans l’essentiel de leurs données d’apprentissage, ce qui explique en partie leurs mauvais scores de 2000–2007.
- Attention : ces dates ont été trouvées a posteriori sur l’échantillon complet. Elles n’étaient pas connues en temps réel ; reconstruire un modèle « qui n’utilise que les données d’après 2002 » et recalculer son passé utiliserait donc de l’information future. La semaine prochaine, nous testerons **une règle utilisable en temps réel** (chaque année, appliquer le test aux données disponibles à ce moment et, si une rupture est détectée, couper la fenêtre d’apprentissage après cette date).

## 5. Prévision actuelle et décision Black-Litterman

**Entrées de décembre 2026, prévision du rendement excédentaire sur 12 mois**

| Modèle | Ridge | GBM | Prévision \\(Q\\) | \\(\hat\sigma_e\\) glissant | \\(R^2_{OS}\\) glissant | Décision |
|---|---|---|---|---|---|---|
| V0 de base | +9,05 % | +9,93 % | **+9,49 %** | 14,87 % | −69,5 % | exclu |
| V1 écart CAPE (observé) | +7,98 % | +11,50 % | +9,74 % | 15,05 % | −73,9 % | exclu |
| V2 glissant | +12,08 % | +13,99 % | +13,03 % | 13,40 % | −37,7 % | exclu |
| V3 contraint | +7,35 % | +6,95 % | +7,15 % | 14,90 % | −70,3 % | exclu |
| V4 combiné | +7,51 % | +7,81 % | +7,66 % | 14,81 % | −68,3 % | exclu |
| Combinaison équipondérée | | | +7,32 % | | −9,0 % | exclu |
| V4 rétréci (observé) | | | +8,12 % | | −28,5 % | exclu |
| (réf.) Moyenne historique | | | +8,58 % | | | |

- **La prévision de base a gagné 1,1 pt en une semaine, de +8,36 % à +9,49 %.** Seules la moyenne mensuelle du VIX (22,2 → 20,8) et la pente des taux (0,29 → 0,28 pt) ont changé. Le Ridge a même baissé de 0,55 pt, tandis que **le GBM a bondi de 2,8 pts, de +7,12 % à +9,93 %.** La prévision d’un modèle d’arbres évolue par paliers quand une entrée franchit un seuil appris. Cette instabilité — une petite variation des entrées qui déplace fortement la prévision — est une autre raison de recourir à la combinaison et au rétrécissement.
- La prévision combinée (+7,32 %) est inférieure de 1,3 pt à la moyenne historique (+8,58 %). L’écart de rendement (−1,08 pt : le rendement des bénéfices est inférieur au taux à 10 ans) et l’écart CAPE indiquent des rendements attendus faibles, et l’écart de crédit étroit et le VIX en baisse signifient aussi une prime de risque faible avec les pentes positives d’après la rupture.

**Black-Litterman (Σ, poids de marché, \\(\delta=2{,}5\\), \\(\tau=0{,}05\\) comme dans l’exemple du 04/12)**

| Actif | Équilibre \\(\Pi\\) | \\(\mu_{\text{BL}}\\) a posteriori (avec V0) | \\(\mu_{\text{BL}}\\) a posteriori (avec combinaison) | Poids ±15 pts (avec vue) | **Poids selon la règle** |
|---|---|---|---|---|---|
| Actions américaines | 4,71 % | 7,27 % | 6,39 % | 75 % | **60 %** |
| Actions coréennes | 4,98 % | 7,10 % | | 15 % | **15 %** |
| Bons du Trésor US 10 ans | 0,59 % | 0,72 % | | 10 % | **25 %** |

Toutes les prévisions dépassent le rendement d’équilibre (4,71 %) : quelle que soit celle retenue, le poids des actions américaines irait au plafond de 75 %. Mais **aucun modèle ne passe le filtre (\\(R^2_{OS}\\) glissant > 0) : cette semaine encore, nous conservons les poids de marché 60/15/25.** Le backtest dynamique (2006-01 à 2026-11) n’a pas de nouvelle donnée réalisée et reste celui de la semaine dernière (Sharpe filtré V0 0,79, V1 0,82, 60/40 0,79).

## 6. Probabilité de perte à 12 mois — Monte Carlo à variance réduite

Même méthode que la semaine dernière : rendements log-normaux multivariés, taux sans risque = taux à 3 mois 4,38 %, 40 000 trajectoires. La réduction de variance combine **variables antithétiques** et **variable de contrôle** : l’indicatrice de perte du rendement logarithmique pondéré \\(L=\sum_i w_i\ln(1+R_i)\\), dont la probabilité est connue exactement.

| Portefeuille | Seuil de perte | MC simple (é.-t.) | Antithétique + contrôle (é.-t.) | Facteur de réduction | Trajectoires simples équivalentes |
|---|---|---|---|---|---|
| Règle 60/15/25 | sous 0 % | 27,84 % (0,224 pt) | **27,74 %** (0,046 pt) | **24,0×** | environ 960 000 |
| | −10 % ou pire | 6,91 % (0,127 pt) | **6,97 %** (0,039 pt) | 10,4× | environ 420 000 |
| | −20 % ou pire | 0,65 % (0,040 pt) | **0,63 %** (0,019 pt) | 4,4× | environ 180 000 |
| Avec vue 75/15/10 | sous 0 % | 24,47 % (0,215 pt) | **24,56 %** (0,036 pt) | 36,3× | environ 1,45 million |
| | −10 % ou pire | 7,55 % (0,132 pt) | **7,53 %** (0,032 pt) | 17,2× | environ 690 000 |
| | −20 % ou pire | 1,14 % (0,053 pt) | **1,15 %** (0,017 pt) | 9,7× | environ 390 000 |

| Portefeuille | Rendement moyen 12 mois (MC / exact) | VaR 95 % | ES 95 % |
|---|---|---|---|
| Règle 60/15/25 | 8,44 % / 8,46 % | 11,6 % | 15,7 % |
| Avec vue 75/15/10 | 11,59 % / 11,62 % | 12,5 % | 17,3 % |

- 40 000 trajectoires donnent la précision d’environ 0,96 à 1,45 million de trajectoires simples. Comme la semaine dernière, le facteur diminue dans la queue (−20 %), où les deux indicatrices divergent sur davantage de trajectoires.
- La prévision V0 ayant monté, le rendement attendu « avec vue » est supérieur de 0,6 pt à celui de la semaine dernière, mais la probabilité de perdre 20 % ou plus double presque (0,63 % → 1,15 %) et l’ES se dégrade de 1,6 pt. Prendre ce risque sur une vue qui n’a pas passé la validation n’est pas justifié.

## 7. Synthèse et tâches de la semaine prochaine

1. **La combinaison de prévisions fonctionne.** La moyenne de cinq prévisions à un seul prédicteur fait passer le \\(R^2_{OS}\\) de −40,4 % (modèle de base) à −6,4 %, mieux même que le meilleur prédicteur seul. Les poids DMSPE sont presque égaux à l’équipondération.
2. **Le rétrécissement vers la moyenne historique améliore tous les modèles.** V4 rétréci est le meilleur à ce jour (−1,5 %) et positif sur chaque sous-période depuis 2008, mais sur toute la période il ne bat pas encore la moyenne historique et n’est pas significatif.
3. **Le test de rupture montre que les relations de l’écart CAPE (1998-09) et de l’écart de crédit (2002-07) ont changé au seuil de 1 %.** L’apprentissage en fenêtre croissante prolonge la relation d’avant la rupture, ce qui explique en partie les mauvais scores.
4. La prévision de base a bougé de 1,1 pt sur une petite variation du VIX à cause du GBM — une raison de plus de ne pas utiliser directement la prévision d’un seul modèle comme vue.
5. **L’allocation reste aux poids de marché 60/15/25.** Modèles d’observation : V1 (écart CAPE) et V4 rétréci.
6. Prochaines tâches :
   - **Données définitives de décembre** (indice et bénéfices définitifs de Shiller, VIX et taux du mois complet) — premier rapport de janvier
   - **Une règle de rupture en temps réel :** chaque année, appliquer sup-Wald aux données alors disponibles et, en cas de rupture significative, couper la fenêtre d’apprentissage après celle-ci ; appliquer aussi une fenêtre glissante (120 mois) aux prévisions combinées
   - Comparer un κ fixe (0,5) à un κ estimé en temps réel (mis à jour chaque année à partir des seules erreurs passées)

## Téléchargements {#download}

[📦 Télécharger les fichiers combinaison de prévisions et ruptures ERP·BL (zip, environ 4,7 Mo)](/downloads/erp-bl-weekly-2026-12-25.zip)

- **ERP_BL_Weekly_2026-12-25.xlsx** — la structure de la semaine dernière (synthèse, données réelles, validation hors échantillon, prévisions des variantes, tests d’amélioration, BL, backtest dynamique, Monte Carlo) et les feuilles de calcul (écart de crédit, CAPE, Ridge, arbres GBM, calcul des prévisions) mises à jour avec les données jusqu’au 23 décembre, plus deux nouvelles feuilles.
  - **예측결합 / combinaison (nouvelle)** — à chaque réestimation annuelle, les coefficients des régressions simples des cinq prédicteurs sont calculés par les formules `INTERCEPT` et `SLOPE` ; chaque mois, prévisions individuelles, combinaison équipondérée (`AVERAGE`), poids DMSPE (`SUMXMY2` pour les erreurs quadratiques passées) et rétrécissement sont des formules de cellule. \\(R^2_{OS}\\) et \\(R^2_{OS}\\) glissant sont aussi des formules. Écart maximal avec Python d’environ 10⁻¹⁴.
  - **구조변화 / rupture structurelle (nouvelle)** — statistique sup-Wald, date de rupture estimée, pentes avant et après, comparaison aux valeurs critiques (formules) et graphique du chemin de la statistique de Wald selon la date candidate.
- **erp_bl_weekly.py** — code complet avec combinaison, DMSPE, rétrécissement et test sup-Wald (clé FRED lue dans la variable d’environnement FRED_API_KEY)
- **build_excel.py**, **calc_sheets.py**, **comb_sheets.py**, **data/** (CSV bruts), **README.txt**, **requirements.txt**

🔒 L’archive est chiffrée en AES-256 ; demandez le mot de passe au centre de recherche. L’outil d’extraction intégré de Windows ne gère pas l’AES : utilisez **7-Zip** ou **Bandizip** (**Keka** sur Mac).

**Sources des données :** [données S&P 500 de Shiller (datasets/s-and-p-500)](https://github.com/datasets/s-and-p-500), [CBOE VIX (datasets/finance-vix)](https://github.com/datasets/finance-vix), FRED [DGS2](https://fred.stlouisfed.org/series/DGS2), [DGS3MO](https://fred.stlouisfed.org/series/DGS3MO) et [BAA10Y](https://fred.stlouisfed.org/series/BAA10Y)

**Références :** Rapach, Strauss & Zhou (2010), *Out-of-Sample Equity Premium Prediction: Combination Forecasts and Links to the Real Economy* ; Stock & Watson (2004), *Combination Forecasts of Output Growth in a Seven-Country Data Set* ; Andrews (1993), *Tests for Parameter Instability and Structural Change with Unknown Change Point* ; Pesaran & Timmermann (2002), *Market Timing and Return Prediction under Model Instability* ; Goyal & Welch (2008) ; Clark & West (2007) ; Campbell & Thompson (2008) ; Black & Litterman (1992) ; Glasserman (2003).

> Ce rapport est fourni à des fins de recherche et d’information et ne constitue pas une recommandation d’achat ou de vente d’un produit financier. Les backtests et simulations sur données historiques ne garantissent pas les performances futures.
