---
title: "Estimations de couverture"
lastUpdated: 2026-12-24
---

<!-- AUTO-TRANSLATED from 06c_coverage_estimates.md -->
<!-- REVIEWED -->



## Contexte et objectif

### Objectif du module

L'estimation de la couverture mesure la couverture des services de santé en combinant les volumes de services ajustés issus du système national d'information sanitaire (SNIS), les projections démographiques des Perspectives de la population mondiale des Nations unies (UN WPP) et les données d'enquêtes auprès des ménages. Les données d'enquête proviennent aujourd'hui surtout des Enquêtes démographiques et de santé (EDS) et des enquêtes par grappes à indicateurs multiples (MICS), et d'autres enquêtes représentatives au niveau national peuvent être ajoutées dès qu'elles sont disponibles. Le résultat est la part de la population cible qui a reçu un service de santé donné, une mesure standardisée de la portée des services pour le suivi, la comparaison et les analyses ultérieures.

Le travail est réparti entre deux modules qui s'exécutent toujours l'un après l'autre :

- **Dénominateurs de couverture** (partie 1) construit les populations cibles (dénominateurs) de plusieurs façons, calcule la couverture avec chacune d'elles et retient une seule chaîne de dénominateurs pour toute l'analyse en comparant les chaînes avec UN WPP.

- **Estimations de couverture** (partie 2) applique la chaîne retenue, ou une chaîne imposée par l'utilisateur à sa place, et prolonge la couverture des enquêtes sur les années sans enquête à l'aide des tendances des données du SNIS.

Ensemble, les deux modules transforment les volumes de services administratifs en estimations de couverture que l'on peut suivre dans le temps et comparer entre niveaux géographiques.

### Justification analytique

La couverture des services de santé est un indicateur central pour évaluer la performance et l'équité du système de santé. Le module Ajustements de la qualité des données produit des volumes de services ajustés, mais ces chiffres seuls ne disent pas dans quelle mesure les services atteignent les personnes auxquelles ils sont destinés. Les estimations de couverture replacent la prestation de services dans son contexte en rapportant les volumes de services aux besoins de la population.

Les modules répondent à quatre difficultés :

- **Sources de données multiples** : les données du SNIS sont combinées avec les données d'enquête et les projections démographiques des Nations unies

- **Incertitude sur les dénominateurs** : les différentes façons d'estimer les populations cibles donnent des résultats différents, c'est pourquoi plusieurs sont construites et comparées

- **Écarts dans le temps** : les enquêtes ont lieu tous les trois à cinq ans ; les modules projettent des estimations pour les années intermédiaires à l'aide des tendances du SNIS

- **Analyse infranationale** : la couverture peut être suivie aux niveaux national, régional et du district

### Points clés

| Composante | Détails |
|-----------|---------|
| **Entrées** | Volumes de services du SNIS ajustés (national et infranational) issus du module Ajustements de la qualité des données<br>Données de couverture des enquêtes (EDS, MICS et autres enquêtes) et données démographiques UN WPP, importées par la plateforme sous forme de copies épinglées |
| **Sorties** | **Dénominateurs de couverture** : populations cibles pour chaque option de dénominateur, couverture avec chaque option, et dénominateur que la chaîne retenue attribue à chaque indicateur<br>**Estimations de couverture** : couverture finale par indicateur et par année, avec côte à côte les valeurs basées sur le SNIS, les valeurs d'enquête et les valeurs d'enquête projetées |
| **Objectif** | Estimer la couverture des services de santé en rapportant les volumes de services aux populations cibles, ancrée sur les valeurs d'enquête et vérifiée par rapport aux projections démographiques des Nations unies |

> **Rappel : les données d'entrée du SNIS doivent être des effectifs, pas des pourcentages de couverture**
>
> L'estimation de la couverture consiste à diviser le nombre de services fournis (l'**effectif** qui passe par les modules de qualité des données) par un dénominateur de population cible que la plateforme construit elle-même. Si votre extraction initiale du SNIS contenait des taux de couverture précalculés au lieu d'effectifs de services, ce module n'a rien à calculer : l'effectif est le numérateur, et la plateforme fournit le dénominateur. Voir [Extraction des données](../02_data_extraction/) pour savoir quoi extraire de votre SNIS.

---

## Démarche analytique

### Vue d'ensemble des étapes d'analyse

#### Partie 1 : Dénominateurs de couverture

**Étape 1 : Charger et préparer les sources de données**
Le module charge les volumes ajustés du SNIS, les données d'enquête et les données UN WPP du pays. Les volumes du SNIS sont additionnés des mois aux années, et le nombre de mois rapportés est conservé. Pour chaque année, la valeur d'enquête utilisée pour construire les dénominateurs provient des enquêtes réalisées cette année-là (EDS d'abord, puis les autres enquêtes, puis MICS) et est reportée jusqu'à l'enquête suivante.

**Étape 2 : Calculer plusieurs options de dénominateur**
Chaque service du SNIS servant de point d'entrée donne sa propre estimation de la population cible. Le volume de services est divisé par la couverture d'enquête de ce service. Par exemple, si 10 000 femmes ont reçu la CPN1 et que l'enquête indique une couverture CPN1 de 80%, le nombre estimé de grossesses est 10 000 ÷ 0,80 = 12 500. À partir de ce point de départ, les taux démographiques (pertes de grossesse, jumeaux, mortinaissances, mortalité néonatale et post-néonatale) donnent les autres populations cibles : accouchements, naissances, naissances vivantes, nourrissons éligibles au DTC et enfants éligibles aux vaccins contre la rougeole. Au niveau national, un autre ensemble de dénominateurs est construit à partir des projections démographiques UN WPP.

**Étape 3 : Calculer la couverture pour chaque dénominateur**
La couverture est le volume de services divisé par chaque option de dénominateur, de sorte que chaque indicateur reçoit plusieurs estimations de couverture, une par dénominateur.

**Étape 4 : Retenir une chaîne de dénominateurs**
Au niveau national, le module compare chaque chaîne basée sur le SNIS (CPN1, accouchement, Penta1) avec UN WPP pour les mêmes populations cibles (grossesses, naissances vivantes, nourrissons éligibles au DTC). Pour chaque chaîne, il calcule la médiane des rapports entre les valeurs de la chaîne et les valeurs UN WPP, et retient la chaîne dont le rapport médian est le plus proche de 1.0. La comparaison utilise toutes les années où existent à la fois la valeur de la chaîne et la valeur UN WPP, pour les trois populations cibles ; elle ne se limite donc pas aux années d'enquête. La chaîne BCG n'existe qu'au niveau national et est exclue de ce choix automatique ; elle ne peut être retenue que manuellement. UN WPP sert d'étalon pour la comparaison et n'est jamais lui-même retenu comme dénominateur. Les enquêtes ne servent pas à choisir la chaîne.

**Étape 5 : Appliquer la chaîne à chaque indicateur et à chaque zone géographique**
La chaîne retenue est utilisée pour tous les indicateurs et pour la zone administrative 2 et la zone administrative 3 ainsi que pour le niveau national, de sorte qu'une même source cohérente alimente toutes les zones géographiques. Si aucune valeur UN WPP ne recoupe une chaîne, le module utilise la chaîne accouchement et écrit un avertissement dans le journal d'exécution.

**Étape 6 : Enregistrer les sorties**
Le module enregistre les populations cibles pour chaque option de dénominateur, la couverture pour chaque option ainsi que la couverture de la chaîne retenue (marquée `best`) et les valeurs d'enquête, et un tableau du dénominateur que la chaîne attribue à chaque indicateur à chaque niveau.

#### Partie 2 : Estimations de couverture

**Étape 1 : Choisir le dénominateur**
Le module a un seul paramètre, **Dénominateur à utiliser pour tous les calculs de couverture**. La valeur par défaut, `auto`, conserve la chaîne retenue par le module Dénominateurs de couverture. Les autres options (`anc1`, `delivery`, `bcg`, `penta1`) imposent cette chaîne pour chaque indicateur et chaque niveau géographique.

**Étape 2 : Conserver la chaîne retenue**
Le module conserve les lignes de couverture de la chaîne retenue et met de côté les valeurs d'enquête. On obtient ainsi une valeur de couverture basée sur le SNIS par indicateur, par année et par zone.

**Étape 3 : Trouver l'ancrage d'enquête**
Pour chaque zone et chaque indicateur, la valeur d'enquête la plus récente sert d'ancrage à la projection.

**Étape 4 : Projeter la couverture d'enquête vers l'avant**
Pour chaque année postérieure à la dernière enquête, la projection est la dernière valeur d'enquête plus la variation de la couverture basée sur le SNIS depuis l'année de l'enquête : dernière valeur d'enquête + (couverture SNIS cette année − couverture SNIS l'année de l'enquête). On conserve ainsi le niveau fixé par l'enquête tout en suivant la tendance observée dans les données du SNIS.

**Étape 5 : Combiner et enregistrer**
Chaque ligne de sortie contient trois valeurs côte à côte : la couverture basée sur le SNIS, la valeur d'enquête lorsqu'une enquête a eu lieu cette année-là, et la valeur d'enquête projetée. Un fichier est enregistré par niveau géographique.

### Points de décision clés

**1. Choix de la chaîne de dénominateurs**

Le module Dénominateurs de couverture retient une chaîne en comparant les chaînes basées sur le SNIS avec UN WPP au niveau national, et cette chaîne est utilisée pour chaque indicateur et chaque niveau géographique. Dans le module Estimations de couverture, le paramètre **Dénominateur à utiliser pour tous les calculs de couverture** conserve ce choix (`auto`) ou impose une autre chaîne (`anc1`, `delivery`, `bcg` ou `penta1`). Ce choix détermine si tous les chiffres de couverture reposent, par exemple, sur les visites CPN1 ou sur les doses de Penta1. Lorsque le paramètre est `auto`, la colonne `denominator` de la sortie indique `best` et ne nomme pas la chaîne ; la chaîne utilisée figure dans la sortie du module Dénominateurs de couverture qui donne le dénominateur par indicateur, ainsi que dans son journal d'exécution.

**2. Écarts entre les enquêtes**

Les enquêtes auprès des ménages sont réalisées à intervalles irréguliers, généralement tous les trois à cinq ans. Pour construire les dénominateurs, le module Dénominateurs de couverture reporte chaque valeur d'enquête jusqu'à l'enquête suivante, ce qui suppose une couverture constante entre les deux. Le module Estimations de couverture projette ensuite la couverture vers l'avant à l'aide des tendances du SNIS, de sorte que les changements dans la prestation de services apparaissent pendant les années sans enquête.

**3. Données nationales et infranationales**

La couverture infranationale nécessite à la fois des volumes du SNIS infranationaux et des valeurs d'enquête infranationales :

- Si les données d'enquête ne contiennent aucune valeur infranationale pour le pays, l'analyse se limite au niveau national. Les fichiers de sortie infranationaux sont tout de même écrits, mais vides.

- Si un indicateur n'a pas de valeur d'enquête infranationale dans une zone, la valeur nationale n'est **pas** utilisée à sa place. Aucun dénominateur basé sur le SNIS ne peut être construit pour cet indicateur dans cette zone, et il n'apparaît pas dans les sorties infranationales.

- Si la chaîne BCG est imposée, il n'y a pas de résultats infranationaux, car la chaîne BCG n'est calculée qu'au niveau national.

Deux substitutions d'enquête s'appliquent à tous les niveaux. Lorsque l'accouchement assisté par du personnel qualifié (SBA) n'a pas de valeur d'enquête, la valeur de l'accouchement est utilisée. Pour les soins postnatals, `pnc1` et `pnc1_mother` partagent la valeur d'enquête des mères : lorsque l'un des deux n'a pas de valeur d'enquête, celle de l'autre est utilisée. `pnc1_newborn` n'a pas de substitution.

**4. Ajustements démographiques**

Chaque indicateur a sa propre population cible, par exemple les femmes enceintes pour les soins prénatals ou les nourrissons survivants pour la vaccination. Les modules passent d'une population cible à l'autre à l'aide de taux démographiques pour les pertes de grossesse, les jumeaux, les mortinaissances et la mortalité. Ces taux sont des paramètres du module Dénominateurs de couverture, avec des valeurs par défaut que les pays peuvent remplacer par les leurs.

### Traitement des données et sorties

**Intégration des données d'entrée**

Les modules combinent les volumes annuels de services du SNIS par zone, les valeurs de couverture des enquêtes reportées entre les années d'enquête et les projections démographiques UN WPP du pays.

**Construction des dénominateurs**

À partir de la relation entre les volumes de services du SNIS et la couverture des enquêtes, le module déduit des dénominateurs implicites du SNIS : la taille de population cohérente avec les services fournis et la couverture constatée par l'enquête. Les taux démographiques transforment ensuite chacun d'eux en population cible de chacun des autres indicateurs.

**Calcul de la couverture**

La couverture est calculée avec chaque option de dénominateur. La chaîne utilisée dans les estimations finales est retenue selon sa proximité avec UN WPP au niveau national. L'écart entre chaque valeur de couverture et la valeur d'enquête est aussi calculé, uniquement pour examen ; il ne joue aucun rôle dans le choix.

**Projection dans le temps**

Pour les années postérieures à l'enquête la plus récente, la couverture est projetée en ajoutant à la dernière valeur d'enquête la variation basée sur le SNIS depuis l'année de l'enquête.

---

### Sorties de l'analyse et visualisation

Les estimations de couverture sont présentées à trois niveaux géographiques :

**1. Couverture calculée à partir des données HMIS (national)**

Tendances de la couverture nationale, comparant les estimations basées sur le SNIS avec les valeurs d'enquête.

![Couverture calculée à partir des données HMIS au niveau national.](/methodology/resources/default_outputs/Module4_1_Coverage_HMIS_National.png)

**2. Couverture calculée à partir des données HMIS (zone administrative 2)**

Couverture au premier niveau infranational (**admin_area_2**), montrant les différences entre régions.

![Couverture calculée à partir des données HMIS au niveau de la zone administrative 2.](/methodology/resources/default_outputs/Module4_2_Coverage_HMIS_Admin2.png)

**3. Couverture calculée à partir des données HMIS (zone administrative 3)**

Couverture à un niveau infranational plus fin (**admin_area_3**), pour un suivi plus local.

![Couverture calculée à partir des données HMIS au niveau de la zone administrative 3.](/methodology/resources/default_outputs/Module4_3_Coverage_HMIS_Admin3.png)

**Guide d'interprétation**

Les graphiques de couverture présentent jusqu'à trois séries :

- **Estimation basée sur des enquêtes (si disponible)** : la valeur de l'EDS, de la MICS ou d'une autre enquête, affichée les années d'enquête
- **Estimation d'enquête projetée (en l'absence de données d'enquête)** : la dernière valeur d'enquête reportée selon les tendances du SNIS
- **Couverture calculée à partir des données HMIS** : volume de services divisé par le dénominateur retenu

La couverture est exprimée en pourcentage. Des valeurs supérieures à 100% signalent un dénominateur trop petit ou une surdéclaration.

---

## Référence détaillée

Cette section décrit comment les deux modules calculent leurs résultats, à l'intention des analystes qui souhaitent vérifier la méthode ou lire les fichiers de sortie. Les paramètres sont définis par un administrateur dans **Paramètres par défaut des modules** sur la plateforme. Dans le code, Dénominateurs de couverture est le module `m005` (il a besoin des données ajustées de `m002`, Ajustements de la qualité des données) et Estimations de couverture est le module `m006` (il a besoin de `m005`). Les fichiers de sortie de `m005` commencent par `M5_` et ceux de `m006` par `M6_`.

### Paramètres

<details>
<summary>Paramètres de Dénominateurs de couverture (<code>m005</code>)</summary>


| Paramètre dans la plateforme | Nom dans le code | Valeur par défaut |
|---|---|---|
| Valeur de comptage à utiliser | `SELECTED_COUNT_VARIABLE` | Count (adjusted for outliers), `count_final_outliers` |
| Niveau pour calculer la couverture | `ANALYSIS_LEVEL` | National and admin area 2, `NATIONAL_PLUS_AA2` |
| Taux de perte de grossesse | `PREGNANCY_LOSS_RATE` | 0.03 |
| Taux de jumeaux | `TWIN_RATE` | 0.015 |
| Taux de mortinatalité | `STILLBIRTH_RATE` | 0.02 |
| Taux de mortalité néonatale | `P1_NMR` | 0.03 |
| Taux de mortalité postnéonatale | `P2_PNMR` | 0.02 |
| Taux de mortalité infantile | `INFANT_MORTALITY_RATE` | 0.05 |
| Taux de mortalité des moins de 5 ans | `UNDER5_MORTALITY_RATE` | 0.07 |

Les options d'effectif sont Count (unadjusted), Count (adjusted for outliers), Count (adjusted for completeness) et Count (adjusted for outliers and completeness). Les options de niveau sont National only, National and admin area 2, et National, admin area 2, and admin area 3. Les taux sont des proportions (0.03 = 3%, soit 30 pour 1 000). Des taux propres au pays peuvent être tirés des rapports EDS, du Groupe inter-agences des Nations unies pour l'estimation de la mortalité infantile (UN IGME) ou des statistiques nationales de l'état civil.

</details>

<details>
<summary>Paramètre d'Estimations de couverture (<code>m006</code>)</summary>


| Paramètre dans la plateforme | Nom dans le code | Valeur par défaut | Options |
|---|---|---|---|
| Dénominateur à utiliser pour tous les calculs de couverture | `DENOMINATOR_CHAIN` | `auto` | `auto`, `anc1`, `delivery`, `bcg`, `penta1` |

`auto` utilise la chaîne retenue par Dénominateurs de couverture. Toute autre valeur impose cette chaîne pour chaque indicateur et chaque niveau ; `bcg` ne donne que des résultats nationaux. Les niveaux géographiques proviennent de l'exécution de Dénominateurs de couverture : Estimations de couverture traite chaque niveau pour lequel cette exécution a produit des résultats.

</details>

### Données d'entrée

<details>
<summary>Fichiers d'entrée et règles sur les sources d'enquête</summary>


**Les volumes du SNIS** proviennent d'Ajustements de la qualité des données : `M2_adjusted_data_national.csv` et `M2_adjusted_data_admin_area.csv`. Les effectifs mensuels sont additionnés par année, et le nombre de mois rapportés par année (`nummonth`) est conservé.

**Les données d'enquête** (`survey_data_unified.csv`) et **les données UN WPP** (`population_estimates_only.csv`) sont des fichiers épinglés avec le module. La plateforme les récupère et les vérifie lorsque le module est installé ou mis à jour, puis les copie dans l'exécution ; rien n'est téléchargé pendant l'exécution du module. Les deux sont filtrés sur le code ISO3 du pays. Les valeurs d'enquête sont des proportions comprises entre 0 et 1. Les années d'enquête de 2000 à l'année en cours sont utilisées.

**Quelle valeur d'enquête est utilisée.** Deux règles s'appliquent :

- Pour les dénominateurs, seules comptent les enquêtes effectivement réalisées une année donnée, dans l'ordre EDS, puis autres enquêtes, puis MICS. Les estimations modélisées (WUENIC, UN IGME, UN WPP ou lignes marquées comme modélisées) sont exclues. La valeur retenue est reportée jusqu'à l'année d'enquête suivante.
- Pour les points d'enquête affichés à côté des estimations de couverture, l'ordre est EDS, puis MICS, puis autres enquêtes, et les estimations modélisées ne sont utilisées qu'une année sans enquête réelle.

Les taux de mortalité issus des données d'enquête (néonatale et infantile) suivent une seule source pour toute la série : l'EDS si le pays en a, sinon la source disponible suivante, généralement UN IGME. Ils ne servent qu'aux dénominateurs rougeole UN WPP (voir ci-dessous). La mortalité post-néonatale est la mortalité infantile moins la mortalité néonatale.

**Variables UN WPP** utilisées : taux brut de natalité (`crudebr_unwpp`), population totale (`poptot_unwpp`) et population de moins d'un an (`totu1pop_unwpp`).

</details>

### Calcul des dénominateurs

#### La cascade démographique

Les dénominateurs suivent la séquence biologique qui va de la grossesse à la population cible de chaque service. Avec les taux par défaut, 10 000 grossesses donnent :

```
Grossesses :                                          10,000
→ Accouchements (pertes de grossesse 3%) :            10,000 × (1 − 0.03)        =  9,700
→ Naissances (jumeaux en plus, taux 1.5%) :            9,700 ÷ (1 − 0.5 × 0.015)  =  9,773
→ Naissances vivantes (mortinaissances 2%) :           9,773 × (1 − 0.02)         =  9,578
→ Éligibles au DTC (mortalité néonatale 3%) :          9,578 × (1 − 0.03)         =  9,290
→ Éligibles à la rougeole 1 (post-néonatale 2%) :      9,290 × (1 − 0.02)         =  9,105
```

L'étape des jumeaux augmente le nombre : un accouchement de jumeaux donne deux naissances. Les chaînes qui commencent plus bas dans la cascade (accouchement, BCG, Penta1) parcourent les mêmes étapes en sens inverse pour remonter aux populations antérieures.

#### Chaînes construites à partir des services du SNIS

Chaque chaîne part d'un effectif du SNIS divisé par la couverture d'enquête du même service, la couverture étant une proportion comprise entre 0 et 1 :

$$
d_{\text{entry}} = \frac{\text{effectif}_{\text{service}}}{\text{couverture d'enquête}_{\text{service}}}
$$

Le tableau indique le point d'entrée de chaque chaîne et les populations cibles qu'elle produit. Toutes les chaînes sont calculées à chaque niveau géographique sauf BCG, qui n'existe qu'au niveau national.

| Chaîne | Point d'entrée | Populations cibles produites |
|---|---|---|
| CPN1 (`danc1_`) | Grossesses | pregnancy, delivery, birth, livebirth, dpt, measles1, measles2 |
| Accouchement (`ddelivery_`) | Naissances vivantes | livebirth, birth, pregnancy, dpt, measles1, measles2 |
| SBA (`dsba_`) | Naissances vivantes | comme pour l'accouchement |
| Naissances vivantes (`dlivebirths_`) | Naissances vivantes | livebirth, pregnancy, delivery, birth, dpt, measles1, measles2 |
| Penta1 (`dpenta1_`) | Nourrissons éligibles au DTC | dpt, livebirth, birth, pregnancy, measles1, measles2 |
| BCG (`dbcg_`, national uniquement) | Naissances vivantes | livebirth, birth, pregnancy, dpt, measles1, measles2 |

Chaque chaîne qui a une valeur de naissances vivantes reçoit aussi des dénominateurs pour la vitamine A et la vaccination complète (voir ci-dessous). Seules les chaînes CPN1, accouchement, Penta1 et BCG peuvent être retenues pour les estimations finales.

<details>
<summary>Formules des chaînes basées sur le SNIS</summary>


Avec PL = taux de perte de grossesse, TW = taux de jumeaux, SB = taux de mortinatalité, NMR = taux de mortalité néonatale et PNMR = taux de mortalité post-néonatale (les paramètres du module) :

**En descendant la cascade** (utilisé par la chaîne CPN1) :

$$
\text{delivery} = \text{pregnancy} \times (1 - PL)
$$

$$
\text{birth} = \frac{\text{delivery}}{1 - 0.5 \times TW}
$$

$$
\text{livebirth} = \text{birth} \times (1 - SB)
$$

**En remontant la cascade** (utilisé par les chaînes accouchement, SBA, BCG et Penta1) :

$$
\text{birth} = \frac{\text{livebirth}}{1 - SB}
$$

$$
\text{pregnancy} = \frac{\text{birth} \times (1 - 0.5 \times TW)}{1 - PL}
$$

Pour la chaîne Penta1, les naissances vivantes sont d'abord obtenues à partir de la population éligible au DTC :

$$
\text{livebirth} = \frac{\text{dpt}}{1 - NMR}
$$

La chaîne naissances vivantes calcule directement les grossesses comme livebirth × (1 − 0.5 × TW) ÷ ((1 − SB) × (1 − PL)), ce qui donne le même résultat, puis les accouchements comme pregnancy × (1 − PL).

**Populations cibles de la vaccination** (toutes les chaînes du SNIS) :

$$
\text{dpt} = \text{livebirth} \times (1 - NMR)
$$

$$
\text{measles1} = \text{dpt} \times (1 - PNMR)
$$

$$
\text{measles2} = \text{dpt} \times (1 - 2 \times PNMR)
$$

</details>

<details>
<summary>Formules des dénominateurs UN WPP (national uniquement)</summary>


Les dénominateurs UN WPP (`dwpp_`) sont construits à partir des projections démographiques au lieu des volumes de services :

$$
d_{\text{wpp-livebirth}} = \frac{\text{taux brut de natalité}}{1000} \times \text{population totale}
$$

$$
d_{\text{wpp-pregnancy}} = \frac{d_{\text{wpp-livebirth}}}{1 - SB} \times \frac{1 - 0.5 \times TW}{1 - PL}
$$

$$
d_{\text{wpp-dpt}} = \text{population de moins d'un an}
$$

$$
d_{\text{wpp-measles1}} = \text{population de moins d'un an} \times \left(1 - \frac{\text{NMR}_{\text{survey}}}{1000}\right)
$$

$$
d_{\text{wpp-measles2}} = \text{population de moins d'un an} \times \left(1 - \frac{\text{NMR}_{\text{survey}}}{1000}\right) \times \left(1 - \frac{2 \times \text{PNMR}_{\text{survey}}}{1000}\right)
$$

Les formules de la rougeole utilisent les taux de mortalité néonatale et post-néonatale pour 1 000 issus des données d'enquête, et non les paramètres du module. Lorsqu'une année compte moins de 12 mois de données du SNIS, les dénominateurs UN WPP sont multipliés par mois rapportés ÷ 12 afin de correspondre à la période couverte par les volumes.

</details>

<details>
<summary>Dénominateurs de la vitamine A et de la vaccination complète</summary>


Pour chaque dénominateur de naissances vivantes (de n'importe quelle chaîne, y compris UN WPP) :

$$
d_{\text{vitaminA}} = d_{\text{livebirth}} \times (1 - \text{taux de mortalité des moins de 5 ans}) \times 4.5
$$

$$
d_{\text{fully immunized}} = d_{\text{livebirth}} \times (1 - \text{taux de mortalité infantile})
$$

Le facteur 4.5 est la durée en années de la tranche d'âge de la vitamine A (6 à 59 mois).

</details>

#### Dénominateur utilisé par chaque indicateur

| Population cible | Indicateurs |
|---|---|
| pregnancy | anc1, anc4 |
| livebirth | delivery, sba, bcg, pnc1, pnc1_mother, pnc1_newborn |
| dpt | penta1, penta2, penta3, opv1, opv2, opv3, pcv1, pcv2, pcv3, rota1, rota2, ipv1, ipv2 |
| measles1 | measles1 |
| measles2 | measles2 |
| vitaminA | vitaminA |
| fully_immunized | fully_immunized |

La couverture est l'effectif du SNIS divisé par le dénominateur, exprimée en proportion. Les années où l'effectif est nul ne donnent pas de valeur de couverture.

L'indicateur d'entrée d'une chaîne est circulaire : la couverture CPN1 mesurée avec la chaîne CPN1 est simplement la valeur d'enquête CPN1. Ces lignes (par exemple `danc1_pregnancy` pour `anc1`) sont exclues de la liste des couvertures par dénominateur. Elles restent dans les lignes `best` lorsque la chaîne CPN1 est retenue automatiquement, et elles sont absentes lorsque la chaîne est imposée manuellement.

### Choix de la chaîne

<details>
<summary>Fonctionnement du choix automatique</summary>


$$
\text{chaîne retenue} = \arg \min_{c} \left| \operatorname{median}_{t,p} \left( \frac{D_{c,p,t}}{D_{\text{wpp},p,t}} \right) - 1 \right|
$$

où $D_{c,p,t}$ est le dénominateur national de la chaîne $c$ pour la population cible $p$ l'année $t$, $D_{\text{wpp},p,t}$ la valeur UN WPP correspondante, $c$ l'une des chaînes CPN1, accouchement ou Penta1, et $p$ l'une des populations grossesses, naissances vivantes et éligibles au DTC. Seules comptent les paires où les deux valeurs sont positives, et toutes les années où les deux existent sont regroupées.

- BCG est exclu parce qu'il n'existe qu'au niveau national ; il peut tout de même être imposé.
- UN WPP sert d'étalon et ne peut pas être retenu.
- S'il n'y a pas de dénominateur UN WPP, ou si aucune chaîne ne recoupe UN WPP, la chaîne accouchement est utilisée et un avertissement est écrit dans le journal d'exécution.
- L'écart entre chaque valeur de couverture et la valeur d'enquête est calculé uniquement pour examen.
- Le journal d'exécution affiche le rapport médian de chaque chaîne et la chaîne retenue.

Dans les résultats combinés, la couverture de la chaîne retenue est répétée sous l'étiquette `best`, afin qu'Estimations de couverture puisse la sélectionner sans savoir de quelle chaîne il s'agit. Les lignes `best` n'existent que pour les couples indicateur-année qui ont une valeur d'enquête (observée ou reportée) pour cet indicateur.

</details>

### Projection des enquêtes

<details>
<summary>Formule de projection</summary>


Pour chaque zone, indicateur et dénominateur, soit $t_s$ l'année de la dernière enquête et $S_{t_s}$ sa valeur. Pour chaque année $t > t_s$ :

$$
\hat{C}_t = S_{t_s} + \left(C_{\text{HMIS},t} - C_{\text{HMIS},t_s}\right)
$$

L'année de l'enquête, la projection est égale à la valeur d'enquête. Les années antérieures à la dernière enquête n'ont pas de projection. Lorsque la couverture du SNIS manque l'année même de l'enquête, la projection se rabat sur la dernière valeur d'enquête plus la somme des variations annuelles du SNIS depuis cette année. Si les données du SNIS ne commencent que quelques années après la dernière enquête, la valeur d'enquête est reportée sur les années manquantes.

La méthode conserve le niveau de l'enquête et suit la tendance du SNIS. Elle suppose que la tendance du SNIS reflète un changement réel de la couverture ; elle devient donc moins fiable à mesure que l'on s'éloigne de l'année de l'enquête et lorsque la qualité des données du SNIS change.

</details>

### Étapes d'exécution

<details>
<summary>Exécution pas à pas des deux modules</summary>


**Dénominateurs de couverture (`m005`)**, pour le niveau national puis pour chaque niveau infranational qui a des données :

1. Charger les volumes du SNIS, les données d'enquête et les données UN WPP ; filtrer sur le pays
2. Vérifier les données d'enquête infranationales et les noms des zones, et abaisser le niveau d'analyse si nécessaire
3. Additionner les effectifs du SNIS par année ; préparer les valeurs d'enquête (reportées) et les valeurs UN WPP
4. Construire chaque dénominateur, puis les dénominateurs de la vitamine A et de la vaccination complète
5. Calculer la couverture pour chaque indicateur et chaque dénominateur
6. Au niveau national, retenir la chaîne automatiquement et l'appliquer à tous les niveaux
7. Enregistrer les dénominateurs, les résultats combinés et le tableau du dénominateur par indicateur

**Estimations de couverture (`m006`)**, pour chaque niveau qui a des résultats :

1. Lire les résultats combinés de Dénominateurs de couverture ; ignorer les niveaux sans lignes
2. Conserver les lignes `best` (avec `auto`) ou les lignes de la chaîne imposée
3. Calculer les variations annuelles de la couverture du SNIS
4. Projeter vers l'avant la dernière valeur d'enquête
5. Combiner la couverture du SNIS, les valeurs d'enquête et les projections ; combler les années manquantes pour que chaque série soit continue
6. Enregistrer un fichier par niveau, avec un fichier vide pour chaque niveau sans données

</details>

### Fichiers de sortie

<details>
<summary>Sorties de Dénominateurs de couverture (<code>m005</code>)</summary>


**`M5_denominators_national.csv`, `M5_denominators_admin2.csv`, `M5_denominators_admin3.csv`**

Colonnes : `admin_area_1`, `admin_area_2` ou `admin_area_3`, `year`, `denominator` (par exemple `danc1_livebirth`), `source_indicator` (par exemple `source_anc1`, `source_wpp`), `target_population` (par exemple `target_livebirth`), `value` (la population estimée). Les lignes commencent en 2016.

**`M5_combined_results_national.csv`, `M5_combined_results_admin2.csv`, `M5_combined_results_admin3.csv`**

Colonnes : `admin_area_1`, `admin_area_2` ou `admin_area_3`, `year`, `indicator_common_id`, `denominator_best_or_survey`, `value`, `source`, `source_detail`.

- `denominator_best_or_survey` est un nom de dénominateur (par exemple `ddelivery_livebirth` ou `dwpp_dpt`), `best` (la chaîne retenue) ou `survey` (une valeur d'enquête)
- `value` est la couverture exprimée en proportion (1 = 100%), ou la valeur d'enquête sur les lignes `survey`
- `source` et `source_detail` indiquent l'enquête et son nom ou son année sur les lignes `survey` ; ils sont vides sur les autres lignes

Exemple :

```
admin_area_1  year  indicator_common_id  denominator_best_or_survey  value
Country_Name  2020  penta3               best                        0.853
Country_Name  2020  penta3               survey                      0.842
Country_Name  2020  penta3               ddelivery_dpt               0.853
Country_Name  2020  penta3               dwpp_dpt                    0.821
```

**`M5_selected_denominator_per_indicator.csv`**

Colonnes : `indicator_common_id`, `denominator_national`, `denominator_admin2`, `denominator_admin3`. Chaque colonne donne le dénominateur que la chaîne retenue automatiquement attribue à l'indicateur à ce niveau (par exemple `danc1_pregnancy` pour `anc1` lorsque la chaîne CPN1 est retenue), ou `NOT_AVAILABLE`. Ce fichier et le journal d'exécution sont les endroits où la chaîne retenue est enregistrée. Dénominateurs de couverture fait toujours le choix automatique ; une chaîne imposée dans Estimations de couverture ne modifie pas ce fichier.

</details>

<details>
<summary>Sorties d'Estimations de couverture (<code>m006</code>)</summary>


**`M6_coverage_estimation_national.csv`, `M6_coverage_estimation_admin2.csv`, `M6_coverage_estimation_admin3.csv`**

| Colonne | Description |
|--------|-------------|
| `admin_area_1` | Pays |
| `admin_area_2` ou `admin_area_3` | Zone infranationale (fichiers admin2 et admin3 uniquement) |
| `year` | Année civile |
| `indicator_common_id` | Code de l'indicateur |
| `denominator` | `best` lorsque le paramètre est `auto` ; sinon le dénominateur de la chaîne imposée (par exemple `danc1_pregnancy`) |
| `coverage_cov` | Couverture calculée à partir des données du SNIS |
| `coverage_original_estimate` | Valeur d'enquête les années d'enquête |
| `coverage_avgsurveyprojection` | Valeur d'enquête projetée selon les tendances du SNIS |
| `survey_raw_source` | Source d'enquête de la valeur d'enquête (par exemple `dhs`, `mics`) ; vide sur les autres lignes |
| `survey_raw_source_detail` | Nom ou année de l'enquête tels qu'indiqués dans les données d'enquête ; vide sur les autres lignes |

Toutes les valeurs de couverture sont des proportions comprises entre 0 et 1, affichées en pourcentage dans la plateforme.

</details>

### Garde-fous et dépannage

<details>
<summary>Garde-fous intégrés aux modules</summary>


- **Pays** : les données d'enquête et UN WPP sont filtrées sur le code ISO3 du pays. Sans données d'enquête pour le pays, l'exécution se poursuit avec UN WPP seulement, lorsqu'il est disponible.
- **Niveau d'analyse** : sans données d'enquête infranationales, l'exécution se limite au niveau national. Pour la zone administrative 3, les noms des zones administratives 3 du SNIS doivent correspondre aux zones infranationales des enquêtes, sinon l'exécution se rabat sur la zone administrative 2.
- **Noms des zones** : lorsque les noms des zones administratives 2 du SNIS et des enquêtes ne correspondent pas, la zone administrative 2 est ignorée. Si ce sont les noms des zones administratives 3 du SNIS qui correspondent aux zones des enquêtes, l'analyse s'exécute au niveau de la zone administrative 3.
- **Indicateurs manquants** : le journal d'exécution liste les indicateurs attendus qui manquent dans les données du SNIS, et signale les identifiants du SNIS qui ne diffèrent que par la casse ou la ponctuation (par exemple `OPV1`), car les identifiants sont lus par leur nom exact.
- **Niveaux vides** : un niveau sans données reçoit tout de même ses fichiers de sortie, vides mais avec les bonnes colonnes.

</details>

<details>
<summary>Résolution des problèmes courants</summary>


**Pas de résultats infranationaux**
Vérifiez qu'il existe des données d'enquête infranationales pour le pays et que les noms des zones administratives correspondent entre le SNIS et les données d'enquête. Le journal d'exécution indique quels niveaux ont été ignorés et pourquoi.

**Couverture supérieure à 100% pour de nombreux indicateurs**
Le dénominateur est peut-être trop petit ou le SNIS surcompte peut-être. Examinez les résultats d'Ajustements de la qualité des données, comparez les chaînes dans les résultats combinés et essayez d'imposer une autre chaîne.

**Un indicateur manque dans les résultats**
L'indicateur n'a peut-être pas de valeur d'enquête à ce niveau, son identifiant dans le SNIS ne correspond peut-être pas à l'identifiant attendu, ou (en mode `auto`) il n'a peut-être aucune valeur d'enquête, alors que les lignes `best` en exigent une.

**La projection est invraisemblable (inférieure à 0% ou supérieure à 100%)**
Les fortes variations de la couverture du SNIS se répercutent directement sur la projection. Vérifiez la série du SNIS pour les années qui suivent la dernière enquête.

</details>

<details>
<summary>Contrôles de validation</summary>


Après une exécution, vérifiez :

1. Les valeurs de couverture hors de la plage plausible (négatives ou supérieures à 100%)
2. Les trous dans les séries temporelles
3. Si `coverage_cov` et `coverage_avgsurveyprojection` suivent des tendances similaires
4. Quelle chaîne a été retenue, dans le fichier du dénominateur par indicateur ou dans le journal d'exécution, et à quelle distance de 1.0 se trouvait le rapport médian de chaque chaîne
5. Dans quelle mesure les résultats changent lorsqu'une autre chaîne est imposée
6. Si les tendances infranationales sont cohérentes avec les tendances nationales
7. Comment les projections se comparent à une nouvelle enquête lorsqu'elle devient disponible

</details>

---

**Contact** : <fastr@worldbank.org>

---

<!--
////////////////////////////////////////////////////////////////////
//                                                                //
//   _____ _     _____ ____  _____    ____ ___  _   _ _____ _   _ //
//  / ____| |   |_   _|  _ \| ____|  / ___/ _ \| \ | |_   _| \ | |//
//  | (___ | |     | | | | | | |__   | |  | | | |  \| | | | |  \| |//
//   \___ \| |     | | | | | |  __|  | |  | | | | . ` | | | | . ` |//
//   ____) | |___ _| |_| |_| | |____ | |__| |_| | |\  | | | | |\  |//
//  |_____/|_____|_____|____/|______| \____\___/|_| \_| |_| |_| \_|//
//                                                                //
//            Modifiez les diapositives de l'atelier              //
//                  en dessous de cette ligne                     //
//                                                                //
////////////////////////////////////////////////////////////////////
-->




























