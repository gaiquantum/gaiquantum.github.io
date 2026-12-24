---
layout: post
title: "[Enjeu de la semaine] Le 10 ans américain repasse 5 % et le PCE sous-jacent atteint 3,4 %, mais le Dow franchit 50 000 — combien de temps les actions peuvent-elles monter avec les taux ?"
date: 2026-12-25 06:25:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Centre de recherche"
summary: "Le principal enjeu de la semaine a été les taux. Le rendement américain à 10 ans est repassé au-dessus de 5 % et le PCE sous-jacent a atteint un plus haut de trois ans (3,4 %), et pourtant le Dow a clôturé pour la première fois au-dessus de 50 000. Avec les données quotidiennes de la FRED (2017–2026, 2 488 séances), nous mesurons la corrélation actions–taux par régime et régressons les rendements sur les variations du taux réel et de l’inflation anticipée. Les 63 dernières séances forment un régime « taux en hausse, actions en hausse » (corrélation +0,37), mais la majeure partie de 2026 était l’inverse ; un retour au régime de 2022 doublerait la probabilité qu’un portefeuille 60/40 perde 10 % ou plus en 12 mois, de 2,3 % à 4,5 % (Monte-Carlo à variance réduite)."
ko_url: /posts/2026-12-25-weekly-issue-rates-5pct-stocks.html
---
En complément du [rapport IA ERP·Black-Litterman](/fr/posts/2026-12-25-weekly-erp-bl-forecast-combination.html) de cette semaine, l’enjeu de la semaine porte sur **les taux d’intérêt**. Le rendement américain à 10 ans a clôturé à 5,02 % le 21 décembre, au-dessus de 5 % pour la première fois depuis le 8 décembre ([À la une du 22/12](/fr/posts/2026-12-22-hot-news.html)). Le 23 décembre, l’inflation PCE sous-jacente est ressortie à **3,4 % sur un an, au plus haut depuis trois ans**, et l’adjudication de TIPS à 5 ans s’est faite à un taux réel de **2,712 %, le plus élevé depuis 2008** ([macro du 24/12](/fr/posts/2026-12-24-macro.html)). Pourtant, le même jour, **le Dow a clôturé à 50 106,46, au-dessus de 50 000 pour la première fois** ([À la une du 24/12](/fr/posts/2026-12-24-hot-news.html)).

La semaine a contredit l’adage « quand les taux montent, les actions baissent ». Ce rapport répond à trois questions avec des données réelles.

1. Quelle est aujourd’hui la relation entre actions et taux — même sens ou sens opposé ?
2. La réaction des actions dépend-elle de la **cause** de la hausse des taux (taux réels ou inflation anticipée) ?
3. Si la relation s’inverse comme en 2022, de combien le risque d’un portefeuille actions–obligations 60/40 augmente-t-il ?

> En bref : sur les 63 dernières séances, la corrélation entre les rendements quotidiens du S&P 500 et les variations du taux à 10 ans est de **+0,37**. Les actions montent les jours où les taux montent : c’est un **régime tiré par la croissance**. Même la hausse des taux réels est allée de pair avec celle des actions (+4,6 % pour le S&P par +50 pb de taux réel, t=2,6). Mais ce régime est récent. La corrélation de 2026 vaut −0,08, la corrélation glissante sur 63 jours n’a été positive que 22 % des jours de 2026 et elle est descendue jusqu’à −0,71 début juin. En 2023–2025, la hausse des taux réels pesait nettement sur les actions (−1,1 % par +50 pb, t=−3,4). Si **l’inflation devient le moteur de la hausse des taux**, comme le PCE sous-jacent à 3,4 % le laisse craindre, on pourrait revenir au schéma de 2022 où actions et obligations baissent ensemble ; la probabilité qu’un 60/40 perde 10 % ou plus en 12 mois passerait alors de **2,3 % à 4,5 %**, et l’ES 95 % de 10,5 % à 13,1 %. Le rendement attendu est identique ; seul le risque augmente.

## Cette semaine et les sept dernières semaines en bref

| Fin de semaine | S&P 500 | Rendement hebdo | 10 ans | Δ10 ans | Δtaux réel | ΔBEI |
|---|---|---|---|---|---|---|
| 13/11 | 7 561,67 | +2,51 % | 5,15 % | +29 pb | +28 pb | +1 pb |
| 20/11 | 6 910,39 | **−8,61 %** | 4,92 % | −23 pb | −14 pb | −9 pb |
| 27/11 | 7 297,49 | +5,60 % | 4,94 % | +2 pb | +2 pb | 0 pb |
| 04/12 | 7 297,07 | −0,01 % | 5,01 % | +7 pb | +11 pb | −4 pb |
| 11/12 | 7 066,17 | −3,16 % | 4,88 % | −13 pb | −11 pb | −2 pb |
| 18/12 | 7 301,33 | +3,33 % | 4,98 % | +10 pb | +5 pb | +5 pb |
| 22/12 (dernier) | 7 318,07 | +0,23 % | **5,02 %** | +4 pb | +2 pb | +2 pb |

Données quotidiennes FRED (clôtures du vendredi ; la dernière semaine va jusqu’au 22/12, dernière date disponible sur la FRED). Le 23/12, le S&P 500 a clôturé à 7 378,44 et le 10 ans à 5,03 % (À la une du tableau). BEI = inflation anticipée à 10 ans (taux nominal moins taux réel des TIPS).

- Sur six des sept dernières semaines, **les actions ont nettement baissé les semaines où les taux baissaient** (troisième semaine de novembre : −23 pb, −8,6 %) et monté quand ils montaient (semaine du 18/12 : +10 pb, +3,3 %). Actions et obligations ont évolué en sens inverse : les obligations ont compensé le risque actions sur cette période.
- L’essentiel de la hausse des taux venait des **taux réels** (semaine du 13/11 : 28 pb sur 29 pb). Quand les taux réels montent avec les anticipations de croissance, ils pèsent moins sur les actions.

## 1. Ce que nous avons calculé

| Élément | Méthode | Données |
|---|---|---|
| Rendement actions | Rendement logarithmique quotidien du S&P 500 (%) | FRED SP500 |
| Variations de taux | Variations quotidiennes (pb) du 10 ans nominal (DGS10), du 10 ans réel TIPS (DFII10) et de l’inflation anticipée à 10 ans BEI (T10YIE) | FRED, 2017-01-04 à 2026-12-22, 2 488 séances |
| Corrélation | CORREL glissante sur 63 séances (environ 3 mois), EWMA (λ=0,94) | |
| Régression par régime | Rendement = a + b·Δnominal, et = a + b₁·Δréel + b₂·ΔBEI (MCO) | Périodes : 2017–19, 2020–21, 2022, 2023–25, 2026, 63 dernières séances |
| Risque par scénario | Simulation de la distribution à 12 mois d’un portefeuille 60/40 (S&P 500 / 10 ans détenu) avec la corrélation actions–obligations de chaque régime | Monte-Carlo à variance réduite (antithétiques + variable de contrôle), 40 000 trajectoires |

La corrélation actions–obligations est la corrélation entre rendements des actions et **rendements des obligations**. Le prix d’une obligation évolue à l’inverse du taux : une corrélation actions–taux de +0,37 correspond donc à une corrélation actions–obligations d’environ −0,37.

## 2. Corrélation actions–taux — le régime change souvent

| Période | Séances | Corr. (actions, Δnominal) | Corr. (actions, Δréel) | Corr. (actions, ΔBEI) | Corr. actions–obligations | Vol. actions (ann.) | Vol. taux (ann.) |
|---|---|---|---|---|---|---|---|
| 2017–2019 | 748 | +0,39 | +0,24 | +0,38 | −0,39 | 12,9 % | 61 pb |
| 2020–2021 | 501 | +0,37 | +0,08 | +0,37 | −0,37 | 26,3 % | 78 pb |
| **2022** | 249 | **−0,18** | **−0,28** | +0,19 | **+0,18** | 24,3 % | **124 pb** |
| 2023–2025 | 747 | +0,00 | −0,09 | +0,19 | −0,00 | 15,1 % | 98 pb |
| 2026 | 243 | −0,08 | −0,07 | −0,04 | +0,08 | 16,0 % | 76 pb |
| **63 dernières séances** (22/9–22/12) | 63 | **+0,37** | **+0,35** | +0,21 | **−0,37** | 22,0 % | 93 pb |

- **En 2017–2021, « taux en hausse, actions en hausse » était la norme.** Avec une inflation basse, la hausse des taux signalait une économie plus solide, et les obligations servaient d’assurance lors des baisses d’actions.
- **En 2022, la relation s’est inversée.** L’inflation et un resserrement rapide ont fait monter les taux réels, les actions ont baissé (corrélation réelle −0,28) et actions et obligations ont perdu ensemble. La volatilité des taux était aussi la plus forte, à 124 pb par an.
- **En 2023–2025 et en 2026, la corrélation était proche de zéro.** En 2026, la corrélation glissante sur 63 jours est descendue à −0,71 le 5 juin et n’est remontée que récemment à +0,37. Elle n’a été positive que **22 %** des jours de 2026.
- La dernière corrélation EWMA (λ=0,94) vaut **+0,49**, encore plus que la valeur glissante : le co-mouvement des dernières semaines a été très fort.
- Attention : l’erreur-type d’une corrélation sur 63 jours est d’environ \\(1/\sqrt{63}\approx0{,}13\\). +0,37 se distingue de zéro, mais c’est une estimation qui peut beaucoup changer en quelques semaines.

## 3. La cause de la hausse des taux compte — taux réels ou inflation anticipée

Nous avons décomposé la variation du taux nominal en taux réel (TIPS) et inflation anticipée (BEI), puis régressé les rendements quotidiens du S&P 500 sur ces deux variables. Multiplier un coefficient par 50 donne « la réaction des actions (%) à une hausse de 50 pb ».

| Période | Nominal +50 pb → actions | t | **Réel +50 pb → actions** | t | BEI +50 pb → actions | t | R² |
|---|---|---|---|---|---|---|---|
| 2017–2019 | +4,1 % | 11,6 | +2,7 % | 6,2 | +7,2 % | 10,7 | 0,18 |
| 2020–2021 | +6,3 % | 9,0 | +4,5 % | 6,2 | +10,1 % | 11,0 | 0,20 |
| **2022** | −1,7 % | −2,8 | **−2,3 %** | **−3,7** | +1,5 % | 1,5 | 0,09 |
| **2023–2025** | +0,0 % | 0,1 | **−1,1 %** | **−3,4** | +3,7 % | 5,7 | 0,05 |
| 2026 | −0,9 % | −1,3 | −0,9 % | −1,1 | −0,8 % | −0,5 | 0,01 |
| **63 dernières séances** | **+4,4 %** | 3,1 | **+4,6 %** | 2,6 | +3,7 % | 0,9 | 0,14 |

- **La hausse de l’inflation anticipée est allée avec celle des actions sur la plupart des périodes** (2017–2025, t de 1,5 à 11,0). Une hausse modérée des anticipations d’inflation accompagne des anticipations de bénéfices nominaux plus élevés.
- **C’est le taux réel qui fait la différence.** En 2022 et en 2023–2025, la hausse des taux réels a nettement fait baisser les actions (effet du taux d’actualisation). Sur les 63 dernières séances, au contraire, elle a accompagné la hausse des actions (t=2,6) : le marché y a vu une « bonne hausse des taux », portée par des chiffres de croissance comme le PIB du troisième trimestre à 4,3 %.
- Les données de la semaine sont toutefois contrastées. **Le PCE sous-jacent à 3,4 % est un signal d’inflation**, et l’estimation GDPNow de la Fed d’Atlanta pour le quatrième trimestre est passée de 1,5 % à 0,8 % ([macro du 24/12](/fr/posts/2026-12-24-macro.html)). Si la croissance ralentit alors que les taux réels (TIPS 5 ans à 2,712 %) restent élevés, on pourrait revenir au schéma de 2023–2025, où la hausse des taux réels est de nouveau lue comme un poids sur le taux d’actualisation.

## 4. Valorisation — le rendement des bénéfices est inférieur au taux nominal

| Élément | Valeur |
|---|---|
| Rendement des bénéfices E/P du S&P 500 (Shiller, décembre provisoire) | 3,99 % |
| 10 ans nominal / réel (TIPS) / BEI (22/12) | 5,02 % / 2,86 % / 2,16 % |
| Écart nominal (E/P − 10 ans) | **−1,03 pt** |
| Écart réel (E/P − taux réel) | +1,13 pt |

Les bénéfices croissent avec les prix : l’E/P est donc un rendement réel et, en théorie, doit être comparé au taux réel. En termes réels, les actions offrent encore une prime de 1,1 pt, mais cette marge est très mince par rapport aux années 2010 (taux réels autour de 0 %). C’est aussi pourquoi la prévision combinée du [rapport ERP](/fr/posts/2026-12-25-weekly-erp-bl-forecast-combination.html) de cette semaine (+7,3 % de rendement excédentaire sur 12 mois) est inférieure à la moyenne historique (+8,6 %).

## 5. Si la relation s’inverse — probabilité de perte à 12 mois d’un 60/40 (Monte-Carlo à variance réduite)

**Paramètres :** 60 % d’actions (S&P 500), 40 % d’obligations (obligation au pair à 10 ans détenue un an). Les actions sont log-normales, volatilité annuelle 15,8 % (252 dernières séances). Le rendement obligataire vaut \\(y_0-D\,\Delta y+\tfrac12 C\,\Delta y^2\\) (\\(y_0\\)=5,02 %, duration modifiée \\(D\\)=7,79, convexité \\(C\\)=73,5), et la variation de taux \\(\Delta y\\) est normale avec une volatilité annuelle de 75 pb (252 dernières séances). Le rendement attendu des actions est supposé égal à \\(y_0\\)+3 pts. **Seule la corrélation actions–obligations change d’un régime à l’autre** (valeurs du tableau de la section 2).

**Réduction de variance** (règle du centre : toute simulation de Monte-Carlo utilise une technique de réduction de variance)

1. **Variables antithétiques :** les tirages \\((Z_1,Z_2)\\) et \\((-Z_1,-Z_2)\\) sont utilisés par paires
2. **Variable de contrôle :** l’approximation linéaire \\(L=0{,}6\,\ell_e+0{,}4\,(y_0-D\,\Delta y)+\text{convexité moyenne}\\) (\\(\ell_e\\) = rendement logarithmique des actions) est exactement normale, donc \\(P(L<\ln(1+c))\\) est connue analytiquement. Son indicatrice sert de variable de contrôle pour l’indicatrice de perte réelle \\(\mathbf 1\{R_p<c\}\\).

$$\hat p=\frac1n\sum_{k=1}^{n}\Big[\bar Y_k-\hat\beta\big(\bar X_k-\Phi\big(\tfrac{\ln(1+c)-m_L}{s_L}\big)\big)\Big],\quad s_L^2=(0{,}6\sigma_e)^2+(0{,}4D\sigma_y)^2+2(0{,}6)(0{,}4)\sigma_e D\sigma_y\rho_{sb}$$

(\\(\bar Y_k,\bar X_k\\) sont les moyennes des paires antithétiques ; le MC simple est comparé sur 40 000 trajectoires indépendantes, même nombre de trajectoires)

| Régime | Corr. actions–obligations | Seuil de perte | MC simple (é.-t.) | Antithétique + contrôle (é.-t.) | Facteur de réduction | Trajectoires simples équivalentes |
|---|---|---|---|---|---|---|
| **63 dernières séances** | −0,37 | sous 0 % | 24,02 % (0,214 pt) | **24,13 %** (0,033 pt) | **41,6×** | environ 1,66 million |
| | | −5 % ou pire | 9,32 % (0,145 pt) | **9,38 %** (0,045 pt) | 10,6× | environ 430 000 |
| | | −10 % ou pire | 2,35 % (0,076 pt) | **2,31 %** (0,038 pt) | 4,0× | environ 160 000 |
| 2023–2025 | −0,00 | sous 0 % | 26,52 % (0,221 pt) | **26,18 %** (0,030 pt) | 53,6× | environ 2,14 millions |
| | | −5 % ou pire | 11,87 % (0,162 pt) | **11,80 %** (0,038 pt) | 18,3× | environ 730 000 |
| | | −10 % ou pire | 3,72 % (0,095 pt) | **3,73 %** (0,037 pt) | 6,6× | environ 260 000 |
| **2022** | +0,18 | sous 0 % | 27,33 % (0,223 pt) | **27,09 %** (0,027 pt) | 67,2× | environ 2,69 millions |
| | | −5 % ou pire | 12,97 % (0,168 pt) | **12,83 %** (0,035 pt) | 22,6× | environ 900 000 |
| | | −10 % ou pire | 4,64 % (0,105 pt) | **4,47 %** (0,036 pt) | 8,5× | environ 340 000 |

| Régime | Corr. actions–obligations | Rendement moyen 12 mois | Volatilité | VaR 95 % | ES 95 % |
|---|---|---|---|---|---|
| 2017–2019 | −0,39 | 7,09 % | 9,66 % | 7,4 % | 10,3 % |
| **63 dernières séances** | −0,37 | 7,11 % | 9,79 % | 7,5 % | 10,5 % |
| 2023–2025 | −0,00 | 7,09 % | 10,55 % | 8,8 % | 12,1 % |
| 2026 | +0,08 | 7,10 % | 10,79 % | 9,1 % | 12,5 % |
| **2022** | +0,18 | 7,12 % | 11,13 % | 9,8 % | 13,1 % |

- **Le rendement attendu est de 7,1 % dans tous les régimes, mais la probabilité de perdre 10 % ou plus double presque, de 2,3 % à 4,5 %.** Seule la corrélation a changé, et pourtant l’ES 95 % se dégrade de 2,6 pts. La disparition de l’effet de diversification est le principal risque d’un 60/40.
- La réduction de variance atteint 42 à 67× au seuil de 0 %. Plus loin dans la queue (−10 %), la part des trajectoires où l’approximation linéaire et la perte réelle divergent augmente, et le facteur tombe à 4–9×. Malgré cela, 40 000 trajectoires donnent la précision de 160 000 à 340 000 trajectoires simples.
- Une corrélation de seulement +0,18 suffit à augmenter ainsi le risque. Lors d’une année comme 2022, la volatilité des actions (24 %) et celle des taux (124 pb) ont aussi augmenté : le tableau doit donc être lu comme **une borne inférieure qui isole l’effet de la corrélation**.

## 6. Synthèse — les leçons de l’enjeu de la semaine

1. **« Des taux à 5 % et des actions au plus haut » n’est pas une contradiction.** Sur les trois derniers mois, la hausse des taux est venue avec les anticipations de croissance (taux réels) : actions et taux ont évolué dans le même sens (corrélation +0,37, EWMA +0,49).
2. **Mais ce régime est court et instable.** Pendant la majeure partie de 2026, la corrélation était nulle ou négative, et elle valait −0,71 en juin. Ce qui distingue les régimes, c’est la cause de la hausse des taux : des taux réels tirés par la croissance ne gênent pas les actions ; des taux tirés par l’inflation et le resserrement les font baisser.
3. **Les données de la semaine ont accru le risque du second cas.** PCE sous-jacent à 3,4 % (plus haut de trois ans), taux réel des TIPS 5 ans à 2,712 % (plus haut depuis 2008), GDPNow du quatrième trimestre à 0,8 % (ralentissement). Si les actions commencent à baisser les jours de hausse des taux (corrélation glissante sous zéro), il faudra y voir un signal de changement de régime.
4. **Pour un investisseur 60/40, la corrélation compte plus que le rendement attendu.** Ramener la seule corrélation à son niveau de 2022 double la probabilité d’une perte de 10 % à 12 mois. L’hypothèse que les obligations jouent un rôle d’assurance doit être vérifiée chaque semaine sur les données.
5. Le centre mettra à jour chaque semaine les corrélations glissante sur 63 jours et EWMA et les suivra dans les rapports d’enjeu.

## Téléchargements {#download}

[📦 Télécharger l’exemple de l’enjeu de la semaine (zip, environ 0,5 Mo)](/downloads/weekly-issue-rates-equity-2026-12-25.zip)

- **Rates_Equity_Weekly_Issue_2026-12-25.xlsx**
  - **데이터 / données** — données quotidiennes brutes de la FRED (SP500, DGS10, DFII10, T10YIE), rendements et variations de taux en formules
  - **상관 / corrélation** — CORREL glissante sur 63 jours, récurrences EWMA de variance et covariance et corrélation (changer λ pour recalculer), écart avec Python (10⁻¹⁴), part des jours de corrélation positive en 2026, graphique
  - **구간회귀 / régression par période** — corrélations, coefficients, t et R² par `SLOPE` et `LINEST`, réaction à un choc de +50 pb
  - **주간 / hebdomadaire** — variations des sept dernières semaines (formules renvoyant à la feuille de données)
  - **밸류에이션 / valorisation** — rendement des bénéfices et écarts avec les taux nominal et réel
  - **몬테카를로 / Monte-Carlo** — volatilités (`STDEV.S`), duration et convexité (tableau de flux en formules), probabilités exactes de la variable de contrôle (`NORM.S.DIST`, écart de 10⁻¹⁵ avec Python), résultats MC Python et facteurs de réduction
- **rates_equity.py** (analyse complète), **fetch_fred.py** (téléchargement FRED ; clé lue dans la variable d’environnement FRED_API_KEY), **build_excel.py**, **data/** (CSV quotidien FRED), **README.txt**

🔒 L’archive est chiffrée en AES-256 ; demandez le mot de passe au centre de recherche. L’outil d’extraction intégré de Windows ne gère pas l’AES : utilisez **7-Zip** ou **Bandizip** (**Keka** sur Mac).

**Sources des données :** FRED [SP500](https://fred.stlouisfed.org/series/SP500), [DGS10](https://fred.stlouisfed.org/series/DGS10), [DFII10](https://fred.stlouisfed.org/series/DFII10), [T10YIE](https://fred.stlouisfed.org/series/T10YIE) (2017-01-03 à 2026-12-22). Niveaux d’indices et indicateurs — tableau du centre ([À la une du 22/12](/fr/posts/2026-12-22-hot-news.html), [À la une du 24/12](/fr/posts/2026-12-24-hot-news.html), [macro du 24/12](/fr/posts/2026-12-24-macro.html)). E/P — données de Shiller (décembre provisoire).

**Références :** Campbell, Sunderam & Viceira (2017), *Inflation Bets or Deflation Hedges? The Changing Risks of Nominal Bonds* ; Baele, Bekaert & Inghelbrecht (2010), *The Determinants of Stock and Bond Return Comovements* ; Ilmanen (2003), *Stock-Bond Correlations* ; Asness (2003), *Fight the Fed Model* ; J.P. Morgan/Reuters (1996), *RiskMetrics — Technical Document* ; Glasserman (2003), *Monte Carlo Methods in Financial Engineering*.

> Ce rapport est fourni à des fins de recherche et d’information et ne constitue pas une recommandation d’achat ou de vente d’un produit financier. Les résultats calculés sur données historiques et les simulations ne garantissent pas les performances futures.
