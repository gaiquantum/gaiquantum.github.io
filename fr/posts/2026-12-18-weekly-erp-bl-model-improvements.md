---
layout: post
title: "[Rapport hebdo] Cinq tests d’amélioration de la prévision IA de la prime de risque et Black-Litterman — CAPE, fenêtres glissantes et contraintes de signe battent-ils la moyenne historique ?"
date: 2026-12-18 18:30:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Centre de recherche"
summary: "La semaine dernière, notre modèle IA de prime de risque ne battait pas la moyenne historique sur données réelles. Cette semaine, nous avons appliqué une à une les améliorations fixées à l’avance (rendement des bénéfices CAPE, fenêtre d’apprentissage glissante, contraintes de signe et de monotonie, horizons plus courts) et ajouté l’écart de crédit (Baa − 10 ans, FRED) comme quatrième variable de tous les modèles. Avec l’écart de crédit, le R² hors échantillon du modèle de base se dégrade (−40,4 %) ; la combinaison CAPE + contraintes est la meilleure à −9,8 %, mais reste négative et le test de Clark–West n’est pas significatif : aucune vue Black-Litterman n’est donc utilisée et les pondérations de marché sont maintenues. Les probabilités de perte à 12 mois sont calculées par Monte-Carlo avec réduction de variance."
ko_url: /posts/2026-12-18-weekly-erp-bl-model-improvements.html
---
Dans le [rapport hebdomadaire de la semaine dernière](/fr/posts/2026-12-11-weekly-erp-black-litterman-real-data.html), nous avons prévu la prime de risque des actions américaines (ERP) avec un ensemble IA (Ridge + gradient boosting) et l’avons utilisée comme vue Black-Litterman sur des données réelles de 1990 à 2026. Le \\(R^2_{OS}\\) hors échantillon était de −26,4 %, moins bon que la moyenne historique. Cette semaine, nous avons testé les quatre « prochaines améliorations » fixées alors, **exactement comme prévu à l’avance**. Nous avons aussi obtenu **l’écart de crédit (Baa de Moody’s − Trésor 10 ans, FRED BAA10Y)**, absent jusqu’ici faute d’accès, et l’avons ajouté comme quatrième variable des cinq modèles (mise à jour du 18/12).

> En bref : l’ajout de l’écart de crédit dégrade le modèle de base, dont le \\(R^2_{OS}\\) passe de −26,4 % à **−40,4 %**. La meilleure combinaison (rendement des bénéfices CAPE + fenêtre glissante de 120 mois + contraintes de signe et de monotonie) atteint **−9,8 %**, toujours en dessous de la moyenne historique, avec une p-valeur de Clark–West de 0,38, non significative. Les cinq modèles ont un \\(R^2_{OS}\\) glissant sur 60 mois négatif ; selon notre règle, **nous n’ajoutons donc toujours aucune vue et conservons les pondérations de marché 60/15/25**. Le CAPE et les contraintes de signe réduisent nettement les erreurs, et un backtest avec filtre bat le 60/40. Comment interpréter ce résultat est le cœur de ce rapport.

## Résultats en un coup d’œil

| Étape | Sortie | Cette semaine |
|---|---|---|
| ① Données | Période / dernière entrée | 1990.01–**2026.12** (décembre = moyenne du mois jusqu’au 16) / écart de rendement −1,08 pt, CAPE 38,3, VIX 22,2, **écart de crédit 1,58 pt** |
| ② Tests d’amélioration | \\(R^2_{OS}\\) à 12 mois (2000.01–2025.12, 312 mois) | Base −40,4 % → CAPE −17,8 % · contraintes −14,2 % · glissante −31,8 % · **combiné −9,8 %** |
| ③ Effet de l’écart de crédit | Même modèle, sans → avec écart | Base −26,4 % → −40,4 %, combiné −9,4 % → −9,8 % (seule la fenêtre glissante s’améliore) |
| ④ Significativité | p-valeur unilatérale de Clark–West | 0,38–0,84 — **aucune variante significative** |
| ⑤ Horizon | \\(R^2_{OS}\\) à 1/3/12 mois (base) | −12,0 % / −28,8 % / −40,4 % |
| ⑥ Prévision actuelle | Rendement excédentaire à 12 mois \\(Q\\) | Base **+8,36 %** (semaine dernière +8,08 %), variantes de +7,3 % à +13,1 % |
| ⑦ Décision | Vue utilisée seulement si \\(R^2_{OS}\\) glissant \\(>0\\) | Les cinq sont négatifs → **pondérations de marché 60/15/25 conservées** |
| ⑧ Risque | Probabilité de perte à 12 mois (MC à variance réduite) | 27,8 % (≤ −10 % : 7,0 %, VaR95 11,7 %, ES95 15,7 %) |

---

## 1. Mise à jour des données

Sources et définitions inchangées (Shiller : S&P 500, bénéfices, dividendes, taux 10 ans ; CBOE VIX ; données sources FRED pour les taux 2 ans et 3 mois). La dernière entrée est cette semaine **décembre 2026 en cours de mois** (jusqu’au 16 décembre) ; elle sera remplacée par les valeurs définitives la semaine prochaine.

**Ajout de l’écart de crédit.** Via l’API FRED, nous avons téléchargé l’écart quotidien entre le rendement des obligations Baa de Moody’s et le Trésor 10 ans (BAA10Y) depuis 1989, et retenu comme valeur mensuelle **la moyenne des jours ouvrés du mois**. L’écart de crédit rémunère le risque de défaut et de liquidité exigé par les investisseurs obligataires ; la théorie et les études empiriques concluent en général qu’un écart plus large (plus d’aversion au risque) va de pair avec des rendements excédentaires des actions plus élevés ensuite (Fama & French 1989).

**Dernières entrées (décembre 2026, en cours de mois)**

| Variable | Valeur | Position dans la distribution 1990–2025 |
|---|---|---|
| Rendement des bénéfices \\(E/P\\) (décalage de publication de 3 mois) | 3,99 % | |
| 10 ans / 2 ans / 3 mois | 5,07 % / 4,78 % / 4,36 % | |
| Écart de rendement \\(E/P-y_{10}\\) | **−1,08 pt** | 34 % inférieurs |
| CAPE / rendement des bénéfices CAPE | 38,3 / 2,57 % | |
| Écart CAPE \\(1/\text{CAPE}-y_{10}\\) | **−2,50 pt** | 17 % inférieurs |
| 10 ans − 2 ans | +0,29 pt | 29 % inférieurs |
| VIX moyenne mensuelle | 22,2 | 28 % supérieurs |
| **Écart de crédit Baa − 10 ans** | **1,58 pt** | **10 % inférieurs** (moyenne 2,29 pt, plage 1,29–6,01 pt) |

Mesurées au CAPE (prix rapporté aux bénéfices réels moyens sur 10 ans), les actions paraissent encore plus chères qu’à l’écart de rendement, car les bénéfices moyens sur 10 ans, moins sensibles au cycle, sont nettement inférieurs aux bénéfices actuels. Le CAPE est une valeur calculée et non observée ; nous le calculons nous-mêmes à partir des données brutes de Shiller (prix, bénéfices, IPC) : prix réel ÷ moyenne des bénéfices réels des 120 mois précédents. L’écart de crédit se situe lui aussi dans les 10 % les plus bas depuis 1990 : le marché du crédit rémunère, lui aussi, très peu le risque.

## 2. Protocole — exactement celui fixé la semaine dernière

| Variante | Ce qui change | Justification |
|---|---|---|
| **V0 base** | Variables du 11/12 (écart de rendement, 10 ans − 2 ans, VIX) + écart de crédit, fenêtre croissante | Référence |
| **V1 écart CAPE** | Écart de rendement → \\(1/\text{CAPE}-y_{10}\\) | Élimine le bruit des bénéfices annuels (Campbell & Shiller 1998) |
| **V2 fenêtre glissante** | Fenêtre croissante → 120 derniers mois seulement | S’adapte plus vite aux relations changeantes |
| **V3 contraintes de signe/monotonie** | Coefficients Ridge \\(\ge0\\), GBM monotone croissant, prévision plancher à 0 | Bloque les signes contraires à la théorie (Campbell & Thompson 2008) |
| **V4 combiné** | V1 + V2 + V3 | |

Les cinq modèles utilisent l’écart de crédit comme quatrième variable. Tout le reste (walk-forward, ré-estimation annuelle, purge de 12 mois, référence = moyenne historique jusqu’à la date) est inchangé. La Ridge sous contrainte de signe est résolue par moindres carrés non négatifs (NNLS) sur variables standardisées. Les quatre variables ont un signe théorique positif (écart plus grand, courbe plus pentue, VIX et écart de crédit plus élevés ⇒ rendements excédentaires futurs plus élevés).

$$\min_{\beta\ge0}\ \sum_t\big(y_t-\bar y-z_t^\top\beta\big)^2+\lambda\lVert\beta\rVert^2,\qquad \hat y_t^{\,\text{CT}}=\max(\hat y_t,0)$$

**Test de significativité.** Pour vérifier qu’un \\(R^2_{OS}\\) positif n’est pas dû au hasard, nous avons ajouté le test de Clark–West (2007), standard lorsque la référence (moyenne historique) est emboîtée dans le modèle concurrent.

$$f_t=(y_t-\bar y_t)^2-\Big[(y_t-\hat y_t)^2-(\bar y_t-\hat y_t)^2\Big],\qquad t_{CW}=\frac{\bar f}{\widehat{\text{se}}_{NW}(\bar f)}$$

Les rendements cumulés sur 12 mois se chevauchent ; l’erreur type utilise donc Newey–West avec 11 retards.

## 3. Résultats — mieux, mais toujours négatif

**Cible à 12 mois, hors échantillon 2000.01–2025.12 (312 mois), écart de crédit inclus**

| Variante | RMSE | \\(R^2_{OS}\\) | Corr. prévision–réalisé | Taux de bonne direction | CW \\(t\\) | p unilatérale |
|---|---|---|---|---|---|---|
| Moyenne historique (référence) | 17,31 % | 0,0 % | – | – | – | – |
| V0 base | 20,51 % | −40,4 % | −0,22 | 60,9 % | −0,99 | 0,84 |
| V1 écart CAPE | 18,78 % | −17,8 % | −0,08 | 69,6 % | +0,10 | 0,46 |
| V2 glissante 120 mois | 19,87 % | −31,8 % | −0,11 | 60,9 % | −0,19 | 0,58 |
| V3 signe/monotonie | 18,50 % | −14,2 % | −0,23 | 76,6 % | −0,34 | 0,63 |
| **V4 combiné** | **18,13 %** | **−9,8 %** | −0,09 | 66,3 % | **+0,30** | **0,38** |

**\\(R^2_{OS}\\) de l’ensemble par période**

| Variante | 2000–2007 | 2008–2012 | 2013–2019 | 2020–2025 |
|---|---|---|---|---|
| V0 base | −17,3 % | −75,5 % | −104,8 % | −18,6 % |
| V1 écart CAPE | −22,7 % | −21,8 % | −8,8 % | +0,5 % |
| V2 glissante | −20,4 % | −43,3 % | −156,5 % | **+9,3 %** |
| V3 contraintes | −19,1 % | −8,3 % | +2,8 % | −17,5 % |
| V4 combiné | −22,4 % | +4,6 % | −2,5 % | −0,8 % |

### Effet de l’ajout de l’écart de crédit

| Variante | Sans écart | Avec écart | Variation |
|---|---|---|---|
| V0 base | −26,4 % | −40,4 % | **−14,0 pt** |
| V1 écart CAPE | −13,1 % | −17,8 % | −4,7 pt |
| V2 glissante | −39,6 % | −31,8 % | **+7,8 pt** |
| V3 contraintes | −14,2 % | −14,2 % | 0 (coefficient bloqué à 0) |
| V4 combiné | −9,4 % | −9,8 % | −0,4 pt |

**Corrélation de chaque variable avec le rendement excédentaire des 12 mois suivants, par période**

| Période | Écart de rendement | Écart CAPE | 10 ans − 2 ans | VIX | Écart de crédit | Rendement excédentaire moyen à 12 mois |
|---|---|---|---|---|---|---|
| 1990–1999 | +0,37 | **−0,29** | −0,36 | +0,12 | **−0,44** | 12,6 % |
| 2000–2012 | +0,34 | **+0,64** | +0,39 | +0,18 | +0,30 | 2,0 % |
| 2013–2026 | +0,05 | **+0,17** | −0,12 | +0,29 | +0,36 | 12,1 % |

Lecture :

- **Contrairement aux attentes, l’écart de crédit dégrade le modèle de base.** Depuis 2000, sa corrélation a le signe positif attendu (+0,30, +0,36), mais dans les années 1990, première période d’apprentissage, elle était de −0,44 : les actions ont le plus progressé à la fin des années 1990, quand les écarts étaient étroits. Le modèle à fenêtre croissante a appris ce signe inversé et s’est lourdement trompé en 2008–2019 (−104,8 % en 2013–2019).
- **La fenêtre glissante et les contraintes de signe corrigent ce problème.** V2, qui n’utilise que les 120 derniers mois, oublie vite la période de signe inversé et gagne même 7,8 pt avec l’écart ; son \\(R^2_{OS}\\) depuis 2020 devient positif à +9,3 %. V3, sous contrainte de signe, bloque le coefficient de l’écart à 0 avec la fenêtre croissante : ses résultats sont identiques à ceux sans écart.
- **L’écart CAPE reste la plus forte amélioration** (−40,4 % → −17,8 %). L’écart de rendement a perdu son pouvoir prédictif après 2013 (+0,05), tandis que l’écart CAPE a gardé +0,17. Mais l’écart CAPE avait lui aussi le signe inverse dans les années 1990, quand les actions devenaient toujours plus chères tout en rapportant beaucoup.
- **2000–2007 est fortement négatif pour toutes les variantes.** Les relations apprises pendant le marché haussier des années 1990 ont rencontré le krach des valeurs internet, et aucune correction simple ne sauve cette période. Que les relations des dix premières années aient été l’inverse de celles qui ont suivi est la principale raison du \\(R^2_{OS}\\) global négatif.

### Et avec des horizons plus courts ?

| Cible | Mois OOS | V0 \\(R^2_{OS}\\) (p) | V4 \\(R^2_{OS}\\) (p) |
|---|---|---|---|
| 1 mois | 323 | −12,0 % (0,92) | −9,7 % (0,93) |
| 3 mois | 321 | −28,8 % (0,84) | −20,9 % (0,88) |
| 12 mois | 312 | −40,4 % (0,84) | −9,8 % (0,38) |

Aux horizons courts, le \\(R^2_{OS}\\) diminue en valeur absolue mais garde son signe : les rendements mensuels sont si bruités que les erreurs du modèle comme de la référence augmentent. Les cibles courtes ne sont pas la solution.

## 4. Prévision actuelle et décision Black-Litterman

**Entrées de décembre 2026, prévisions de rendement excédentaire à 12 mois**

| Variante | Ridge | GBM | Ensemble \\(Q\\) | \\(\hat\sigma_e\\) glissant | \\(R^2_{OS}\\) glissant | Décision |
|---|---|---|---|---|---|---|
| V0 base | +9,60 % | +7,12 % | **+8,36 %** | 14,87 % | −69,5 % | exclue |
| V1 écart CAPE | +8,71 % | +8,10 % | +8,41 % | 15,05 % | −73,9 % | exclue |
| V2 glissante | +12,22 % | +13,90 % | +13,06 % | 13,40 % | −37,7 % | exclue |
| V3 contraintes | +7,63 % | +6,95 % | +7,29 % | 14,90 % | −70,3 % | exclue |
| V4 combiné | +7,82 % | +7,81 % | +7,82 % | 14,81 % | −68,3 % | exclue |
| (réf.) moyenne historique | | | +8,58 % | | | |

Les indicateurs glissants utilisent les 60 erreurs réalisées des prévisions faites en 2021.01–2025.12.

- **La prévision de base de +8,36 % est proche de celle de la semaine dernière (+8,08 %), mais son contenu est tout autre.** Sans l’écart de crédit, les mêmes données donnent +6,99 %. L’écart ajoute 1,37 pt parce que le modèle a appris dans les années 1990 un **coefficient négatif** (−3,5 pt par point d’écart) : l’écart étroit actuel (1,58 pt) **relève** donc la prévision, à l’inverse de la théorie.
- Contributions Ridge du modèle de base : écart de rendement −1,97 pt, pente −0,62 pt, VIX +1,11 pt, **écart de crédit +2,51 pt**. À l’inverse, V4, estimé sur les 120 derniers mois, obtient le coefficient positif attendu (+10,6 pt par point) : l’écart étroit **abaisse** sa prévision de 5,5 pt. La même variable est utilisée en sens opposés selon la période d’apprentissage.
- Les prévisions vont de +7,3 % à +13,1 % selon la variante. Qu’une observation ou une variable fasse autant bouger la prévision est en soi **la raison de ne pas utiliser ce modèle comme vue**.

**Black-Litterman (Σ, pondérations de marché, \\(\delta=2,5\\), \\(\tau=0,05\\) comme dans l’exemple du 04/12)**

| Actif | Équilibre \\(\Pi\\) | \\(\mu_{\text{BL}}\\) a posteriori (avec vue V0) | Pondérations ±15 pt (avec vue) | **Pondérations selon la règle** |
|---|---|---|---|---|
| Actions US | 4,71 % | 6,67 % | 75 % | **60 %** |
| Actions coréennes | 4,98 % | 6,60 % | 15 % | **15 %** |
| Trésor US 10 ans | 0,59 % | 0,69 % | 10 % | **25 %** |

Avec la vue, le rendement attendu des actions US se déplace de 54 % vers \\(Q\\) et la pondération atteint le plafond de 75 %. Les cinq modèles donnent tous un \\(Q\\) supérieur à l’équilibre de 4,71 % : le résultat est le même quel que soit le modèle (le \\(Q=8,41\,\%\\) de V1 donne aussi 75 %). **Conclusion de la semaine : conserver les pondérations de marché.**

## 5. Backtest Black-Litterman dynamique — par variante

Même méthode que la semaine dernière (deux actifs, actions US et Trésor 10 ans ; centre 60/40 ±15 pt ; Σ et Ω glissants mensuels ; filtre = vue utilisée seulement si \\(R^2_{OS}\\) glissant \\(>0\\)), appliquée aux cinq modèles. Période 2006.01–2026.11 (251 mois).

| Stratégie | Rendement excédentaire annualisé | Volatilité annualisée | Sharpe | Perte maximale | Filtre actif |
|---|---|---|---|---|---|
| 60/40 fixe | 5,98 % | 7,52 % | **0,79** | −29,2 % | – |
| V0 toujours / filtré | 6,18 % / 6,00 % | 8,04 % / 7,61 % | 0,77 / **0,79** | −29,1 % / −29,2 % | 4,8 % |
| V1 toujours / filtré | 6,29 % / **6,36 %** | 8,80 % / 7,78 % | 0,71 / **0,82** | −32,9 % / −29,2 % | 23,1 % |
| V2 toujours / filtré | 5,77 % / 6,04 % | 8,60 % / 7,66 % | 0,67 / 0,79 | −33,0 % / −29,2 % | 6,8 % |
| V3 toujours / filtré | 6,61 % / 6,28 % | 9,25 % / 7,83 % | 0,72 / 0,80 | −37,8 % / −29,2 % | 41,8 % |
| V4 toujours / filtré | 6,65 % / 5,75 % | 9,17 % / 8,18 % | 0,73 / 0,70 | −37,8 % / −35,2 % | 54,6 % |
| (réf.) 100 % actions US | 9,33 % | 12,74 % | 0,73 | −50,2 % | – |

- **« Toujours utiliser la vue » fait moins bien que le 60/40 pour les cinq modèles** (Sharpe 0,67–0,77). La pondération actions est restée au plafond 59 à 82 % des mois, ce qui a creusé les pertes.
- **Avec le filtre, V1 (CAPE) atteint un Sharpe de 0,82, devant le 60/40 (0,79).** Le filtre a été actif 58 mois en 2021–2025, avec un ratio d’information de 0,50 et une erreur de suivi de 0,8 % par rapport au 60/40.
- Nous ne faisons pas pour autant de V1 le modèle officiel : ① choisir le meilleur de cinq est en soi une forme de surapprentissage ; ② son \\(R^2_{OS}\\) hors échantillon reste négatif et Clark–West n’est pas significatif ; ③ un écart de Sharpe de 0,03 est difficile à distinguer statistiquement sur 20 ans. À l’inverse, V4 a le meilleur \\(R^2_{OS}\\) mais le pire backtest filtré (0,70) — **un exemple de la raison pour laquelle on ne choisit pas un modèle sur un seul indicateur**.
- Point commun : le filtre ramène presque à zéro les dégâts d’un mauvais modèle (V0, V2, V3 filtrés ≈ 60/40). La conclusion de la semaine dernière tient pour toutes les variantes et avec l’écart de crédit.

## 6. Probabilité de perte à 12 mois — Monte-Carlo à variance réduite

Nous avons simulé le rendement du portefeuille sur 12 mois avec les pondérations de la règle (60/15/25) et celles « si la vue avait été utilisée » (75/15/10). Rendements des actifs lognormaux multivariés ; rendements attendus = taux sans risque (3 mois 4,36 %) + équilibre \\(\Pi\\) (ou \\(\mu_{\text{BL}}\\) a posteriori avec la vue).

**Réduction de variance** (règle du centre : toute simulation Monte-Carlo utilise une méthode de réduction de variance)

1. **Variables antithétiques** : \\(Z\\) et \\(-Z\\) utilisés par paires
2. **Variable de contrôle** : la somme pondérée des log-rendements \\(L=\sum_i w_i\ln(1+R_i)\\) est exactement normale, donc \\(P(L<c)\\) est connu analytiquement. Elle est très corrélée à l’indicatrice de perte \\(\mathbf 1\{R_p<c\}\\) et sert de variable de contrôle.

$$\hat p_{CV}=\frac1n\sum_{k=1}^n\Big[Y_k-\hat\beta\big(X_k-\Phi\big(\tfrac{\ln(1+c)-m_L}{s_L}\big)\big)\Big],\qquad Y_k=\mathbf 1\{R_{p,k}<c\},\ X_k=\mathbf 1\{L_k<\ln(1+c)\}$$

**Résultats (40 000 trajectoires)**

| Portefeuille | Seuil de perte | MC simple (e.t.) | Antithétique + contrôle (e.t.) | Facteur de réduction | Trajectoires simples équivalentes |
|---|---|---|---|---|---|
| Règle 60/15/25 | sous 0 % | 27,91 % (0,224 pt) | **27,81 %** (0,046 pt) | **24,3×** | ≈ 970 000 |
| | ≤ −10 % | 6,93 % (0,127 pt) | **7,00 %** (0,039 pt) | 10,6× | ≈ 420 000 |
| | ≤ −20 % | 0,65 % (0,040 pt) | **0,63 %** (0,020 pt) | 4,2× | ≈ 170 000 |
| Avec vue 75/15/10 | sous 0 % | 25,89 % (0,219 pt) | **25,77 %** (0,037 pt) | 35,3× | ≈ 1,41 million |
| | ≤ −10 % | 8,16 % (0,137 pt) | **8,19 %** (0,029 pt) | 22,3× | ≈ 890 000 |
| | ≤ −20 % | 1,28 % (0,056 pt) | **1,27 %** (0,018 pt) | 9,9× | ≈ 400 000 |

| Portefeuille | Rendement moyen à 12 mois (MC / exact) | VaR 95 % | ES 95 % |
|---|---|---|---|
| Règle 60/15/25 | 8,42 % / 8,44 % | 11,7 % | 15,7 % |
| Avec vue 75/15/10 | 10,98 % / 11,00 % | 13,0 % | 17,7 % |

- Les variables antithétiques seules ne réduisent la variance que d’environ 1,6× (la survenue d’une perte n’est pas symétrique). **L’essentiel de la réduction vient de la variable de contrôle à probabilité exacte connue.** Plus loin dans la queue (−20 %), davantage de trajectoires divergent entre les deux indicatrices et le facteur diminue.
- Avec la vue, le rendement attendu gagne 2,6 pt, mais la probabilité d’une perte de −20 % ou plus double de 0,63 % à 1,27 % et l’ES se dégrade de 2,0 pt. Ce supplément de rendement n’existe que si l’on croit **la vue d’un modèle qui a échoué à la validation**.

## 7. Synthèse et suite

1. Nous avons testé les quatre améliorations fixées à l’avance. **L’écart CAPE et les contraintes de signe aident, la fenêtre glissante n’aide qu’en partie (lorsque l’écart de crédit est inclus), les horizons courts n’aident pas.**
2. La corrélation de l’écart de crédit change de signe entre les années 1990 et l’après-2000 ; il dégrade donc le modèle de base à fenêtre croissante, de −26,4 % à −40,4 %. Ajouter une variable ne crée pas à lui seul de pouvoir prédictif.
3. Même la meilleure combinaison, à \\(R^2_{OS}=-9,8\,\%\\), ne bat pas la moyenne historique et n’est pas significative. **L’allocation reste aux pondérations de marché 60/15/25.**
4. Le Black-Litterman filtré a évité les fortes pertes pour toutes les variantes et a battu le 60/40 avec le modèle CAPE. En raison du risque de sélection a posteriori, nous gardons le modèle officiel et **publions chaque semaine V1 comme modèle d’observation**.
5. Prochaines étapes :
   - **Combinaison de prévisions et rétrécissement vers la moyenne historique** (Rapach, Strauss & Zhou 2010) : moyenne de plusieurs prévisions plutôt qu’un modèle unique, tirée vers la moyenne historique pour réduire la variance
   - Données définitives de décembre
   - Un **test de rupture structurelle** pour détecter les périodes, comme les années 1990, où les relations (notamment les signes de l’écart de crédit et du CAPE) s’inversent

## Téléchargements {#download}

[📦 Télécharger les fichiers des tests d’amélioration ERP·BL (zip, environ 4,6 Mo)](/downloads/erp-bl-weekly-2026-12-18.zip)

- **ERP_BL_Weekly_2026-12-18.xlsx** — Synthèse, données réelles, validation OOS, BL et backtest dynamique (structure de la semaine dernière, jusqu’à décembre en cours) plus les feuilles **prévisions des variantes, tests d’amélioration et Monte-Carlo**. Le \\(R^2_{OS}\\) des variantes, le rendement des bénéfices CAPE, les cibles à 1/3/12 mois et la probabilité exacte de la variable de contrôle (NORM.S.DIST) sont des formules actives. (Statistiques de Clark–West et résultats MC : valeurs Python.)
- **Feuilles de calcul (mise à jour du 18/12)** — **신용스프레드 / écart de crédit** (FRED BAA10Y quotidien → moyenne mensuelle par AVERAGEIFS, reliée à la colonne W des données réelles), **CAPE계산** (prix réel ÷ moyenne des bénéfices réels des 120 mois précédents à partir des données brutes de Shiller ; le CAPE est calculé, non observé), **Ridge계산** (pour chacune des 9 séries — V0–V4 à 12 mois et V0/V4 à 1 et 3 mois — et chaque date de ré-estimation, coefficients calculés en formules à partir des moyennes, écarts types, corrélations et covariances, en résolvant le système 4×4 par la règle de Cramer ; la version sous contrainte de signe choisit en formules, parmi les 15 sous-ensembles de variables dont tous les coefficients sont ≥ 0, la solution d’objectif minimal), **GBM트리** (seuils et valeurs des feuilles des 150 arbres entraînés par série et date) et **예측계산** (prévisions mensuelles Ridge, GBM et ensemble en formules ; écart avec Python inférieur à 10⁻¹³)
- **erp_bl_weekly.py** — code complet : walk-forward des cinq variantes, téléchargement de l’écart de crédit (API FRED ; clé lue dans la variable d’environnement FRED_API_KEY), test de Clark–West, Black-Litterman, backtest dynamique et Monte-Carlo à variance réduite
- **build_excel.py**, **calc_sheets.py**, **data/** (CSV bruts), **README.txt**, **requirements.txt**

🔒 L’archive est chiffrée en AES-256 ; demandez le mot de passe au centre de recherche. L’outil d’extraction intégré de Windows ne gère pas l’AES : utilisez **7-Zip** ou **Bandizip** (**Keka** sur Mac).

**Sources des données :** [données S&P 500 de Shiller (datasets/s-and-p-500)](https://github.com/datasets/s-and-p-500), [CBOE VIX (datasets/finance-vix)](https://github.com/datasets/finance-vix), données sources FRED [DGS2](https://fred.stlouisfed.org/series/DGS2) et [DTB3](https://fred.stlouisfed.org/series/DTB3) (via Alpha Vantage), [FRED BAA10Y](https://fred.stlouisfed.org/series/BAA10Y)

**Références :** Campbell & Shiller (1998), *Valuation Ratios and the Long-Run Stock Market Outlook* ; Campbell & Thompson (2008), *Predicting Excess Stock Returns Out of Sample* ; Clark & West (2007), *Approximately Normal Tests for Equal Predictive Accuracy in Nested Models* ; Fama & French (1989), *Business Conditions and Expected Returns on Stocks and Bonds* ; Goyal & Welch (2008) ; Rapach, Strauss & Zhou (2010), *Out-of-Sample Equity Premium Prediction: Combination Forecasts and Links to the Real Economy* ; Black & Litterman (1992) ; Glasserman (2003), *Monte Carlo Methods in Financial Engineering*.

> Ce rapport est fourni à des fins de recherche et d’information uniquement et ne constitue pas une recommandation d’achat ou de vente d’un produit financier. Les backtests et simulations sur données historiques ne garantissent pas les performances futures.
