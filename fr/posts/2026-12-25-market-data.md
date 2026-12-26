---
layout: post
title: "[Données de marché] 25 décembre — KOSPI, actions américaines (réveillon de Noël), taux du Trésor, matières premières et change en un coup d’œil"
date: 2026-12-25 07:25:00 +0900
categories: [board]
tag: "마켓데이터"
section: /board.html
author: "Centre de recherche"
ko_url: /posts/2026-12-25-market-data.html
---
## Actions coréennes (clôture du 24 décembre)

| Indice | Clôture | Variation |
|---|---|---|
| KOSPI | **5 246,43** | +22,99 (+0,44 %) |
| KOSDAQ | **737,23** | −3,30 (−0,45 %) |
| USD/KRW | **1 335,4** | −3,5 wons |

| Achats nets sur le KOSPI par investisseur | Montant |
|---|---|
| Étrangers | −434,3 Md KRW |
| Institutionnels | +1 542,4 Md KRW |
| Particuliers | −1 151,4 Md KRW |

| Valeurs clés | Clôture | Variation |
|---|---|---|
| Samsung Electronics | 183 700 KRW | +1,60 % |
| SK hynix | 1 178 000 KRW | +0,08 % |
| SK Square | | +2,88 % |
| Hyundai Motor | | +3,16 % |
| LG Energy Solution | | −3,15 % |
| Samsung Biologics | | −0,97 % |

## Actions américaines (clôture du 24 décembre, fermeture anticipée à 13 h)

| Indice | Clôture | Variation |
|---|---|---|
| Dow Jones | 50 539,15 | +432,69 (+0,86 %) |
| S&P 500 | 7 430,93 | +52,49 (+0,71 %) |
| Nasdaq Composite | 25 187,15 | +158,19 (+0,63 %) |
| Russell 2000 | 2 701,40 | +0,47 % |
| SPY (ETF S&P 500) | 740,23 $ | +5,79 (+0,79 %) |

Indices : AP (publié par El Balad) ; SPY : FMP.

## Taux du Trésor américain (Trésor, 24 décembre)

| Échéance | Taux | Variation |
|---|---|---|
| 3 mois | 4,46 % | 0 pb |
| 6 mois | 4,66 % | 0 pb |
| 1 an | 4,77 % | +2 pb |
| 2 ans | 4,85 % | −1 pb |
| 5 ans | 4,86 % | −1 pb |
| 10 ans | 5,04 % | +1 pb |
| 30 ans | 5,43 % | +1 pb |

L’écart 10 ans − 2 ans est de +19 pb, un peu plus pentu que la veille (+17 pb).

## Matières premières

| Actif | Prix | Variation | Base |
|---|---|---|---|
| Or à terme | 3 646,70 $ | +28,10 (+0,78 %) | cotation FMP |
| Brent | 88,22 $ | −0,3 % | AP via El Balad |

## Calendrier des fêtes

| Date | Événement |
|---|---|
| Ven. 25 | Marchés actions américains fermés pour Noël |
| Lun. 28 | Réouverture des marchés actions américains |

## Commentaire

- **Forme de la courbe** : les taux montent de 4,35 % à 1 mois jusqu’à 5,43 % à 30 ans. Le 2 ans reste bloqué vers 4,85 %, tandis que le 10 ans repasse au-dessus de 5 %, à 5,04 %. Les espoirs de baisse du taux directeur s’estompent, et les longues maturités portent une prime de terme liée aux pressions budgétaires et à l’offre de titres.
- **Les actions résistent aux taux** : malgré un 10 ans au-dessus de 5 %, les trois grands indices américains ont gagné 0,6 à 0,9 % le soir de Noël. Les volumes de fin d’année étaient faibles : il ne faut pas lire cette hausse directement comme une tendance.
- **Flux en Corée** : les institutionnels ont acheté 1 500 milliards de wons et absorbé les ventes étrangères. Le won s’est raffermi à 1 335,4 pour un dollar, ce qui allège un peu les pertes des étrangers exprimées en dollars.

## Analyse par modèle ① Courbe de Nelson-Siegel

Nous avons ajusté le modèle de Nelson-Siegel aux 12 maturités de la courbe du Trésor américain du 24 décembre.

$$y(\tau)=\beta_0+\beta_1\frac{1-e^{-\lambda\tau}}{\lambda\tau}+\beta_2\left(\frac{1-e^{-\lambda\tau}}{\lambda\tau}-e^{-\lambda\tau}\right)$$

\\(\lambda\\) a été obtenu par recherche sur grille et les \\(\beta\\) par moindres carrés.

| Facteur | Estimation | Signification |
|---|---|---|
| \\(\beta_0\\) (niveau) | 5,66 % | Niveau des taux aux très longues maturités |
| \\(\beta_1\\) (pente) | −1,14 pt | Les taux courts sont environ 1,1 point sous les taux longs |
| \\(\beta_2\\) (courbure) | −0,01 pt | Presque pas de bosse aux maturités intermédiaires |
| \\(\lambda\\) | 0,188 | Le facteur de pente s’efface vite au-delà de 3 à 4 ans |
| Erreur d’ajustement (RMSE) | 10,4 pb | |

**Résidus (observé − modèle)** : le 1 an (+15,6 pb) et le 2 ans (+14,7 pb) rapportent plus que la courbe (relativement bon marché). Le 7 ans (−8,8 pb) et le 10 ans (−9,8 pb) rapportent moins (relativement chers). Le 20 ans reste au-dessus de la courbe, à +10,3 pb.

Les **taux à terme instantanés** du modèle sont de 4,71 % dans 1 an, 4,87 % dans 2 ans, 5,21 % dans 5 ans et 5,44 % dans 9 ans. Les prix de marché n’intègrent presque aucune anticipation de baisse des taux.

## Analyse par modèle ② Prévision du 10 ans par retour à la moyenne (OU)

Nous traitons le taux à 10 ans \\(r_t\\) comme un processus d’Ornstein-Uhlenbeck (Vasicek), estimé en données mensuelles comme un AR(1).

$$dr_t=\kappa(\theta-r_t)\,dt+\sigma\,dW_t\quad\Longleftrightarrow\quad r_{t+1}=a+b\,r_t+\varepsilon_{t+1},\;\; b=e^{-\kappa\Delta t},\;\; \theta=\frac{a}{1-b}$$

**Estimations (mensuel, 2000-01 à 2026-11, n=322)** : \\(b=0{,}9786\\), \\(\theta=3{,}11\ \%\\), \\(\kappa=0{,}26\\) par an (demi-vie d’environ 32 mois), écart-type du choc mensuel \\(\sigma=0{,}21\\) point. Le point de départ est le 10 ans du 24 décembre, à 5,04 %. La loi à \\(h\\) mois est exactement normale.

$$\mathbb{E}[r_{t+h}]=\theta+(r_t-\theta)b^{h},\qquad \mathrm{Var}[r_{t+h}]=\sigma^2\frac{1-b^{2h}}{1-b^{2}}$$

| Horizon | Moyenne | Intervalle à 90 % | Probabilité |
|---|---|---|---|
| 3 mois | 4,92 % | 4,33–5,51 % | Au-dessus de 5 % : 41,1 % |
| 12 mois | 4,60 % | 3,52–5,68 % | Sous 4,5 % : 43,9 % |

**Monte-Carlo (probabilité dépendant du chemin)** : la probabilité que le 10 ans de fin de mois touche au moins une fois 5,25 % ou plus dans les 12 prochains mois est de **45,5 %** (erreur type 0,10 point) ; pour 5,50 %, elle est de **22,2 %**. Nous avons combiné variables antithétiques et variable de contrôle (l’indicatrice « au moins 5,25 % dans 12 mois », dont la probabilité est connue exactement). Avec 100 000 trajectoires, nous obtenons la précision d’environ 235 000 trajectoires de Monte-Carlo simple (facteur de réduction de variance **2,35×**).

**Limites** : sur les 10 dernières années seulement (2016-12 à 2026-11), \\(b=0{,}998\\), proche d’une racine unitaire : le retour à la moyenne ne peut pas être confirmé. Le \\(\theta=3{,}11\ \%\\) de l’échantillon long est fortement marqué par les années de taux bas des décennies 2000 et 2010. La prévision ci-dessus est donc **un scénario qui suppose que le retour à la moyenne statistique tient toujours**, pas une projection.

**Comparaison des deux modèles** : l’écart entre les taux à terme de Nelson-Siegel (5,2–5,4 %) et la moyenne OU à 12 mois (4,60 %) montre que le marché intègre une prime de terme élevée et des taux durablement hauts, et non un retour à la moyenne historique.

## Pistes d’investissement

- **Obligations** : un 10 ans au-dessus de 5 % est attrayant pour le portage, mais l’intervalle à 90 % du modèle sur 12 mois dépasse 2 points. Construire une échelle ou un haltère dans le temps est plus efficace, à risque égal, que d’acheter du long d’un seul coup. D’après les résidus de Nelson-Siegel, les titres à 1–2 ans sont bon marché par rapport à la courbe et conviennent à la trésorerie, tandis que les 7–10 ans sont relativement chers.
- **Actions** : avec un 10 ans à 5 % ou plus, l’attrait relatif des actions (rendement des bénéfices moins taux obligataire) est mince. Il s’agit d’un rallye en volumes de fin d’année faibles ; dans un scénario de hausse des taux vers 5,25–5,5 % (probabilité de 22 à 46 % ci-dessus), la volatilité des valeurs de croissance chèrement valorisées pourrait augmenter (voir la logique de duration dans [l’article sur les surprises de résultats](/fr/posts/2026-12-21-earnings-expectations.html)).
- **Corée** : un won plus ferme et les achats institutionnels soutiennent l’indice, mais les étrangers restent vendeurs nets. Si les taux longs américains montent encore, la vigueur du dollar pourrait de nouveau peser sur les flux étrangers : un retour au-dessus de 1 350 wons par dollar est à surveiller comme signal d’alerte.
- **Or** : les contrats à terme sur l’or ont rebondi, mais des taux réels élevés (rendement réel des TIPS à 5 ans autour de 2,7 %) pénalisent un actif sans rendement comme l’or.

**Sources :** [Hanyang Economy (en coréen)](https://www.hanyangeconomy.com/news/articleView.html?idxno=80310), [AP via El Balad](https://el-balad.com/17079010), [StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-24-2026), [Taux du Trésor américain](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve), [FMP (SPY, or à terme, taux du Trésor)](https://site.financialmodelingprep.com/)

> Ce document est fourni à des fins de recherche et d’information et ne constitue pas un conseil en investissement.
