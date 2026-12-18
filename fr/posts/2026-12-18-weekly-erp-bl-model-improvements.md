---
layout: post
title: "[Rapport hebdo] Cinq tests d’amélioration de la prévision IA de la prime de risque et Black-Litterman — CAPE, fenêtres glissantes et contraintes de signe battent-ils la moyenne historique ?"
date: 2026-12-18 18:30:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Centre de recherche"
summary: "La semaine dernière, notre modèle IA de prime de risque ne battait pas la moyenne historique sur données réelles. Cette semaine, nous avons appliqué une à une les améliorations fixées à l’avance (rendement des bénéfices CAPE, fenêtre d’apprentissage glissante, contraintes de signe et de monotonie, horizons plus courts). La combinaison CAPE + contraintes fait passer le R² hors échantillon de −26,4 % à −9,4 %, mais il reste négatif et le test de Clark–West n’est pas significatif : aucune vue Black-Litterman n’est donc utilisée et les pondérations de marché sont maintenues. Les probabilités de perte à 12 mois sont calculées par Monte-Carlo avec réduction de variance."
ko_url: /posts/2026-12-18-weekly-erp-bl-model-improvements.html
---
Dans [le rapport hebdomadaire de la semaine dernière](/fr/posts/2026-12-11-weekly-erp-black-litterman-real-data.html), nous avons prévu la prime de risque actions (ERP) américaine avec un ensemble IA (Ridge + gradient boosting) et l’avons utilisée comme vue Black-Litterman sur des données réelles de 1990 à 2026. Le \\(R^2_{OS}\\) hors échantillon était de −26,4 %, pire que la moyenne historique. Cette semaine, nous avons testé les quatre « prochaines améliorations » listées alors, **exactement comme elles avaient été fixées à l’avance**.

> L’essentiel d’abord : même la meilleure combinaison (rendement des bénéfices CAPE + fenêtre glissante de 120 mois + contraintes de signe et de monotonie) n’atteint qu’un \\(R^2_{OS}\\) de **−9,4 %**, toujours sous la moyenne historique, et sa p-valeur de Clark–West est de 0,37, non significative. Les cinq modèles ont un \\(R^2_{OS}\\) glissant sur 60 mois négatif : selon notre règle, **aucune vue n’est utilisée cette semaine non plus et les pondérations de marché 60/15/25 sont maintenues**. Le CAPE et les contraintes de signe ont toutefois réduit l’écart d’erreur de près de moitié, et un backtest filtré a battu le 60/40. La façon de lire ce résultat est le point clé de la semaine.

## Les résultats en un coup d’œil

| Étape | Résultat | Cette semaine |
|---|---|---|
| ① Données | Période / dernières entrées | 1990.01–**2026.12** (décembre = moyenne du mois jusqu’au 16) / écart de rendement −1,08 pt, CAPE 38,3, VIX 22,2 |
| ② Tests d’amélioration | \\(R^2_{OS}\\) à 12 mois (2000.01–2025.12, 312 mois) | Référence −26,4 % → CAPE −13,1 % · contraintes −14,2 % · glissante −39,6 % · **combiné −9,4 %** |
| ③ Significativité | p-valeur unilatérale de Clark–West | 0,37–0,98 — **aucune variante n’est significative** |
| ④ Horizon | \\(R^2_{OS}\\) à 1, 3 et 12 mois (référence) | −8,4 % / −21,1 % / −26,4 % |
| ⑤ Prévision actuelle | Rendement excédentaire à 12 mois \\(Q\\) | Référence **+6,99 %** (semaine dernière +8,08 %), variantes de +5,3 % à +15,5 % |
| ⑥ Décision | Vue utilisée seulement si \\(R^2_{OS}\\) glissant \\(>0\\) | Négatif pour les cinq → **pondérations de marché 60/15/25 maintenues** |
| ⑦ Risque | Probabilité de perte à 12 mois (MC à variance réduite) | 27,8 % (≤ −10 % : 7,0 %, VaR95 11,7 %, ES95 15,7 %) |

---

## 1. Mise à jour des données

Les sources et définitions sont les mêmes que la semaine dernière (S&P 500, bénéfices, dividendes et taux à 10 ans de Shiller ; VIX du CBOE ; données sources FRED pour les taux à 2 ans et à 3 mois). Cette semaine, la dernière entrée est constituée des **données de décembre 2026 depuis le début du mois** (jusqu’au 16 décembre). Elles seront remplacées par les chiffres définitifs la semaine prochaine. L’écart de crédit (Moody’s Baa) manque encore, faute d’accès à FRED.

**Dernières entrées (décembre 2026, depuis le début du mois)**

| Variable | Valeur | Position dans la distribution 1990–2025 |
|---|---|---|
| Rendement des bénéfices \\(E/P\\) (décalage de publication de 3 mois) | 3,99 % | |
| 10 ans / 2 ans / 3 mois | 5,07 % / 4,78 % / 4,36 % | |
| Écart de rendement \\(E/P-y_{10}\\) | **−1,08 pt** | 34 % inférieurs |
| CAPE / rendement des bénéfices CAPE | 38,3 / 2,57 % | |
| Écart CAPE \\(1/\text{CAPE}-y_{10}\\) | **−2,50 pt** | 17 % inférieurs |
| 10 ans − 2 ans | +0,29 pt | 29 % inférieurs |
| VIX, moyenne mensuelle | 22,2 | 28 % supérieurs |

Mesurées au CAPE (cours rapporté à la moyenne sur 10 ans des bénéfices réels), les actions paraissent encore plus chères qu’avec l’écart de rendement. La moyenne des bénéfices sur 10 ans, moins sensible au cycle qu’une seule année, est nettement inférieure aux bénéfices actuels. Le CAPE est une valeur calculée, pas une observation : nous l’avons donc calculé directement à partir des données sources de Shiller (cours, bénéfices, IPC) comme « prix réel ÷ moyenne des bénéfices réels des 120 mois précédents » (mise à jour du 18/12).

## 2. Plan des tests — exactement comme fixé la semaine dernière

| Variante | Ce qui change | Justification |
|---|---|---|
| **V0 référence** | Identique au 11/12 (écart de rendement, 10 ans−2 ans, VIX, fenêtre croissante) | Point de comparaison |
| **V1 écart CAPE** | Écart de rendement → \\(1/\text{CAPE}-y_{10}\\) | Élimine le bruit d’une seule année de bénéfices (Campbell & Shiller 1998) |
| **V2 fenêtre glissante** | Fenêtre croissante → 120 derniers mois seulement | S’adapte plus vite à des relations qui changent dans le temps |
| **V3 contraintes de signe/monotonie** | Coefficients Ridge \\(\ge0\\), GBM monotone croissant, prévisions plancher à 0 | Bloque les signes contraires à la théorie (Campbell & Thompson 2008) |
| **V4 combinée** | V1 + V2 + V3 | |

Tout le reste est inchangé (walk-forward, réestimation annuelle, purge de 12 mois, référence = moyenne historique jusqu’à la date). La Ridge contrainte en signe est résolue par moindres carrés non négatifs (NNLS) sur des variables standardisées.

$$\min_{\beta\ge0}\ \sum_t\big(y_t-\bar y-z_t^\top\beta\big)^2+\lambda\lVert\beta\rVert^2,\qquad \hat y_t^{\,\text{CT}}=\max(\hat y_t,0)$$

**Test de significativité.** Pour vérifier si un \\(R^2_{OS}\\) positif pourrait n’être que de la chance, nous avons ajouté le test de Clark–West (2007), le test standard lorsque la référence (moyenne historique) est emboîtée dans le modèle concurrent.

$$f_t=(y_t-\bar y_t)^2-\Big[(y_t-\hat y_t)^2-(\bar y_t-\hat y_t)^2\Big],\qquad t_{CW}=\frac{\bar f}{\widehat{\text{se}}_{NW}(\bar f)}$$

Comme les rendements cumulés sur 12 mois se chevauchent, l’erreur type utilise Newey–West avec 11 retards.

## 3. Résultats — mieux, mais toujours négatif

**Cible à 12 mois, hors échantillon 2000.01–2025.12 (312 mois)**

| Variante | RMSE | \\(R^2_{OS}\\) | Corr. prévision–réalisé | Taux de bonne direction | \\(t\\) CW | p unilatérale |
|---|---|---|---|---|---|---|
| Moyenne historique (référence) | 17,31 % | 0,0 % | – | – | – | – |
| V0 référence | 19,46 % | −26,4 % | −0,29 | 65,4 % | −2,07 | 0,98 |
| V1 écart CAPE | 18,41 % | −13,1 % | −0,19 | 71,5 % | −0,44 | 0,67 |
| V2 glissante 120 mois | 20,45 % | −39,6 % | −0,20 | 62,2 % | −1,18 | 0,88 |
| V3 contraintes signe/monotonie | 18,50 % | −14,2 % | −0,24 | 76,3 % | −0,34 | 0,64 |
| **V4 combinée** | **18,10 %** | **−9,4 %** | −0,08 | 66,3 % | **+0,34** | **0,37** |

**\\(R^2_{OS}\\) de l’ensemble par période**

| Variante | 2000–2007 | 2008–2012 | 2013–2019 | 2020–2025 |
|---|---|---|---|---|
| V0 référence | −26,0 % | −36,5 % | −24,7 % | −10,1 % |
| V1 écart CAPE | −28,7 % | −5,9 % | **+14,0 %** | **+8,9 %** |
| V2 glissante | −40,2 % | −43,3 % | −111,3 % | +0,1 % |
| V3 contraintes | −19,1 % | −8,3 % | +2,8 % | −17,6 % |
| V4 combinée | −22,4 % | +5,0 % | −2,3 % | +0,5 % |

Comment lire ces chiffres :

- **L’écart CAPE apporte la plus forte amélioration.** Depuis 2013, son \\(R^2_{OS}\\) est devenu positif (+14,0 %, +8,9 %). Comme le montre le tableau des corrélations ci-dessous, l’écart de rendement a perdu son pouvoir prédictif après 2013 (+0,05), tandis que l’écart CAPE a conservé +0,17.
- **Les contraintes de signe** réduisent aussi fortement l’erreur. Le coefficient de la pente des taux est négatif sur l’échantillon d’apprentissage ; avec la contrainte il devient nul, ce qui revient à retirer la variable. Cela corrige le problème signalé la semaine dernière : un signe qui « s’inverse entre la période d’apprentissage et la suivante ».
- **La fenêtre glissante a aggravé les choses.** Avec une cible de 12 mois qui se chevauche, 120 mois ne contiennent qu’une dizaine d’observations indépendantes, d’où des estimations instables. Le −111 % de 2013–2019 vient de la reprise telle quelle de la relation des années de crise 2000.
- **2000–2007 est fortement négatif pour toutes les variantes.** Les modèles ont abordé le krach des valeurs Internet avec des relations apprises pendant le marché haussier des années 1990, et aucune correction simple n’a sauvé cette période.

**Corrélation des variables avec le rendement excédentaire des 12 mois suivants, par période**

| Période | Écart de rendement | Écart CAPE | 10 ans−2 ans | VIX | Rendement excédentaire moyen à 12 mois |
|---|---|---|---|---|---|
| 1990–1999 | +0,37 | **−0,29** | −0,36 | +0,12 | 12,6 % |
| 2000–2012 | +0,34 | **+0,64** | +0,39 | +0,18 | 2,0 % |
| 2013–2026 | +0,05 | **+0,17** | −0,12 | +0,29 | 12,1 % |

L’écart CAPE avait lui aussi le signe opposé dans les années 1990 (les actions devenaient toujours plus chères, mais les rendements restaient élevés). C’est pourquoi les prévisions du début des années 2000, apprises sur les dix premières années, ont été mauvaises ; c’est la principale raison pour laquelle le \\(R^2_{OS}\\) global est négatif.

### Et avec des horizons plus courts ?

| Cible | Mois hors échantillon | \\(R^2_{OS}\\) V0 (p) | \\(R^2_{OS}\\) V4 (p) |
|---|---|---|---|
| 1 mois | 323 | −8,4 % (0,90) | −8,7 % (0,89) |
| 3 mois | 321 | −21,1 % (0,96) | −20,6 % (0,87) |
| 12 mois | 312 | −26,4 % (0,98) | −9,4 % (0,37) |

Aux horizons courts, la taille du \\(R^2_{OS}\\) diminue mais son signe ne change pas. Les rendements mensuels sont si bruités que l’erreur du modèle comme celle de la référence augmentent. Nous avons vérifié que des cibles à 1 et 3 mois ne sont pas la solution.

## 4. Prévision actuelle et décision Black-Litterman

**Entrées de décembre 2026, prévisions du rendement excédentaire à 12 mois**

| Variante | Ridge | GBM | Ensemble \\(Q\\) | \\(\hat\sigma_e\\) glissant | \\(R^2_{OS}\\) glissant | Décision |
|---|---|---|---|---|---|---|
| V0 référence | +7,79 % | +6,18 % | **+6,99 %** | 14,07 % | −51,8 % | Exclue |
| V1 écart CAPE | +5,55 % | +5,00 % | +5,27 % | 13,57 % | −41,3 % | Exclue |
| V2 glissante | +13,20 % | +17,88 % | +15,54 % | 14,79 % | −67,9 % | Exclue |
| V3 contraintes | +7,63 % | +6,92 % | +7,27 % | 14,93 % | −71,1 % | Exclue |
| V4 combinée | +10,57 % | +10,79 % | +10,68 % | 14,84 % | −69,0 % | Exclue |
| (Réf.) moyenne historique | | | +8,58 % | | | |

Les statistiques glissantes utilisent les 60 erreurs réalisées des prévisions faites de 2021.01 à 2025.12.

- **La prévision de référence a baissé de 1,09 pt, de +8,08 % la semaine dernière à +6,99 %.** Sur ce total, 0,82 pt vient de l’ajout à l’apprentissage d’une seule nouvelle cible réalisée (celle qui commence en décembre 2025 : +5,5 % réalisé contre +11,9 % prévu à l’époque), et 0,27 pt du changement des entrées (écart de rendement en légère hausse, VIX de 23,7 à 22,2). Le GBM, en particulier, a beaucoup bougé, de +8,10 % à +6,18 %. **Qu’une seule observation déplace autant la prévision est en soi une raison de ne pas utiliser ce modèle comme vue.**
- D’une variante à l’autre, les prévisions vont de +5,3 % à +15,5 %. Avec les mêmes données, le choix du modèle change la réponse de près d’un facteur trois. En calculant le CAPE directement à partir des données sources plutôt qu’en reprenant la valeur publiée par Shiller (arrondie à deux décimales), la prévision GBM de V1 est passée de +4,12 % à +5,00 %. Être ébranlé par une si petite différence d’entrée montre, là encore, l’instabilité du modèle à arbres.
- Contributions Ridge du modèle de référence : écart de rendement −1,51 pt, VIX +0,56 pt, pente des taux +0,17 pt. Comme la semaine dernière, le VIX élevé compense en partie le signal d’actions chères.

**Black-Litterman (Σ, pondérations de marché, \\(\delta=2,5\\), \\(\tau=0,05\\) comme dans l’exemple du 04/12)**

| Actif | Équilibre \\(\Pi\\) | \\(\mu_{\text{BL}}\\) a posteriori (avec la vue V0) | Pondérations ±15 pt (avec la vue) | **Pondérations selon la règle** |
|---|---|---|---|---|
| Actions américaines | 4,71 % | 5,99 % | 75 % | **60 %** |
| Actions coréennes | 4,98 % | 6,04 % | 15 % | **15 %** |
| Bons du Trésor US 10 ans | 0,59 % | 0,66 % | 10 % | **25 %** |

Avec la vue, le rendement attendu des actions américaines se déplace de 56 % vers \\(Q\\) et la pondération atteint le plafond (75 %). À titre de référence, le \\(Q=5,27\%\\) du modèle CAPE (V1) n’est que légèrement supérieur à l’équilibre de 4,71 % : même utilisé, il ne relèverait la pondération des actions américaines que de 2,6 pt, à 62,6 %. **Dans les deux cas, la conclusion de la semaine est de garder les pondérations de marché.**

## 5. Backtest Black-Litterman dynamique — comparaison des variantes

Nous avons fait tourner les cinq modèles comme la semaine dernière (deux actifs, actions américaines et Trésor US 10 ans ; ±15 pt autour de 60/40 ; Σ et Ω glissants chaque mois ; filtre = vue utilisée seulement si le \\(R^2_{OS}\\) glissant \\(>0\\)). La période va de 2006.01 à 2026.11 (251 mois).

| Stratégie | Rendement excédentaire annuel | Volatilité annuelle | Sharpe | Perte maximale | Mois avec filtre actif |
|---|---|---|---|---|---|
| 60/40 fixe | 5,98 % | 7,52 % | **0,79** | −29,2 % | – |
| V0 toujours / filtrée | 6,16 % / 6,01 % | 8,66 % / 7,61 % | 0,71 / **0,79** | −35,7 % / −29,2 % | 13,5 % |
| V1 toujours / filtrée | 6,33 % / **6,46 %** | 8,82 % / 7,90 % | 0,72 / **0,82** | −35,5 % / −29,2 % | 43,0 % |
| V2 toujours / filtrée | 5,96 % / 5,98 % | 8,86 % / 7,64 % | 0,67 / 0,78 | −36,9 % / −29,2 % | 5,6 % |
| V3 toujours / filtrée | 6,61 % / 6,25 % | 9,25 % / 7,83 % | 0,72 / 0,80 | −37,8 % / −29,2 % | 40,6 % |
| V4 toujours / filtrée | 6,52 % / 5,62 % | 9,18 % / 8,19 % | 0,71 / 0,69 | −37,8 % / −35,2 % | 54,6 % |
| (Réf.) 100 % actions US | 9,33 % | 12,74 % | 0,73 | −50,2 % | – |

- **« Toujours utiliser la vue » fait moins bien que le 60/40 pour les cinq modèles** (Sharpe 0,67–0,72). La pondération actions est restée au plafond 61 à 82 % des mois, ce qui a creusé la perte de 2008.
- **Avec le filtre, V1 (CAPE) atteint un Sharpe de 0,82, devant le 60/40 (0,79).** Son filtre a été actif 108 mois, en 2015–2019 et 2021–2026, avec un ratio d’information de 0,46 et une erreur de suivi de 1,0 % par rapport au 60/40.
- Nous ne faisons pas pour autant de V1 le modèle officiel. ① Choisir le meilleur de cinq est en soi une forme de surapprentissage ; ② le \\(R^2_{OS}\\) hors échantillon reste négatif et Clark–West n’est pas significatif ; ③ un écart de Sharpe de 0,03 est difficile à distinguer statistiquement sur 20 ans. À l’inverse, V4 avait le meilleur \\(R^2_{OS}\\) mais le pire backtest filtré (0,69). **C’est un exemple de pourquoi il ne faut pas choisir un modèle sur un seul indicateur.**
- Ce qui vaut pour toutes les variantes : le filtre a ramené presque à zéro les dégâts des mauvais modèles (V0, V2 et V3 filtrés ≈ 60/40). La conclusion de la semaine dernière tient pour chaque variante.

## 6. Probabilité de perte à 12 mois — Monte-Carlo à variance réduite

Nous avons simulé la distribution du rendement du portefeuille à 12 mois pour les pondérations actuelles de la règle (60/15/25) et pour celles « si la vue avait été utilisée » (75/15/10). Les rendements des actifs sont log-normaux multivariés ; les rendements attendus valent le taux sans risque (3 mois, 4,36 %) plus l’équilibre \\(\Pi\\) (le \\(\mu_{\text{BL}}\\) a posteriori lorsque la vue est utilisée).

**Réduction de variance** (règle du centre : toute simulation de Monte-Carlo utilise une technique de réduction de variance)

1. **Variables antithétiques** : \\(Z\\) et \\(-Z\\) utilisés par paires
2. **Variable de contrôle** : la somme pondérée des log-rendements \\(L=\sum_i w_i\ln(1+R_i)\\) est exactement normale, donc \\(P(L<c)\\) est connue analytiquement. Elle est très corrélée à l’indicatrice de perte \\(\mathbf 1\{R_p<c\}\\) ; nous l’utilisons comme contrôle.

$$\hat p_{CV}=\frac1n\sum_{k=1}^n\Big[Y_k-\hat\beta\big(X_k-\Phi\big(\tfrac{\ln(1+c)-m_L}{s_L}\big)\big)\Big],\qquad Y_k=\mathbf 1\{R_{p,k}<c\},\ X_k=\mathbf 1\{L_k<\ln(1+c)\}$$

**Résultats (40 000 trajectoires)**

| Portefeuille | Seuil de perte | MC simple (erreur type) | Antithétique + contrôle (erreur type) | Réduction de variance | Trajectoires simples équivalentes |
|---|---|---|---|---|---|
| Règle 60/15/25 | sous 0 % | 27,91 % (0,224 pt) | **27,81 %** (0,046 pt) | **24,3×** | environ 970 000 |
| | −10 % ou pire | 6,93 % (0,127 pt) | **7,00 %** (0,039 pt) | 10,6× | environ 420 000 |
| | −20 % ou pire | 0,65 % (0,040 pt) | **0,63 %** (0,020 pt) | 4,2× | environ 170 000 |
| Avec vue 75/15/10 | sous 0 % | 27,19 % (0,222 pt) | **27,11 %** (0,038 pt) | 34,7× | environ 1 390 000 |
| | −10 % ou pire | 8,78 % (0,141 pt) | **8,82 %** (0,030 pt) | 21,6× | environ 860 000 |
| | −20 % ou pire | 1,43 % (0,059 pt) | **1,43 %** (0,018 pt) | 11,5× | environ 460 000 |

| Portefeuille | Rendement moyen à 12 mois (MC / exact) | VaR 95 % | ES 95 % |
|---|---|---|---|
| Règle 60/15/25 | 8,42 % / 8,44 % | 11,7 % | 15,7 % |
| Avec vue 75/15/10 | 10,32 % / 10,34 % | 13,5 % | 18,2 % |

- Les variables antithétiques seules ne réduisent la variance que d’environ 1,6× (la survenue d’une perte n’est pas symétrique). **L’essentiel de la réduction vient de la variable de contrôle, dont la probabilité est connue exactement.** Plus on va loin dans la queue (−20 %), plus les deux indicatrices divergent sur certaines trajectoires, et plus le facteur de réduction baisse.
- Utiliser la vue augmente le rendement attendu de 1,9 pt, mais fait plus que doubler la probabilité d’une perte de 20 % ou plus, de 0,63 % à 1,43 %, et dégrade l’ES de 2,5 pt. Ce rendement attendu plus élevé n’existe que si l’on fait confiance à **la vue d’un modèle qui a échoué à la validation**.

## 7. Synthèse et semaine prochaine

1. Nous avons testé les quatre améliorations fixées à l’avance. **L’écart CAPE et les contraintes de signe ont aidé, la fenêtre glissante a nui et les horizons plus courts n’ont rien changé.**
2. Même la meilleure combinaison, à \\(R^2_{OS}=-9,4\%\\), ne bat pas la moyenne historique et n’est pas statistiquement significative. **L’allocation reste aux pondérations de marché 60/15/25.**
3. Le Black-Litterman filtré a évité de grosses pertes pour toutes les variantes et, avec le modèle CAPE, a même battu le 60/40. En raison du risque de sélection a posteriori, nous ne changeons pas de modèle officiel ; **V1 sera présenté chaque semaine comme modèle en observation**.
4. Prochaines étapes :
   - **Combinaison de prévisions et rétrécissement vers la moyenne historique** (Rapach, Strauss & Zhou 2010) : moyenne de plusieurs prévisions au lieu d’un seul modèle, ramenée vers la moyenne historique pour réduire la variance
   - Mise à jour avec les chiffres définitifs de décembre ; recalcul avec l’écart de crédit là où FRED est accessible
   - Un **test de rupture structurelle** pour détecter les périodes, comme les années 1990, où la relation s’inverse

## Télécharger les documents {#download}

[📦 Télécharger les documents des tests d’amélioration ERP·BL (zip, environ 4 Mo)](/downloads/erp-bl-weekly-2026-12-18.zip)

- **ERP_BL_Weekly_2026-12-18.xlsx** — feuilles résumé, données réelles, validation hors échantillon, BL et backtest dynamique (structure de la semaine dernière, désormais jusqu’à décembre en cours), plus trois nouvelles feuilles : **prévisions des variantes, tests d’amélioration et Monte-Carlo**. Le \\(R^2_{OS}\\) de chaque variante, le rendement des bénéfices CAPE, les cibles à 1, 3 et 12 mois et la probabilité exacte de la variable de contrôle (NORM.S.DIST) sont des formules actives. (Les prévisions des modèles réestimés chaque année, les statistiques de Clark–West et les résultats MC sont des valeurs calculées en Python.)
- **Feuilles de calcul ajoutées (mise à jour du 18/12)** — **CAPE** (prix réel ÷ moyenne des bénéfices réels des 120 mois précédents, à partir des données sources de Shiller ; le CAPE est une valeur calculée, pas une observation), **Ridge** (coefficients calculés par formules à partir des moyennes, écarts types et corrélations à chaque réestimation), **arbres GBM** (seuils et valeurs des feuilles des 150 arbres appris, pour 28 réestimations), **Prévisions** (prévisions mensuelles Ridge, GBM et ensemble en formules, à moins de 10⁻¹⁴ des valeurs Python). Les variantes V1–V4 et les cibles à 1 et 3 mois sont calculées de la même façon dans les feuilles **Ridge des variantes, arbres GBM des variantes et prévisions des variantes** (pour la Ridge contrainte en signe, les formules retiennent, parmi les solutions sur les 7 sous-ensembles de variables, celle dont tous les coefficients sont ≥ 0 et dont l’objectif est le plus petit)
- **erp_bl_weekly.py** — code complet : walk-forward des cinq variantes, test de Clark–West, Black-Litterman, backtest dynamique et Monte-Carlo à variance réduite
- **build_excel.py**, **data/** (CSV sources), **README.txt**, **requirements.txt**

🔒 Ce fichier zip est chiffré en AES-256. Pour obtenir le mot de passe, contactez le Centre de recherche. L’outil de décompression intégré à Windows ne prend pas en charge le chiffrement AES : ouvrez-le avec **7-Zip** ou **Bandizip** (**Keka** sur Mac).

**Sources des données :** [Données S&P 500 de Shiller (datasets/s-and-p-500)](https://github.com/datasets/s-and-p-500), [CBOE VIX (datasets/finance-vix)](https://github.com/datasets/finance-vix), données sources [FRED DGS2](https://fred.stlouisfed.org/series/DGS2) et [DTB3](https://fred.stlouisfed.org/series/DTB3) (via Alpha Vantage)

**Références :** Campbell & Shiller (1998), *Valuation Ratios and the Long-Run Stock Market Outlook* ; Campbell & Thompson (2008), *Predicting Excess Stock Returns Out of Sample* ; Clark & West (2007), *Approximately Normal Tests for Equal Predictive Accuracy in Nested Models* ; Goyal & Welch (2008) ; Rapach, Strauss & Zhou (2010), *Out-of-Sample Equity Premium Prediction: Combination Forecasts and Links to the Real Economy* ; Black & Litterman (1992) ; Glasserman (2003), *Monte Carlo Methods in Financial Engineering*.

> Ce rapport est fourni à des fins de recherche et d’information uniquement et ne constitue pas une recommandation d’achat ou de vente d’un produit financier. Les résultats de backtest et de simulation fondés sur des données historiques ne garantissent pas les performances futures.
