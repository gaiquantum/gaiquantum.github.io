---
layout: post
title: "[Rapport hebdo] Prévision IA de la prime de risque et Black-Litterman sur données américaines réelles — que faire quand le modèle ne bat pas la moyenne historique"
date: 2026-12-11 07:30:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Centre de recherche"
summary: "Nous avons appliqué tel quel à des données américaines réelles de 1990 à 2026 la procédure « prévision IA de la prime de risque → Black-Litterman » construite la semaine dernière sur des données d’exemple. Le R² hors échantillon est de −26 %, pire que la moyenne historique : selon notre règle, aucune vue n’est donc utilisée aujourd’hui. Nous testons aussi un backtest dynamique à Ω glissant et un filtre qui n’utilise la vue que lorsque le R² est positif."
ko_url: /posts/2026-12-11-weekly-erp-black-litterman-real-data.html
---
Dans [le rapport hebdomadaire de la semaine dernière](/fr/posts/2026-12-04-weekly-ai-erp-black-litterman.html), nous avons suivi sur des données simulées la procédure consistant à « prévoir la prime de risque actions (ERP) par l’IA et l’utiliser comme vue Black-Litterman ». Cette semaine, nous avons appliqué **la même procédure, sans rien changer, à des données américaines réelles**. La structure du modèle, les règles de validation et les paramètres de Black-Litterman sont identiques.

> La conclusion d’abord : sur données réelles, le \\(R^2_{OS}\\) hors échantillon de l’ensemble IA est de **−26,4 %**, moins bon que la prévision naïve consistant à « utiliser simplement la moyenne historique ». Selon la règle fixée la semaine dernière (si \\(R^2_{OS}\le0\\), aucune vue n’est utilisée), **l’allocation actuelle reste aux pondérations de marché**. Nous montrons ci-dessous, chiffres à l’appui, que ce n’est pas un échec mais précisément la raison d’utiliser Black-Litterman.

## Les résultats en un coup d’œil

| Étape | Résultat | Sur données réelles |
|---|---|---|
| ① Données | Période / variables | Mensuel, 1990.01–2026.11 / écart de rendement, 10 ans − 2 ans, VIX (spread de crédit exclu) |
| ② Validation | \\(R^2_{OS}\\) de l’ensemble (2000.01–2025.11, 311 mois) | **−26,4 %** (Ridge −32,7 %, GBM −37,0 %) |
| ③ Prévision actuelle | Rendement excédentaire à 12 mois des actions américaines \\(Q_{\text{AI}}\\) (données de 2026.11) | **+8,08 %** |
| ④ Incertitude | \\(\hat\sigma_e\\) sur les 60 derniers mois / \\(R^2_{OS}\\) glissant | **14,31 % / −51,4 %** |
| ⑤ Décision | Vue utilisée seulement si \\(R^2_{OS}>0\\) | **Pas de vue → pondérations de marché 60/15/25 maintenues** |
| ⑥ Backtest dynamique | Sharpe 2006.01–2026.10 (toujours / filtré / 60-40) | **0,71 / 0,79 / 0,80** |

---

## 1. Données

| Variable | Définition | Source |
|---|---|---|
| Cible \\(y_t\\) | Rendement excédentaire cumulé du S&P 500 sur les 12 mois suivants (dividendes inclus, taux à 3 mois déduit) | Données de Shiller |
| Écart de rendement | Rendement bénéficiaire \\(E/P\\) − taux à 10 ans. Les bénéfices sont utilisés **avec 3 mois de retard** pour tenir compte des délais de publication | Données de Shiller |
| Pente des taux | 10 ans − 2 ans | Shiller (10 ans), données sources FRED DGS2 |
| VIX | Moyenne mensuelle des clôtures quotidiennes | CBOE |
| Taux sans risque | Moyenne mensuelle du taux à 3 mois | Données sources FRED DTB3 |

- L’échantillon va de **janvier 1990, début du VIX, à novembre 2026 : 443 mois**.
- **Nous n’avons pas pu inclure cette fois le spread de crédit (Moody’s Baa − 10 ans).** L’environnement utilisé pour ce rapport ne pouvait pas se connecter au serveur FRED. Plutôt que d’inventer des chiffres, nous avons fait le calcul sans cette variable. Avec `USE_CS = True` dans le code fourni, elle est téléchargée depuis FRED et ajoutée directement.

**Valeurs actuelles (novembre 2026)**

| Variable | Valeur | Plage dans la fenêtre d’apprentissage 1990–2025 |
|---|---|---|
| Rendement bénéficiaire \\(E/P\\) | 3,85 % | |
| 10 ans / 2 ans | 4,97 % / 4,68 % | |
| Écart de rendement | **−1,12 pt** | −3,62 à +5,16 |
| 10 ans − 2 ans | **+0,29 pt** | −0,93 à +2,83 |
| VIX moyen mensuel | **23,7** | 10,1 à 62,7 |

Un écart de rendement négatif signifie que le taux des obligations d’État dépasse le rendement bénéficiaire des actions. Dans les années 1990, période de taux élevés, il est descendu jusqu’à −3 pt environ : la valeur actuelle se situe donc dans la fenêtre d’apprentissage.

## 2. Modèle et validation — les mêmes règles que la semaine dernière

- **Modèle** : ensemble à moyenne simple d’un Ridge (standardisé, \\(\lambda=5\\)) et d’un gradient boosting (profondeur 2)
- **Walk-forward** : apprentissage sur les 10 premières années (1990–1999), prévision chaque mois à partir de janvier 2000, réentraînement annuel
- **Purge de 12 mois** : la prévision du mois \\(t\\) n’utilise que les cibles réalisées au mois \\(t\\) (celles qui commencent au mois \\(t-12\\) ou avant)
- **Référence** : la moyenne historique \\(\bar y^{\text{hist}}_t\\) des cibles réalisées à la même date

$$R^2_{OS}=1-\frac{\sum_t\big(y_t-\hat y_t\big)^2}{\sum_t\big(y_t-\bar y_t^{\text{hist}}\big)^2}$$

**Performance hors échantillon (2000.01–2025.11, 311 mois)**

| Modèle | RMSE | \\(R^2_{OS}\\) | Corrélation prévision–réalisation | Taux de bonne direction |
|---|---|---|---|---|
| Moyenne historique (référence) | 17,33 % | 0,0 % | – | 77,2 % |
| Ridge | 19,96 % | −32,7 % | −0,35 | 74,9 % |
| GBM | 20,29 % | −37,0 % | −0,17 | 54,3 % |
| **Ensemble** | **19,48 %** | **−26,4 %** | **−0,29** | **65,3 %** |

**\\(R^2_{OS}\\) de l’ensemble par période**

| 2000–2007 | 2008–2012 | 2013–2019 | 2020–2025 |
|---|---|---|---|
| −26,0 % | −36,5 % | −24,7 % | −9,9 % |

Le modèle ne bat la moyenne historique sur aucune période — l’exact opposé des \\(+22{,}5\ \%\\) obtenus la semaine dernière sur données simulées. Les données simulées contenaient un « vrai signal » que nous y avions placé ; le marché réel n’offrait pas de signal aussi stable.

### Pourquoi l’échec — des relations qui changent avec le temps

Découper par période la corrélation entre chaque variable et le rendement excédentaire des 12 mois suivants en montre la raison.

| Période | Écart de rendement | 10 ans − 2 ans | VIX | Rendement excédentaire moyen à 12 mois |
|---|---|---|---|---|
| 1990–1999 | +0,37 | −0,36 | +0,12 | 12,6 % |
| 2000–2012 | +0,34 | +0,39 | +0,18 | 2,0 % |
| 2013–2026 | +0,04 | −0,12 | +0,29 | 12,1 % |

- Le pouvoir prédictif de l’**écart de rendement** a presque disparu après 2013 (corrélation +0,04).
- Pour la **pente des taux**, le signe de la corrélation était opposé dans les années 1990 et 2000. Quand le sens appris sur la fenêtre d’apprentissage s’inverse sur la suivante, les erreurs hors échantillon augmentent au lieu de diminuer.
- Par exemple, en janvier 2012, l’écart de rendement était de +4,7 pt et les actions paraissaient très bon marché ; l’ensemble prévoyait pourtant −8,4 % sur 12 mois, alors que le résultat a été +15,4 %. En janvier 2022, il prévoyait +13,0 % ; le résultat a été −13,8 %.

Ce résultat va dans le même sens que Goyal & Welch (2008), selon qui « la plupart des prédicteurs de la prime de risque ne battent pas la moyenne historique hors échantillon ». L’absence du spread de crédit a pu aussi peser sur la performance : il faudra revérifier avec les données FRED.

## 3. Prévision actuelle et décision Black-Litterman

En appliquant les données de novembre 2026 au modèle final (réentraîné sur toutes les cibles réalisées jusqu’en novembre 2025), on obtient :

| Modèle | Prévision du rendement excédentaire à 12 mois |
|---|---|
| Ridge | +8,06 % |
| GBM | +8,10 % |
| **Ensemble \\(Q_{\text{AI}}\\)** | **+8,08 %** |

**Décomposition des contributions du Ridge** (coefficient × (valeur actuelle − moyenne))

| Variable | Coefficient (% par unité) | Actuel − moyenne | Contribution |
|---|---|---|---|
| Écart de rendement | +1,15 | −1,12 − 0,23 | **−1,56 pt** |
| 10 ans − 2 ans | −0,24 | 0,29 − 1,01 | +0,17 pt |
| VIX | +0,20 | 23,7 − 19,5 | **+0,87 pt** |
| Valeur de base (état moyen) | | | +8,58 % |
| **Total** | | | **+8,06 %** |

L’écart de rendement faible réduit le rendement attendu, mais la hausse récente du VIX (historiquement, un VIX élevé a été suivi de rendements plus élevés) le compense en partie, si bien que le résultat est **presque identique à la moyenne historique (environ 8 %)**. Autrement dit, la vue actuelle du modèle est en pratique « moyenne », et rien ne permet de s’y fier, même à ce niveau.

### Application de la règle

| Élément | Valeur |
|---|---|
| Erreur réalisée sur les 60 derniers mois \\(\hat\sigma_e\\) (prévisions de 2020.12 à 2025.11) | 14,31 % |
| \\(R^2_{OS}\\) glissant sur la même période | **−51,4 %** |
| \\(\Omega=\tau\hat\sigma_e^2\\) | 0,00102 |
| **Décision** | **\\(R^2_{OS}\le0\\) → pas de vue, pondérations de marché maintenues** |

À titre indicatif, si nous avions ignoré la règle et utilisé la vue, le résultat serait le suivant. Σ, les pondérations de marché, \\(\delta=2{,}5\\) et \\(\tau=0{,}05\\) reprennent les hypothèses de l’exemple de la semaine dernière ; la vue supposée de la semaine dernière (vue relative sur les actions coréennes) a été retirée, faute de fondement réel.

| Actif | Équilibre \\(\Pi\\) | \\(\mu_{\text{BL}}\\) a posteriori (avec vue) | Pondérations BL ±15 pt (avec vue) | **Pondérations selon la règle** |
|---|---|---|---|---|
| Actions américaines | 4,71 % | 6,58 % | 75 % | **60 %** |
| Actions coréennes | 4,98 % | 6,53 % | 15 % | **15 %** |
| Trésor américain 10 ans | 0,59 % | 0,69 % | 10 % | **25 %** |

Avec la vue, le rendement attendu des actions américaines se déplace de 56 % vers \\(Q\\) et la pondération actions monte jusqu’à sa limite (75 %). La règle sert précisément à empêcher cela : **qu’un modèle qui n’a pas battu la moyenne historique en validation pousse le portefeuille jusqu’au bout de sa limite**.

## 4. Backtest dynamique Black-Litterman à Ω glissant

Faute d’avoir utilisé des données de rendement réelles pour les actions coréennes, le backtest porte sur **deux actifs : les actions américaines et le Trésor américain à 10 ans**. Chaque mois, les pondérations sont fixées dans l’ordre suivant, puis le rendement du mois suivant est enregistré.

1. Estimer la covariance \\(\Sigma_t\\) sur les 60 mois de rendements précédents ; avec des pondérations de marché 60/40, \\(\Pi_t=\delta\Sigma_t w_{\text{mkt}}\\)
2. Prendre la prévision de l’ensemble du mois comme \\(Q_t\\), et fixer \\(\Omega_t=\tau\hat\sigma_{e,t}^2\\) à partir des **60 dernières erreurs de prévision réalisées à cette date**
3. À partir de \\(\mu_t\\) a posteriori, calculer la pondération actions optimale à deux actifs et la limiter à 45–75 % (±15 pt)
4. **Version filtrée** : si le \\(R^2_{OS}\\) glissant calculé sur ces mêmes 60 erreurs est nul ou négatif, aucune vue n’est utilisée et l’on tient 60/40

L’a posteriori à vue unique et la pondération optimale à deux actifs entièrement investie ont des solutions explicites ; chaque mois est donc aussi recalculé par des formules dans Excel.

$$\mu_t=\Pi_t+\frac{\tau\Sigma_{t,\cdot1}}{\tau\Sigma_{t,11}+\Omega_t}\big(Q_t-\Pi_{t,1}\big),\qquad w^{\text{eq}}_t=\frac{(\mu_{t,1}-\mu_{t,2})/\delta+\Sigma_{t,22}-\Sigma_{t,12}}{\Sigma_{t,11}+\Sigma_{t,22}-2\Sigma_{t,12}}$$

Le rendement mensuel du Trésor à 10 ans est approché par « taux/12 − duration modifiée (7,5) × variation du taux ».

**Performance (2006.01–2026.10, 250 mois, rendement excédentaire par rapport au taux à 3 mois)**

| Stratégie | Rendement excédentaire annuel | Volatilité annuelle | Sharpe | Perte maximale | Pondération actions moyenne |
|---|---|---|---|---|---|
| BL (vue toujours utilisée) | 6,19 % | 8,68 % | 0,71 | −35,7 % | 67,9 % |
| **BL + filtre** | **6,05 %** | **7,62 %** | **0,79** | **−29,2 %** | **60,8 %** |
| 60/40 fixe | 6,02 % | 7,53 % | 0,80 | −29,2 % | 60,0 % |
| (Référence) 100 % actions américaines | 9,37 % | 12,77 % | 0,73 | −50,2 % | 100 % |

**Par période (Sharpe / rendement excédentaire annuel)**

| Période | BL (toujours) | BL + filtre | 60/40 | Mois avec filtre actif |
|---|---|---|---|---|
| 2006–2007 | 0,25 / 1,7 % | 0,36 / 1,9 % | 0,36 / 1,9 % | 0 % |
| 2008–2012 | 0,22 / 2,3 % | 0,51 / 5,0 % | 0,51 / 5,0 % | 0 % |
| 2013–2019 | 1,62 / 9,8 % | 1,70 / 8,5 % | 1,70 / 8,5 % | 0 % |
| 2020–2026 | 0,66 / 6,6 % | 0,64 / 5,6 % | 0,65 / 5,5 % | 41 % |

- **Le BL utilisant toujours la vue** avait sa pondération actions à la limite (75 %) dans 66 % des mois, car le modèle prévoyait le plus souvent des rendements supérieurs à la moyenne. Sa perte a donc été plus forte pendant la crise financière de 2008 (−35,7 %), et son ratio d’information face au 60/40 n’a été que de 0,08 (tracking error de 2,1 %).
- **La version filtrée** n’a utilisé la vue que pendant les 13,6 % de mois où le \\(R^2_{OS}\\) glissant était positif (34 mois, tous en 2021–2023) ; le reste du temps, elle était identique au 60/40. Sa performance est donc presque la même que celle du 60/40. Cela montre que le mieux que puisse faire un modèle sans pouvoir prédictif est de « ne pas nuire ».
- L’\\(\Omega\\) glissant a lui aussi fonctionné : quand les erreurs étaient grandes, \\(\hat\sigma_{e}\\) est monté jusqu’à 27,6 % (juin 2013) et le poids de la vue a diminué. Mais il ne peut pas arrêter un modèle dont les erreurs sont petites mais **de mauvais sens**. \\(\Omega\\) contrôle la « taille de l’erreur », le filtre « l’avantage sur la référence » : les deux sont nécessaires.

## 5. Synthèse et prochaines étapes

1. **Sur données réelles, le modèle de la semaine dernière n’a pas battu la moyenne historique.** La vue actuelle (+8,08 %) n’est pas utilisée, et les pondérations de marché sont maintenues.
2. **Black-Litterman joue son rôle dans cette situation.** Sans vue, il revient à l’équilibre de marché, et l’\\(\Omega\\) glissant ainsi que le filtre sur le \\(R^2_{OS}\\) limitent les dégâts des mauvaises vues.
3. Prochaines améliorations :
   - **Ajouter le spread de crédit (Baa − 10 ans)** — recalculer dans un environnement ayant accès à FRED
   - Ramener la cible de 12 mois à 1–3 mois, et comparer un rendement bénéficiaire fondé sur le CAPE (bénéfices moyens sur 10 ans) avec l’écart de rendement
   - Face à des relations qui changent avec le temps, tester un **apprentissage sur fenêtre glissante** (au lieu d’une fenêtre croissante) et des contraintes de signe sur les coefficients de régression

## Télécharger les documents {#download}

[📦 Télécharger les documents ERP_BL sur données réelles (zip, environ 340 Ko)](/downloads/erp-bl-real-data-2026-12-11.zip)

- **ERP_BL_RealData.xlsx** — cinq feuilles : Synthèse, Données réelles, Validation OOS, BL et Backtest dynamique. Variables, cibles, prévisions par la moyenne historique, indicateurs de validation, σe glissant, Black-Litterman et backtest sur 250 mois sont tous des formules de cellule : modifier les données sources relance le calcul. (Seules les prévisions Ridge et GBM réentraînées chaque année et les pondérations de l’optimisation sous contraintes sont des valeurs Python.)
- **erp_bl_real.py** — le code complet, de la préparation des données à la validation walk-forward, à Black-Litterman et au backtest dynamique
- **build_excel.py**, **data/** (les CSV sources utilisés), **README.txt**, **requirements.txt**

🔒 Ce fichier zip est chiffré en AES-256. Pour obtenir le mot de passe, contactez le Centre de recherche. L’outil de décompression intégré à Windows ne prend pas en charge le chiffrement AES : ouvrez-le avec **7-Zip** ou **Bandizip** (**Keka** sur Mac).

**Sources des données :** [Données S&P 500 de Shiller (datasets/s-and-p-500)](https://github.com/datasets/s-and-p-500), [CBOE VIX (datasets/finance-vix)](https://github.com/datasets/finance-vix), données sources [FRED DGS2](https://fred.stlouisfed.org/series/DGS2) et [DTB3](https://fred.stlouisfed.org/series/DTB3) (via Alpha Vantage)

**Références :** Goyal & Welch (2008), *A Comprehensive Look at the Empirical Performance of Equity Premium Prediction*; Campbell & Thompson (2008), *Predicting Excess Stock Returns Out of Sample*; Black & Litterman (1992); He & Litterman (1999).

> Ce rapport est fourni à des fins de recherche et d’information et ne recommande l’achat ou la vente d’aucun produit financier. Les résultats de backtest calculés sur des données historiques ne garantissent pas les performances futures.
