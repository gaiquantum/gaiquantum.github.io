---
layout: post
title: "Lancement des rapports hebdomadaires — structure et calendrier de publication"
date: 2026-12-03 09:00:00 +0900
categories: [weekly]
tag: "안내"
section: /weekly.html
author: "Centre de recherche"
summary: "Structure du rapport hebdomadaire du Centre de recherche financière GLOBAL AIQUANTUM, définition de ses indicateurs clés et calendrier de publication."
ko_url: /posts/2026-12-03-weekly-report-guide.html
---
Chaque semaine, le Centre de recherche financière GLOBAL AIQUANTUM publie un **rapport hebdomadaire** qui résume les tendances de marché, les signaux des modèles d’IA et les indicateurs de risque. Cet article présente la structure du rapport et la définition de ses principaux indicateurs.

## 1. Synthèse des marchés

Nous résumons l’évolution hebdomadaire des principaux indices boursiers coréens et internationaux, des taux souverains coréens et américains, du taux de change won/dollar et des prix des matières premières. Les rendements hebdomadaires sont calculés en rendements logarithmiques.

$$r_{w}=\ln\frac{P_{t}}{P_{t-5}}$$

## 2. Signaux d’IA

Nous présentons la performance des groupes de titres en tête et en queue du modèle de sélection par IA, son coefficient d’information (IC), la performance hebdomadaire par facteur et les probabilités de régime de marché (HMM).

$$\mathrm{IC}_t=\rho_{\text{rank}}\big(\hat r_{\cdot,t+1},\,r_{\cdot,t+1}\big)$$

## 3. Tableau de bord des risques

Nous examinons la VaR à 99 % et l’expected shortfall (ES) estimées avec notre modèle de volatilité hybride, ainsi que l’évolution des spreads de crédit et de la distance au défaut (DD).

$$\mathrm{ES}_{\alpha}=\mathbb{E}\big[L \mid L \ge \mathrm{VaR}_{\alpha}\big]$$

## 4. Notes de recherche

Une brève présentation des travaux méthodologiques de la semaine, des résultats de backtests et de cas d’artefacts financiers produits par l’IA.

> Ce rapport est fourni à des fins de recherche et d’information et ne recommande l’achat ou la vente d’aucun produit financier.
