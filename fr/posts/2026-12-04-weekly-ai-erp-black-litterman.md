---
layout: post
title: "[Rapport hebdo] Prévoir la prime de risque actions par l’IA et l’utiliser comme vue Black-Litterman — exemple chiffré"
date: 2026-12-04 07:45:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Centre de recherche"
summary: "Nous construisons sur des données d’exemple un modèle d’IA qui prévoit le rendement excédentaire des actions à 12 mois à partir de l’écart de rendement, de la pente des taux, du spread de crédit et du VIX, puis nous injectons sa prévision et son erreur dans Black-Litterman comme vue (Q) et incertitude (Ω) jusqu’aux pondérations."
ko_url: /posts/2026-12-04-weekly-ai-erp-black-litterman.html
---
Dans notre [note de recherche du 3 décembre](/fr/posts/2026-12-03-equity-risk-premium.html), nous expliquions que nous « prévoyons l’ERP par l’IA et l’utilisons comme vue IA dans Black-Litterman ». Ce rapport hebdomadaire déroule ce processus **de bout en bout sur des données d’exemple**.

> ⚠️ Les données de cet article sont des **données simulées** construites pour expliquer la méthode. Il ne s’agit ni d’une prévision de marché réelle ni d’une opinion d’investissement. Le classeur Excel (avec formules) et le code Python sont disponibles dans les [fichiers annexes](#download) en fin d’article.

## Les résultats en un coup d’œil

| Étape | Résultat | Valeur de l’exemple |
|---|---|---|
| ① Prévision IA | Rendement excédentaire des actions US à 12 mois \\(Q_{\text{AI}}\\) | **−1,15 %** |
| ② Validation | \\(R^2_{OS}\\) hors échantillon / erreur de prévision \\(\hat\sigma_e\\) | **22,5 % / 11,48 %** |
| ③ Incertitude | Variance de la vue \\(\Omega=\tau\hat\sigma_e^2\\) | **0,00066** |
| ④ Black-Litterman | Rendement excédentaire attendu des actions US (équilibre → a posteriori) | **4,71 % → 0,81 %** |
| ⑤ Allocation | Poids des actions US (marché → BL limité à ±15 points) | **60 % → 45 %** |

Avec des taux élevés qui rendent l’écart de rendement négatif (−1,08 point), le modèle d’IA anticipe un faible rendement excédentaire des actions américaines. Black-Litterman n’intègre cette vue qu’à hauteur de la précision du modèle, et fait pencher le portefeuille vers moins d’actions et plus d’obligations.

---

## Étape 1. Que prévoit-on ? — définir la cible

La cible est le **rendement excédentaire cumulé des actions sur les 12 mois suivants** (rendement des actions moins le taux sans risque), à la fin du mois \\(t\\).

$$y_t=R^{e}_{t\rightarrow t+12}=\sum_{k=1}^{12} r^{e}_{t+k}$$

Son espérance est précisément l’**ERP ex ante**. Le modèle de Gordon et l’écart de rendement estiment l’ERP avec une seule formule ; un modèle d’IA l’estime en apprenant conjointement plusieurs indicateurs et leurs relations non linéaires.

## Étape 2. Concevoir les variables (entrées)

| Variable | Signification | Valeur actuelle (exemple) | Effet attendu |
|---|---|---|---|
| Écart de rendement \\(E/P-y^{(10)}\\) | Rendement bénéficiaire − taux à 10 ans | 4,00 % − 5,08 % = **−1,08 point** | Plus il est élevé, plus les actions sont favorisées |
| Pente des taux \\(S^{10-2}\\) | 10 ans − 2 ans | **+0,22 point** | Plus elle est forte, plus l’économie est en expansion |
| Spread de crédit \\(\mathrm{CS}\\) | Taux des entreprises − taux souverain | **0,90 point** | Plus il est large, plus la rémunération du risque est forte |
| Indice de volatilité \\(\mathrm{VIX}\\) | Niveau de peur du marché | **17,0** | Rebond après des niveaux extrêmes |

Les données d’exemple suivent un processus AR(1) pour chaque variable sur 60 ans (720 mois), et les rendements effectifs sont générés à partir du « vrai modèle » suivant, auquel on ajoute du bruit. L’effet de rebond en phase de peur (VIX au-dessus de 26) est un terme **non linéaire** qu’un modèle linéaire capte mal.

$$\mu_t=2.5+3.5\,\mathrm{GAP}_t+3.0\,S^{10-2}_t+6.0\,(\mathrm{CS}_t-1)+1.2\,\max(\mathrm{VIX}_t-26,\,0)$$

$$r^{e}_{t+1}=\frac{\mu_t}{12}+\varepsilon_{t+1},\qquad \varepsilon_{t+1}\sim\mathcal N(0,\;2.6\%^2)$$

Dans une vraie recherche, \\(\mu_t\\) est inconnu : l’apprendre à partir des données est le rôle du modèle d’IA.

## Étape 3. Entraînement — un ensemble linéaire + arbres

Nous entraînons deux modèles et faisons la moyenne.

- **Régression Ridge** : un modèle linéaire de référence, facile à interpréter
$$\hat\beta=\arg\min_\beta\sum_t\big(y_t-x_t^{\top}\beta\big)^2+\lambda\lVert\beta\rVert^2$$
- **Gradient boosting (GBM)** : ajoute successivement des arbres peu profonds (profondeur 2) pour capter non-linéarités et interactions
$$F_m(x)=F_{m-1}(x)+\nu\,h_m(x),\qquad h_m=\arg\min_h\sum_t\big(y_t-F_{m-1}(x_t)-h(x_t)\big)^2$$
- **Ensemble** : \\(\hat y_t=\tfrac12\hat y^{\text{Ridge}}_t+\tfrac12\hat y^{\text{GBM}}_t\\)

## Étape 4. Validation — un walk-forward qui ne regarde pas l’avenir

Les rendements à 12 mois se chevauchent d’un mois à l’autre : mélanger les données pour la validation ferait fuiter de l’information future (biais d’anticipation). Nous avons donc respecté les règles suivantes.

1. **Walk-forward à fenêtre croissante** : entraînement sur les 20 premières années, puis prévision mois par mois. Les modèles sont réentraînés chaque année.
2. **Purge de 12 mois** : la prévision du mois \\(t\\) n’utilise que les cibles **déjà réalisées** au mois \\(t\\) (celles qui commencent avant le mois \\(t-12\\)).
3. **Comparaison avec une référence** : nous vérifions avec le \\(R^2\\) hors échantillon de Campbell–Thompson si le modèle fait mieux qu’une prévision naïve fondée sur la moyenne historique.

$$R^2_{OS}=1-\frac{\sum_t\big(y_t-\hat y_t\big)^2}{\sum_t\big(y_t-\bar y_t^{\text{hist}}\big)^2}$$

**Performance hors échantillon (468 mois)**

| Modèle | RMSE | \\(R^2_{OS}\\) | Corrélation prévision–réalisé |
|---|---|---|---|
| Moyenne historique (référence) | 13,04 % | 0,0 % | – |
| Ridge | 11,39 % | 23,7 % | 0,49 |
| GBM | 11,80 % | 18,2 % | 0,40 |
| **Ensemble** | **11,48 %** | **22,5 %** | **0,47** |

Le taux de bonne direction (hausse ou baisse) de l’ensemble est de 72,6 %, et **l’écart-type de son erreur de prévision est \\(\hat\sigma_e=11.48\%\\)**. Ce chiffre devient l’incertitude \\(\Omega\\) de Black-Litterman à l’étape 6.

> Test de robustesse : en générant six fois les données avec les mêmes paramètres mais des graines aléatoires différentes, le \\(R^2_{OS}\\) de l’ensemble varie fortement, de **−7,5 % à +22,5 %** (graines 1, 2, 3, 4, 5, 2026 : 22,5 %, 9,4 %, −7,3 %, −3,2 %, −7,5 %, 13,5 % ; cet article utilise la graine 1). La prévision des rendements contient beaucoup plus de bruit que de signal : même un bon modèle voit sa performance varier selon l’échantillon. C’est pourquoi il faut Black-Litterman, qui ne prend pas la prévision de l’IA pour argent comptant mais **la décote à hauteur de son erreur**. (Sur les marchés réels, le \\(R^2_{OS}\\) des prévisions d’ERP à 12 mois est généralement bien plus faible, à un chiffre.)

## Étape 5. La prévision actuelle et ses déterminants

En injectant les valeurs actuelles dans le modèle final (réentraîné sur tout l’échantillon), on obtient :

| Modèle | Prévision du rendement excédentaire à 12 mois |
|---|---|
| Ridge | −0,62 % |
| GBM | −1,68 % |
| **Ensemble \\(Q_{\text{AI}}\\)** | **−1,15 %** |

Comme les données sont simulées, la vraie valeur est connue : le vrai modèle donne −1,22 %, proche de la prévision.

**Pourquoi si bas ? — décomposition des contributions Ridge** (coefficient × (valeur actuelle − moyenne))

| Variable | Actuel − moyenne | Contribution |
|---|---|---|
| Écart de rendement | −1,08 − (−0,04) | **−2,26 points** |
| Pente des taux | 0,22 − 1,18 | **−2,33 points** |
| Spread de crédit | 0,90 − 1,00 | −0,58 point |
| VIX | 17,0 − 20,35 | −1,89 point |
| Valeur de base (prévision en conditions moyennes) | | +6,45 % |
| **Total (prévision Ridge)** | | **−0,62 %** |

En conditions moyennes, on attendrait 6,45 %, mais le rendement attendu est fortement réduit parce que **les taux obligataires dépassent le rendement bénéficiaire (écart négatif), la courbe est plate et la rémunération du risque (spreads, VIX) est faible**. Pour le modèle GBM, la même décomposition se fait avec les valeurs de Shapley (SHAP) (voir [Méthodologie 01](/fr/methodology.html#stock)).

---

## Étape 6. Intégrer la vue IA dans Black-Litterman

### 6-1. Point de départ : les rendements d’équilibre du marché

Nous prenons trois actifs (actions américaines, actions coréennes, bons du Trésor US à 10 ans). Les paramètres ci-dessous sont aussi des exemples.

| Actif | Volatilité annuelle | Poids de marché \\(w_{\text{mkt}}\\) |
|---|---|---|
| Actions américaines | 16 % | 60 % |
| Actions coréennes | 22 % | 15 % |
| Trésor US à 10 ans | 8 % | 25 % |

Corrélations : actions US–actions coréennes 0,6 ; actions US–Trésor 0,1 ; actions coréennes–Trésor 0,0. Aversion au risque \\(\delta=2.5\\), échelle d’incertitude \\(\tau=0.05\\).

En supposant que les poids détenus par l’ensemble du marché sont optimaux et en résolvant à rebours, on obtient les rendements excédentaires d’équilibre.

$$\Pi=\delta\,\Sigma\,w_{\text{mkt}}=\begin{bmatrix}4.71\%\\4.98\%\\0.59\%\end{bmatrix}$$

### 6-2. Écrire les vues IA sous forme matricielle : P, Q, Ω

| Vue | Contenu | Ligne de \\(P\\) | \\(Q\\) | Erreur de prévision \\(\hat\sigma_e\\) |
|---|---|---|---|---|
| ① Vue absolue (modèle ERP IA) | Rendement excédentaire des actions US = −1,15 % | [1, 0, 0] | −1,15 % | 11,48 % (validé à l’étape 4) |
| ② Vue relative (modèle pays IA, hypothèse) | Les actions coréennes battent les actions US de 2,0 points | [−1, 1, 0] | +2,00 % | 10,00 % (hypothèse) |

**L’essentiel, c’est \\(\Omega\\).** L’incertitude de chaque vue n’est pas fixée « au jugé » mais à partir de **l’erreur de prévision mesurée lors de la validation walk-forward**. On multiplie par \\(\tau\\) pour rester à la même échelle que l’incertitude a priori \\(\tau\Sigma\\).

$$\Omega_{\text{AI}}=\tau\cdot\operatorname{diag}\big(\hat\sigma_{e,1}^2,\;\hat\sigma_{e,2}^2\big)=\operatorname{diag}(0.00066,\;0.00050)$$

Plus le modèle est précis, plus \\(\hat\sigma_e\\) est faible et plus sa vue pèse.

### 6-3. Rendements attendus a posteriori

$$\mu_{\text{BL}}=\Big[(\tau\Sigma)^{-1}+P^{\top}\Omega_{\text{AI}}^{-1}P\Big]^{-1}\Big[(\tau\Sigma)^{-1}\Pi+P^{\top}\Omega_{\text{AI}}^{-1}Q_{\text{AI}}\Big]$$

| Actif | Équilibre \\(\Pi\\) | Vue IA | A posteriori \\(\mu_{\text{BL}}\\) |
|---|---|---|---|
| Actions américaines | 4,71 % | −1,15 % | **0,81 %** |
| Actions coréennes | 4,98 % | (+2,0 points vs US) | **2,55 %** |
| Trésor US à 10 ans | 0,59 % | – | **0,37 %** |

Le rendement attendu des actions américaines s’est déplacé d’**environ 67 %** de la distance entre l’équilibre (4,71 %) et la vue IA (−1,15 %), pour s’établir à 0,81 %. Les actions coréennes baissent aussi en raison de leur corrélation de 0,6 avec les actions US, mais la vue relative les maintient 1,74 point au-dessus.

### 6-4. Allocation d’actifs

$$w^\ast=\arg\max_w\;w^{\top}\mu_{\text{BL}}-\frac{\delta}{2}\,w^{\top}\Sigma w\quad\text{s.t.}\quad \mathbf 1^{\top}w=1,\;\;w\ge0,\;\;|w-w_{\text{mkt}}|\le 15\%\text{p}$$

| Actif | Poids de marché | BL (long seulement, sans limite) | **BL (poids de marché ±15 points)** |
|---|---|---|---|
| Actions américaines | 60 % | 0 % | **45 %** |
| Actions coréennes | 15 % | 27,6 % | **15 %** |
| Trésor US à 10 ans | 25 % | 72,4 % | **40 %** |
| Rendement excédentaire attendu / volatilité | 0,96 % / 12,20 % | 0,97 % / 8,39 % | 0,89 % / 10,30 % |

Sans limite, l’optimisation moyenne-variance produit la solution extrême de ramener les actions US à 0 %. En pratique, on fixe **des limites d’écart par rapport aux poids de marché (par ex. ±15 points) ou une limite de tracking error** pour borner les pertes si la vue IA se révèle fausse.

### 6-5. Sensibilité à la précision du modèle

Une même vue est intégrée plus ou moins fortement selon la précision du modèle (\\(\hat\sigma_e\\)).

| Erreur de prévision \\(\hat\sigma_e\\) | \\(\mu_{\text{BL}}\\) a posteriori des actions US | Poids sans contrainte (US / Corée / Trésor) |
|---|---|---|
| 5 % (très précis) | −0,63 % | −29,9 % / 22,7 % / 25 % |
| **11,48 % (ce modèle)** | **0,81 %** | −9,5 % / 25,2 % / 25 % |
| 25 % (imprécis) | 2,90 % | 20,3 % / 28,8 % / 25 % |

Moins le modèle est précis, plus le rendement a posteriori revient vers l’équilibre (4,71 %). En principe, un modèle dont le \\(R^2_{OS}\le0\\) en validation ne doit pas du tout être utilisé comme vue.

---

## Liste de contrôle pratique

1. **Aligner les dates des cibles et des variables** — saisir les indicateurs publiés avec retard (bénéfices, données macro) à leur date de publication effective.
2. **Valider les rendements qui se chevauchent avec purge et embargo** — n’utiliser une prévision comme vue que si son \\(R^2\\) hors échantillon bat la moyenne historique.
3. **Fixer \\(\Omega\\) à partir de l’erreur de validation** — une erreur de prévision glissante sur 36 à 60 mois réduit automatiquement le poids de la vue quand la performance du modèle se dégrade.
4. **Se méfier des entrées hors du domaine d’entraînement** — les modèles à arbres (GBM) extrapolent mal à des niveaux jamais observés (par ex. un écart de rendement très bas). L’ensemble avec un modèle linéaire compense ce défaut.
5. **Fixer des limites d’écart** — Black-Litterman reste une optimisation moyenne-variance : des limites de poids ou de tracking error sont nécessaires.

## Fichiers annexes {#download}

[📦 Télécharger les fichiers ERP_BL_example (zip, environ 100 Ko)](/downloads/erp-bl-example-2026-12-04.zip)

- **ERP_BlackLitterman_Example.xlsx** — six feuilles : synthèse, données, validation hors échantillon, Ridge, BL et sensibilité. Tous les calculs sont des formules (y compris des formules matricielles MMULT et MINVERSE) : modifier une entrée recalcule l’ensemble.
- **erp_bl_example.py** — le code Python complet, de la génération des données à la validation walk-forward, Black-Litterman et l’optimisation sous contraintes
- **build_excel.py** — exécute l’analyse et reconstruit le classeur ci-dessus
- **README.txt**, **requirements.txt**

🔒 L’archive est chiffrée en AES-256. Le mot de passe est disponible auprès du Centre de recherche. L’extracteur intégré de Windows ne gère pas le chiffrement AES : ouvrez-la avec **7-Zip** ou **Bandizip** (**Keka** sur Mac). Le classeur est en coréen.

## La semaine prochaine

Nous appliquerons la même procédure à des données américaines réelles (rendement bénéficiaire CAPE de Shiller, bons du Trésor, spreads des obligations d’entreprises, VIX) et présenterons un backtest Black-Litterman dynamique avec un \\(\Omega\\) glissant.

**Références :** Black & Litterman (1992), *Global Portfolio Optimization* ; He & Litterman (1999), *The Intuition Behind Black-Litterman Model Portfolios* ; Campbell & Thompson (2008), *Predicting Excess Stock Returns Out of Sample* ; Gu, Kelly & Xiu (2020), *Empirical Asset Pricing via Machine Learning*.

> Ce rapport est fourni à des fins de recherche et d’information et ne recommande l’achat ou la vente d’aucun produit financier. Tous les chiffres de l’exemple sont calculés à partir de données simulées.
