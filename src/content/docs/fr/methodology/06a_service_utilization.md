---
title: "Analyse de l'utilisation des services"
---

<!-- AUTO-TRANSLATED from 06a_service_utilization.md -->
<!-- Add REVIEWED marker after human review to protect from overwrite -->



## Contexte et objectif

### Objectif du module

L'analyse de l'utilisation des services décrit la quantité de chaque service de santé délivrée au fil du temps : combien de consultations prénatales, d'accouchements, de vaccinations ou de consultations sont enregistrés chaque mois, comment ces volumes évoluent d'une année à l'autre et d'un trimestre à l'autre, et dans quelle mesure les ajustements de qualité des données changent le tableau.

Elle répond à la première question qu'un programme pose à ses données de routine : les gens utilisent-ils le service plus ou moins qu'avant, et où ? Elle ne dit pas si un changement est inhabituel compte tenu de la tendance et de la saisonnalité. À cette question répond le [module de détection des perturbations](06b_disruption_detection), qui modélise le volume attendu de chaque établissement et signale les mois qui en sortent.

### Raison d'être de l'analyse

Les comptages mensuels bruts sont difficiles à lire directement. Les volumes montent et descendent avec la saison, un établissement qui cesse de rapporter tire le total vers le bas, et une valeur aberrante peut doubler le chiffre d'un district pour un mois. L'analyse de l'utilisation des services travaille donc sur les données ajustées produites par le module d'ajustement de la qualité des données et les présente de trois façons faciles à comparer : les totaux annuels avec la variation par rapport à l'année précédente, les totaux trimestriels avec la variation par rapport au trimestre précédent, et les mêmes volumes selon chaque scénario d'ajustement, pour rendre visible l'effet des ajustements.

Comme l'analyse est descriptive, sa lecture dépend du sens de l'indicateur. Plus d'accouchements en établissement, c'est bien ; plus de mort-nés, non. La directionnalité de chaque indicateur est enregistrée pour que les hausses et les baisses soient colorées de façon cohérente.

### Points clés

| Composante | Détails |
|-----------|---------|
| **Entrées** | Volumes de services ajustés du module Ajustements de la qualité des données : sans ajustement, ajustés pour les valeurs aberrantes, ajustés pour la complétude, et les deux<br>Valeurs d'indicateurs du module Valeurs des indicateurs pour les indicateurs calculés |
| **Sorties** | Volumes de services mensuels et annuels par indicateur et par zone<br>Variation d'une année sur l'autre<br>Variation d'un trimestre sur l'autre<br>Volume selon chaque scénario d'ajustement |
| **Objectif** | Décrire et comparer les volumes de services dans le temps et entre zones, comme point de départ de l'interprétation et de la détection des perturbations |

---

## Flux de travail analytique

### Aperçu des étapes analytiques

1. **Partir des données ajustées.** Le module d'ajustement de la qualité des données produit un comptage mensuel par établissement et par indicateur selon quatre scénarios : sans ajustement, valeurs aberrantes ajustées, complétude ajustée, et les deux. Les vues d'utilisation des services agrègent ces comptages au niveau géographique choisi.

2. **Comparer les années.** Les totaux annuels sont calculés par indicateur et par zone, et la variation par rapport à l'année précédente est exprimée en pourcentage.

3. **Comparer les trimestres.** Les totaux trimestriels sont comparés au trimestre précédent de la même manière, ce qui capte des évolutions plus récentes que la vue annuelle.

4. **Signaler les grandes variations.** Les variations au-delà de ±10 % sont mises en évidence pour suivi. Un signalement est une invitation à vérifier, pas une conclusion : la variation peut être un vrai effet du programme, un problème de qualité des données ou un événement attendu comme une campagne.

5. **Montrer l'effet des ajustements.** Les mêmes volumes sont affichés selon chaque scénario d'ajustement, pour voir quelle part d'une variation tient aux corrections des données plutôt qu'à la prestation de services.

### Points de décision clés

**Quel comptage afficher**

Le comptage ajusté pour les valeurs aberrantes est le choix habituel pour les rapports. Les comptages ajustés pour la complétude estiment ce qu'aurait été le volume si tous les établissements avaient rapporté ; c'est utile pour la planification, mais à présenter comme une estimation. Afficher le comptage non ajusté à côté rend la taille de la correction explicite.

**Niveau géographique**

Les totaux nationaux et provinciaux sont assez stables pour être lus mois par mois. Les totaux de district sont plus bruités, surtout pour les indicateurs à faible volume, où un petit changement absolu devient un grand pourcentage. Vérifiez les variations de district contre la tendance provinciale avant d'agir.

**Directionnalité des indicateurs**

Pour la plupart des indicateurs de services SRMNIA-N, une hausse est favorable. Pour quelques-uns, comme les mort-nés ou les décès maternels, une hausse est défavorable et le code couleur est inversé. Le sens est défini par indicateur dans le gestionnaire d'indicateurs.

### Résultats de l'analyse et visualisation

**1. Variation du volume de services**

Diagramme à barres des volumes annuels par zone et par indicateur, annoté avec la variation en pourcentage d'une année sur l'autre.

![Évolution du volume de services dans le temps](/methodology/resources/default_outputs/Module3_1_Change_in_service_volume.png)

**2. Nombre de services rapportés**

Volumes mensuels dans le temps, par indicateur et par zone, à partir des données ajustées.

![Nombre de services rapportés](/methodology/resources/default_outputs/Module3_5_Number_of_services_reported.png)

**3. Variation d'un trimestre sur l'autre**

Carte de chaleur comparant chaque trimestre au précédent, avec signalement des variations au-delà de ±10 %.

![Variation trimestrielle](/methodology/resources/default_outputs/Module3_QoQ_change.png)

**4. Variation de volume due aux ajustements de qualité des données**

Diagramme à barres groupées comparant les volumes de services selon les quatre scénarios d'ajustement.

![Variation de volume due aux ajustements](/methodology/resources/default_outputs/Module3_4_Volume_change_adjustments.png)

**Guide d'interprétation**

- **Barres et annotations** (sortie 1) : volumes annuels, avec la variation en pourcentage entre deux années consécutives.
- **Cellules de la carte de chaleur** (sortie 3) : la variation en pourcentage pour chaque zone et trimestre ; les cellules signalées dépassent le seuil de ±10 % dans un sens ou dans l'autre.
- **Quatre barres par année** (sortie 4) : une par scénario d'ajustement ; comparez les hauteurs pour voir de combien les ajustements modifient le volume rapporté.

---

## Référence détaillée

### Mesures de variation

**La variation d'une année sur l'autre** compare une période à la même période un an plus tôt :

$$
\text{Variation annuelle (\%)} = \frac{\text{cette année} - \text{année précédente}}{\text{année précédente}} \times 100
$$

**La variation d'un trimestre sur l'autre** compare un trimestre au trimestre précédent :

$$
\text{Variation trimestrielle (\%)} = \frac{\text{trimestre courant} - \text{trimestre précédent}}{\text{trimestre précédent}} \times 100
$$

Les deux sont calculées par indicateur et par zone géographique. Les variations au-delà de ±10 % sont signalées. Le seuil est un réglage de présentation du graphique et peut être modifié par visualisation.

### Interprétation

- Une variation signalée pose une question ; la réponse vient du contexte. Cherchez les campagnes, ruptures de stock, grèves, changements de politique et problèmes de rapportage sur les mêmes mois.
- Comparez la variation signalée selon les différents scénarios d'ajustement. Une variation qui disparaît une fois la complétude ajustée était un changement de rapportage, pas de service.
- Pour les indicateurs à faible volume et les petites zones, lisez la variation absolue à côté du pourcentage.
- Les mouvements soutenus sur plusieurs périodes pèsent plus qu'un seul trimestre signalé.
- Les derniers mois d'une série sont provisoires, car des rapports tardifs arrivent après la génération du paquet.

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
//            Edit workshop slides below this line                //
//                                                                //
////////////////////////////////////////////////////////////////////
-->



















