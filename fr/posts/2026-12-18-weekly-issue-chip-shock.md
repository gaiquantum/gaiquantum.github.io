---
layout: post
title: "[Enjeu de la semaine] Le yo-yo des puces IA et le choc du KOSPI — quand les séances à ±8 % deviennent normales, comment mesurer le risque de queue ?"
date: 2026-12-18 20:40:00 +0900
categories: [weekly]
tag: "주간 리포트"
section: /weekly.html
author: "Centre de recherche"
summary: "Le principal enjeu de marché de la semaine a été les semi-conducteurs. Tandis que l’indice américain des puces passait de −4,7 % à +8,65 % en une séance, le KOSPI a chuté de 5,36 % le 11 décembre et les investisseurs étrangers ont vendu dix séances d’affilée. Avec les données quotidiennes de l’ETF des puces (SOXX) et du S&P 500 (SPY), nous calculons le regroupement de volatilité (EWMA), le bêta « puces » du S&P 500, un backtest de la VaR à 99 % et le risque de queue à 20 séances par Monte-Carlo à variance réduite. Avec une volatilité déjà proche de 80 % par an, les grands mouvements de la semaine n’étaient que des événements à 1–2σ, et la VaR normale sous-estimait les queues des puces."
ko_url: /posts/2026-12-18-weekly-issue-chip-shock.html
---
À partir de cette semaine, le centre publie, en plus du [rapport régulier IA ERP·Black-Litterman](/fr/posts/2026-12-18-weekly-erp-bl-model-improvements.html), un **rapport hebdomadaire sur l’enjeu de la semaine** : nous choisissons **le principal enjeu de la semaine sur les marchés boursiers et financiers (deux si nécessaire)**, l’analysons et y joignons un exemple (code Python + Excel à formules). Premier sujet : **le yo-yo des puces IA et le choc du KOSPI**.

> En bref : la volatilité quotidienne de l’ETF des puces (SOXX) atteint **environ 83 % en annualisé** (5,2 % par jour), plus de trois fois celle du S&P 500. À ce niveau, la hausse de +8,7 % des puces cette semaine n’est qu’un mouvement de **1,8σ**. Le fond de l’affaire, c’est que la volatilité reste élevée (regroupement de volatilité). Environ **deux tiers des variations quotidiennes du S&P 500 ont suivi les puces**, et la VaR normale à 99 % a été dépassée par les pertes des puces **cinq fois plus souvent que prévu** : elle est rejetée statistiquement. Dans un modèle où la volatilité se met à jour chaque jour, la probabilité que les puces **perdent 20 % ou plus dans les 20 prochaines séances est de 19,2 %**, plus qu’à volatilité constante (16,9 %).

## La semaine en un coup d’œil

| Date (Séoul) | KOSPI | Achats nets étrangers | KRW par USD | Séance US précédente SOXX / SPY |
|---|---|---|---|---|
| 10/12 (jeu.) | 5 351,09 (+1,71 %) | – | 1 321,2 | +3,51 % / +0,05 % |
| 11/12 (ven.) | **5 064,32 (−5,36 %)** | **−2 691,8 Md KRW** | 1 327,7 | **−5,02 %** / −2,93 % |
| 14/12 (lun.) | 5 131,24 (+1,32 %) | −964,3 Md KRW | 1 322,3 | +3,89 % / +0,25 % |
| 15/12 (mar.) | 5 010,04 (−2,36 %) | **−2 802,9 Md KRW** | 1 344,4 | −3,28 % / −1,11 % |
| 16/12 (mer.) | 5 039,69 (+0,59 %) | −941,3 Md KRW | 1 350,0 | −0,74 % / −1,27 % |
| 17/12 (jeu.) | 5 153,66 (+2,26 %) | −483,0 Md KRW | 1 344,8 | **+6,57 %** / +1,10 % |
| (réf.) 17/12, US | | | | **+8,73 % / +3,30 %** |

- Le lendemain du recul de 4,7 % des puces américaines (indice des semi-conducteurs de Philadelphie) le 10 décembre, le KOSPI a **chuté de 5,36 %**. SK hynix a perdu 8,12 % et Samsung Electronics 5,89 % ; 118 titres ont monté et 765 baissé. Le Seoul Shinmun a cité la crainte d’un resserrement prolongé de la Fed face à l’inflation américaine, le coût de financement des centres de données IA, les ventes étrangères de puces et la faible liquidité de fin d’année.
- Les investisseurs étrangers ont vendu le KOSPI **dix séances d’affilée** jusqu’au 17 décembre ; sur les seules cinq séances du 11 au 17 décembre, leurs ventes nettes ont atteint **7 883 milliards de wons**.
- Du 10 au 17 décembre, le KOSPI a reculé de 3,69 % et le won de 1,79 % : **en dollars, le KOSPI a perdu 5,38 %** (voir notre [note de décomposition change](/fr/posts/2026-12-17-fx-dollar-return.html)).
- Aux États-Unis, le S&P 500 est entré en correction à −10,7 % de son sommet (14/12), puis est remonté à 7 196 grâce au rebond des puces de +6,6 % et +8,7 % en deux séances.
- Sur seulement six observations, la corrélation entre « rendement des puces US la veille » et « rendement du KOSPI le lendemain » est de **0,92** : le KOSPI a évolué comme l’édition du lendemain des puces américaines.

---

## 1. Ce que nous avons calculé

| Question | Méthode | Données |
|---|---|---|
| Quel est le niveau de volatilité des puces ? | EWMA RiskMetrics (\\(\lambda=0,94\\)) | Clôtures quotidiennes SOXX et SPY 2026.07.29–12.17 (99 rendements) |
| À quel point le S&P 500 dépend-il des puces ? | Bêta MCO, corrélation et bêta EWMA | idem |
| La VaR usuelle a-t-elle résisté ? | VaR EWMA normale à 99 %, test de Kupiec | 79 dernières séances |
| Risque de queue sur 20 séances ? | Monte-Carlo à volatilité actualisée + réduction de variance | volatilité au 18/12 |

SOXX a fait l’objet d’une division 3 pour 1 le 5 novembre 2026 ; les prix antérieurs sont donc divisés par 3 (450,41 la veille de la division → 150,14).

**Volatilité EWMA.** Le choc d’hier augmente la variance d’aujourd’hui, et l’effet s’éteint au rythme \\(\lambda\\).

$$\sigma_t^2=\lambda\,\sigma_{t-1}^2+(1-\lambda)\,r_{t-1}^2,\qquad \sigma_{12,t}=\lambda\,\sigma_{12,t-1}+(1-\lambda)\,r_{1,t-1}r_{2,t-1},\qquad \rho_t=\frac{\sigma_{12,t}}{\sigma_{1,t}\sigma_{2,t}}$$

Avec \\(\lambda=0,94\\), la demi-vie d’un choc est d’environ 11 séances. La valeur de départ est la moyenne des rendements au carré des 20 premiers jours, et la valeur du jour \\(t\\) n’utilise que l’information jusqu’à la veille (une prévision).

## 2. Volatilité — la « flambée » de la semaine n’était qu’un mouvement à 1,8σ

| Mesure | SOXX (puces) | SPY (S&P 500) |
|---|---|---|
| Volatilité annualisée sur toute la période | **63,3 %** | 18,8 % |
| σ quotidien EWMA au 18/12 (annualisé) | **5,21 % (82,8 %)** | 1,65 % (26,2 %) |
| σ EWMA minimal / maximal sur la période | 2,20 % (14/10) / 5,87 % (25/11) | |
| Jours avec \\(\lvert r\rvert\ge5\,\%\\) / \\(\ge8\,\%\\) (sur 99) | **17 / 7** | |
| Rendement du 17/12 et valeur standardisée \\(z=r/\sigma\\) | +8,73 % → **z = 1,78** | +3,30 % → z = 2,22 |

**Plus grands mouvements standardisés (selon z)**

| Date | SOXX | SPY | σ prévu ce jour-là | z |
|---|---|---|---|---|
| 05/11 | **−12,15 %** | −4,41 % | 3,31 % | **−3,67** |
| 30/10 | −8,24 % | −1,77 % | 2,74 % | −3,01 |
| 22/10 | −6,79 % | −1,18 % | 2,35 % | −2,89 |
| 23/11 | +13,63 % | +4,71 % | 4,74 % | +2,87 |
| 20/11 | −10,55 % | −3,64 % | 4,10 % | −2,57 |

- La volatilité des puces a été multipliée par **2,7**, de 2,2 % par jour mi-octobre à 5,9 % fin novembre, et n’a presque pas baissé depuis. Les vrais « événements » ont été les chutes de fin octobre et de novembre ; les −5,0 %, +6,6 % et +8,7 % de cette semaine étaient **des mouvements ordinaires dans une volatilité plus élevée**.
- C’est le **regroupement de volatilité** : les grands mouvements suivent les grands mouvements, et un rebond d’un jour (+8,7 %) ne doit pas être lu comme la fin du risque. Au même σ, un −8,7 % est tout aussi probable.

## 3. Le bêta « puces » du S&P 500

$$r_{\text{SPY},t}=\alpha+\beta\,r_{\text{SOXX},t}+\varepsilon_t$$

| Élément | Valeur |
|---|---|
| \\(\beta\\) (MCO, 99 jours) | **0,244** |
| \\(R^2\\) | **67,5 %** |
| Corrélation (toute la période / EWMA au 18/12) | 0,82 / **0,87** (0,52–0,92 sur la période) |
| Bêta EWMA (18/12) | 0,275 |

**Choc sur les puces → variation attendue du S&P 500**

| Choc d’un jour sur SOXX | −12 % | −8 % | −5 % | +5 % | +8 % | +12 % |
|---|---|---|---|---|---|---|
| SPY (β MCO) | −2,95 % | −1,97 % | −1,24 % | +1,20 % | +1,94 % | +2,91 % |

- Les puces ne représentent qu’une partie de la capitalisation du S&P 500, et pourtant **environ deux tiers de ses variations quotidiennes ont suivi les puces**. Comme l’investissement dans l’infrastructure IA irrigue les géants de la tech, l’énergie et les centres de données, tout l’indice est lié à un seul facteur « puces ».
- Le mouvement des puces du 17 décembre (+8,73 %) multiplié par le bêta donne SPY +2,1 %, alors que SPY a gagné 3,30 % ; des facteurs extérieurs aux puces (comme de solides chiffres d’inscriptions au chômage) ont ajouté 1,2 pt.
- Le KOSPI, bien plus pondéré en géants des puces que le marché américain, réagit plus fortement au même choc : son −5,36 % du 11 décembre était presque de la même taille que le −5,02 % de SOXX la veille.

## 4. La VaR usuelle a-t-elle tenu ? — test de Kupiec

La VaR EWMA à 99 % sous hypothèse normale est \\(\text{VaR}_{99,t}=2,326\,\sigma_t\\). Nous avons compté combien de fois les pertes réelles l’ont dépassée sur 79 séances.

$$LR=-2\Big[(N-k)\ln(0,99)+k\ln(0,01)-(N-k)\ln\big(1-\tfrac kN\big)-k\ln\tfrac kN\Big]\sim\chi^2_1$$

| Élément | SOXX | SPY |
|---|---|---|
| Jours évalués \\(N\\) | 79 | 79 |
| Dépassements \\(k\\) (0,79 attendu) | **4** (22/10, 30/10, 05/11, 20/11) | 3 (30/10, 05/11, 20/11) |
| Taux de dépassement | **5,1 %** | 3,8 % |
| LR / p-valeur | 6,69 / **0,010** | 3,65 / 0,056 |
| Verdict (5 %) | **Rejet — queues sous-estimées** | Maintenue, de justesse |

- Pour les puces, le taux de dépassement a été de 5 % au lieu de 1 % : **la VaR normale a sous-estimé les queues**. Les premiers chocs de la montée de volatilité (22/10, 30/10, 05/11) sont survenus avant que l’EWMA ne puisse rattraper.
- En pratique, les portefeuilles très exposés aux puces (y compris le KOSPI) devraient aussi utiliser ① des distributions à queues épaisses (Student t, par exemple), ② des scénarios de stress (une séance à −12 %) et ③ des simulations à volatilité actualisée comme ci-dessous.

## 5. Risque de queue sur les 20 prochaines séances — Monte-Carlo à variance réduite

À partir de la volatilité du 18/12 (SOXX 5,21 %, SPY 1,65 %), nous avons généré 40 000 trajectoires de 20 séances. Sur chaque trajectoire, la volatilité est actualisée chaque jour selon la règle EWMA : une perte augmente la volatilité du lendemain.

**Réduction de variance** (règle du centre : toute simulation Monte-Carlo utilise une méthode de réduction de variance)

1. **Variables antithétiques** : \\(Z\\) et \\(-Z\\) utilisés par paires
2. **Variable de contrôle** : le log-rendement de la trajectoire « à volatilité constante » construite avec les mêmes nombres aléatoires, \\(L=\sigma_0\sum_{k=1}^{20}Z_k\\), est exactement normal ; sa probabilité de perte est donc connue analytiquement.

$$\hat p_{CV}=\frac1n\sum_{i}\Big[Y_i-\hat\beta\Big(X_i-\Phi\Big(\frac{\ln(1+c)}{\sigma_0\sqrt{20}}\Big)\Big)\Big],\quad Y_i=\mathbf 1\{R_{20,i}<c\},\ X_i=\mathbf 1\{L_i<\ln(1+c)\}$$

| Actif | Seuil de perte à 20 jours | MC simple (e.t.) | Antithétique + contrôle (e.t.) | Facteur de réduction | Trajectoires simples équivalentes | Exact, volatilité constante |
|---|---|---|---|---|---|---|
| SOXX | ≤ −10 % | 35,58 % (0,239 pt) | **35,80 %** (0,089 pt) | **7,2×** | ≈ 290 000 | 32,57 % |
| | ≤ −20 % | 19,01 % (0,196 pt) | **19,16 %** (0,089 pt) | 4,8× | ≈ 190 000 | 16,93 % |
| | ≤ −30 % | 7,84 % (0,134 pt) | **7,81 %** (0,072 pt) | 3,5× | ≈ 140 000 | 6,31 % |
| SPY | ≤ −5 % | 24,91 % (0,216 pt) | **24,53 %** (0,077 pt) | 7,8× | ≈ 310 000 | 24,39 % |
| | ≤ −10 % | 8,00 % (0,136 pt) | **7,96 %** (0,062 pt) | 4,8× | ≈ 190 000 | 7,71 % |

| Actif | VaR 95 % à 20 jours | VaR 99 % | ES 95 % |
|---|---|---|---|
| SOXX | 34,1 % | 45,8 % | 41,2 % |
| SPY | 11,7 % | 16,8 % | 14,9 % |

- **Une volatilité actualisée épaissit les queues.** La probabilité que les puces perdent 30 % ou plus en 20 séances est de 6,3 % à volatilité constante, mais de 7,8 % dans le modèle actualisé, soit environ 1,2 fois plus, et l’écart grandit dans la queue.
- Les facteurs de réduction de variance vont de 3,5 à 7,8×. Comme la probabilité de la variable de contrôle est connue exactement, 40 000 trajectoires donnent la précision de 140 000 à 310 000 trajectoires simples. Plus loin dans la queue, les deux indicatrices divergent sur davantage de trajectoires et le facteur diminue.
- Ces chiffres ne sont pas des prévisions mais **l’ampleur du risque si la volatilité actuelle persiste**. Les chocs sont normaux ; comme le montre la section 4, les vraies queues peuvent être encore plus épaisses.

## 6. Ce que nous retenons de l’enjeu de la semaine

1. **Cette semaine n’a pas apporté un nouveau choc, mais une volatilité élevée qui persiste.** Avec une volatilité des puces de 5 % par jour (plus de 80 % par an), ±8 % est un mouvement à 1–2σ. Une séance de rebond ne signifie pas la fin du risque.
2. **Le S&P 500 et le KOSPI dépendent tous deux d’un seul facteur « puces ».** Deux tiers des variations du S&P 500 ont suivi les puces, et le KOSPI a répliqué presque à l’identique les puces américaines de la veille. La diversification fonctionne moins que d’habitude.
3. **La VaR normale a sous-estimé les queues des puces** (rejet de Kupiec). Les portefeuilles très exposés aux puces ou au KOSPI devraient y ajouter scénarios de stress et simulations à volatilité actualisée.
4. Dix séances de ventes étrangères et un won plus faible ont rendu la perte du KOSPI en dollars supérieure de 1,7 pt à sa perte en wons. Un retour des achats étrangers exigera sans doute à la fois une volatilité des puces plus basse et un change plus stable.
5. C’est cohérent avec la conclusion du [rapport ERP·Black-Litterman](/fr/posts/2026-12-18-weekly-erp-bl-model-improvements.html) publié le même jour (pas de vue, pondérations de marché conservées) : avec une volatilité aussi élevée, mieux vaut ne pas modifier les pondérations sur la base d’une vue dont le pouvoir prédictif n’a pas été validé.

## Téléchargements {#download}

[📦 Télécharger l’exemple de l’enjeu de la semaine (zip, environ 0,05 Mo)](/downloads/weekly-issue-chip-shock-2026-12-18.zip)

- **Chip_Shock_Weekly_Issue_2026-12-18.xlsx** — données (ajustement de la division, formules de rendement), **EWMA** (récurrences de variance et de covariance ; volatilité, corrélation, bêta, z, VaR à 99 % et indicateurs de dépassement sont tous des formules, recalculées si λ change), **bêta puces** (SLOPE, RSQ, scénarios de choc), **backtest de VaR** (LR de Kupiec, CHISQ.DIST.RT), **semaine du KOSPI** (rendements en dollars), **Monte-Carlo** (MC simple vs antithétique + contrôle, facteurs de réduction, probabilités exactes en formules NORM.S.DIST). Le recalcul sous LibreOffice concorde avec Python (écart EWMA nul)
- **chip_shock.py** (analyse complète), **build_excel.py**, **data/** (clôtures quotidiennes SOXX et SPY, tableau hebdomadaire du KOSPI), **README.txt**

🔒 L’archive est chiffrée en AES-256 ; demandez le mot de passe au centre de recherche. L’outil d’extraction intégré de Windows ne gère pas l’AES : utilisez **7-Zip** ou **Bandizip** (**Keka** sur Mac).

**Sources des données :** clôtures quotidiennes SOXX et SPY — Alpha Vantage TIME_SERIES_DAILY. KOSPI, achats nets étrangers et change — articles originaux (Seoul Shinmun, Market Times, Asia Economy, etc.) cités dans les brèves du tableau d’affichage du centre ([14/12](/fr/posts/2026-12-14-hot-news.html), [15/12](/fr/posts/2026-12-15-hot-news.html), [16/12](/fr/posts/2026-12-16-hot-news.html), [17/12](/fr/posts/2026-12-17-hot-news.html), [18/12](/fr/posts/2026-12-18-hot-news.html)). Division 3 pour 1 de SOXX : [Pluang](https://pluang.com/en/news-feed/soxx-split-3-untuk-1-apa-yang-berubah-dan-tetap).

**Références :** J.P. Morgan/Reuters (1996), *RiskMetrics — Technical Document* ; Kupiec (1995), *Techniques for Verifying the Accuracy of Risk Measurement Models* ; Engle (1982), Bollerslev (1986) — ARCH/GARCH ; Glasserman (2003), *Monte Carlo Methods in Financial Engineering*.

> Ce rapport est fourni à des fins de recherche et d’information uniquement et ne constitue pas une recommandation d’achat ou de vente d’un produit financier. Les résultats calculés sur données historiques et les simulations ne garantissent pas les performances futures.
