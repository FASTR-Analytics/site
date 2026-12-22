---
title: "Extraction des données"
lastUpdated: 2026-12-22
---

<!-- AUTO-TRANSLATED from 02_data_extraction.md -->
<!-- Add REVIEWED marker after human review to protect from overwrite -->



**Note :** Ce chapitre s'appuie sur les supports de présentation existants du FASTR et peut être révisé.

## Vue d'ensemble

Ce chapitre explique pourquoi FASTR extrait de DHIS2 les données de routine sur la prestation des services, quelle forme les données extraites doivent avoir, et comment les extraire pour l'analyse FASTR.

### Pourquoi extraire les données de DHIS2 ?

**Ajustement de la qualité des données**

L'approche FASTR ajuste de façon systématique les données de routine de DHIS2 pour les problèmes de qualité. Les pays peuvent ainsi utiliser ces données avec plus de confiance et produire des estimations fiables et utiles pour les politiques. La méthode comprend des étapes standard pour :

- Repérer les valeurs aberrantes et les corriger
- Ajuster pour les rapports incomplets
- Appliquer les mêmes mesures de qualité des données à tous les indicateurs et à toutes les formations sanitaires

Ces étapes demandent des traitements de données et des opérations statistiques que les outils d'analyse propres à DHIS2 ne permettent pas.

**Une analyse plus poussée**

FASTR utilise des méthodes statistiques qui tiennent compte de la saisonnalité (la hausse et la baisse normales des services à certaines périodes de l'année) et des lacunes de rapportage. Elles vont au-delà de l'analyse descriptive des tendances disponible dans DHIS2. DHIS2 permet de tracer les tendances brutes de la prestation des services. FASTR ajoute :

- La détection des hausses ou des baisses statistiquement significatives des volumes de services
- L'ajustement pour les problèmes de qualité des données
- La prise en compte explicite des variations saisonnières attendues
- La comparaison de la prestation des services entre des périodes clés, par exemple avant et après une réforme politique, un choc ou une perturbation

Le choix entre les seules analyses de DHIS2 et l'approche FASTR dépend du but de l'analyse. FASTR est conçu pour les analyses qui demandent plus de rigueur statistique, des résultats comparables dans le temps et une cohérence entre les niveaux géographiques.

> **Extraire des volumes, pas des pourcentages**
>
> Le pipeline FASTR a besoin de **volumes bruts de services** : le nombre réel d'événements déclarés par chaque formation sanitaire chaque mois (par exemple, *« 152 enfants ont reçu Penta1 dans cette formation sanitaire en mars 2024 »*). Il **n'accepte pas** les pourcentages, les proportions, les taux ni les chiffres de couverture calculés à l'avance.
>
> **Pourquoi c'est important :**
>
> - **La détection des valeurs aberrantes repose sur la taille des nombres.** Une formation sanitaire qui déclare 850 visites CPN1 alors qu'elle en déclare d'habitude 100 à 200 présente clairement une valeur aberrante. Si la même formation sanitaire déclare *« 92 % de couverture »*, on n'apprend rien : un pourcentage ne peut pas dépasser 100, il cache le nombre de visites qui se trouve derrière, et il efface le signal qui sert à repérer les erreurs de déclaration.
> - **On peut additionner des volumes entre formations sanitaires, pas des pourcentages.** Pour obtenir un total régional ou national, la plateforme additionne les volumes des formations sanitaires. Faire la moyenne des pourcentages de formations sanitaires de tailles différentes donne un mauvais résultat, car un hôpital de 100 lits et un poste de santé de 5 lits pèseraient autant l'un que l'autre.
> - **La plateforme construit elle-même le dénominateur.** Le module Dénominateurs de couverture estime la population cible (femmes enceintes, nourrissons, etc.) à partir des données SNIS, des enquêtes et des projections de l'ONU. Le module Estimations de couverture calcule ensuite la couverture comme `volume ÷ dénominateur`. Si l'on saisit directement un pourcentage de couverture, il n'y a plus de volume à diviser ni rien à comparer.
> - **L'ajustement impute des volumes.** Les modules d'évaluation et d'ajustements de la qualité des données détectent les valeurs aberrantes au moyen de seuils statistiques appliqués aux valeurs brutes, et comblent les mois manquants par la moyenne des mois voisins. Aucune de ces deux méthodes n'a de sens statistique sur des pourcentages.
>
> **Ce qu'il faut extraire :** uniquement le numérateur, c'est-à-dire le nombre de services rendus, de doses administrées, de visites enregistrées, de décès déclarés, etc. La plateforme se charge de l'agrégation, de l'ajustement et du calcul de la couverture.
>
> **Erreurs courantes à éviter :**
>
> - Les *« data elements »* DHIS2 qui stockent directement un pourcentage de couverture (par exemple `Taux de couverture CPN1`) : extraire plutôt le volume qui se trouve derrière (par exemple `Visites CPN1 — premier contact`)
> - Les indicateurs déjà totalisés par mois ou par trimestre au niveau du district : extraire plutôt une ligne par formation sanitaire et par mois
> - Les indicateurs calculés comme *« % d'enfants complètement vaccinés »* : saisir plutôt les composants séparément (BCG, Penta1, Rougeole 1, etc.)

### Quel format et quel niveau de détail ?

Extrayez les données pour chaque **indicateur d'intérêt**, au **niveau de la formation sanitaire**, **mois par mois**, sur toute la **période d'analyse**.

- Stockez les données au **format long**, avec une ligne par observation (un indicateur, une formation sanitaire, un mois)
- Enregistrez les données au format **.csv**
- Les données peuvent être dans un seul fichier ou réparties entre plusieurs fichiers ; les fichiers peuvent être combinés lors de leur téléversement sur la plateforme d'analyse

**Pourquoi des données mensuelles par formation sanitaire ?**

Les données les plus détaillées donnent la vue la plus précise des habitudes de déclaration et des problèmes de qualité des données. Les données mensuelles par formation sanitaire permettent d'ajuster de façon fiable pour les rapports incomplets, de repérer les problèmes propres à une formation sanitaire, et d'estimer les tendances dans le temps en tenant compte des variations saisonnières. Ce niveau de détail est nécessaire pour appliquer toute la méthode FASTR.

### Variables clés

Le jeu de données extrait doit comprendre au moins les variables suivantes :

| Élément | Description |
|--------|-------------|
| Unités org. | Identifiant de l'unité organisationnelle |
| Période | Période de l'observation |
| Nom de l'indicateur | Nom de l'indicateur |
| Total / compte | Valeur agrégée de l'indicateur |

**Termes de l'unité organisationnelle**

Une unité organisationnelle (« org unit ») est tout lieu de la hiérarchie DHIS2, du pays jusqu'à la formation sanitaire.

| Terme | Description |
|------|-------------|
| `orgunitlevel1` | Niveau administratif le plus élevé (par exemple, pays) |
| `orgunitlevel2` | Niveau administratif intermédiaire (par exemple, état ou province) |
| `orgunitlevel3` | District ou équivalent |
| `orgunitlevel4` | Sous-district ou formation sanitaire |
| `orgunitlevel5` | Unité ou service au sein d'une formation sanitaire |
| `organisationunitid` | Identifiant DHIS2 unique de l'unité organisationnelle |
| `organisationunitname` | Nom de l'unité organisationnelle |
| `organisationunitcode` | Code normalisé de l'unité organisationnelle |
| `organisationunitdescription` | Description de l'unité organisationnelle |

**Termes de la période**

| Terme | Description |
|------|-------------|
| `periodid` | Identifiant unique de la période de déclaration |
| `periodname` | Libellé lisible de la période (par exemple, janvier 2024, T1 2024) |
| `periodcode` | Code normalisé de la période (par exemple, 202401) |
| `perioddescription` | Description avec les dates de début et de fin de la période |

**Termes de l'élément de données**

| Terme | Description |
|------|-------------|
| `dataid` | Identifiant unique de l'élément de données |
| `dataname` | Nom de l'élément de données |
| `datacode` | Code normalisé de l'élément de données |
| `datadescription` | Description de l'élément de données |

**Autres termes**

| Terme | Description |
|------|-------------|
| `total` | Valeur agrégée de l'élément de données par unité organisationnelle et période |
| `date_downloaded` | Date d'extraction des données, pour l'audit et le suivi des versions |

### Combien de données ?

**Première analyse FASTR**

Pour une première analyse, extrayez environ **cinq ans de données passées**. Fixez la période exacte en fonction :

- De la disponibilité et de la complétude des données
- De la stabilité des définitions des indicateurs dans le temps
- Du fonctionnement du système national de données de routine

Une série chronologique de plusieurs années donne des estimations plus fiables des tendances et des variations saisonnières.

**Mises à jour régulières de l'analyse FASTR**

Pour les mises à jour régulières (par exemple, chaque trimestre) :

- Partez de la base de données FASTR existante et extrayez les mois les plus récents qui n'y sont pas encore (en général une **période de trois mois**)
- Extrayez à nouveau les **trois mois qui précèdent**, pour prendre en compte les rapports tardifs et les corrections des données récentes
- Si vous soupçonnez des corrections importantes des données plus anciennes, extrayez à nouveau une période passée plus longue

### Outils d'extraction des données

*La documentation complète reste à rédiger.*

Cette section couvrira :
- Les options d'exportation des données DHIS2
- L'extraction par l'API de DHIS2 (interface de programmation)
- Les transformations à apporter aux données
- Les contrôles de qualité des données extraites

## Importer les données dans la plateforme FASTR

L'extraction avec le Data Downloader produit des fichiers. Sur une instance pays de la plateforme FASTR, la plateforme tire elle-même les mêmes données directement de DHIS2, sans fichier intermédiaire. Trois éléments doivent être en place, dans cet ordre : une connexion DHIS2 enregistrée, une liste d'indicateurs, et une importation.

### La connexion DHIS2

Un administrateur enregistre une connexion DHIS2 par instance, sur la page **Données**, dans la carte **Connexion DHIS2**. La connexion contient l'URL de DHIS2 et les identifiants d'un utilisateur DHIS2 qui peut lire les données et les métadonnées. Elle est enregistrée chiffrée et sert à chaque recherche et à chaque importation ; personne n'a besoin de retaper les identifiants.

### La liste des indicateurs

Tous les indicateurs de l'instance se trouvent dans une seule table (**Données → SNIS → Indicateurs**). Chaque ligne a un **ID de l'indicateur** (lettres minuscules, chiffres et tirets bas, par exemple `anc1`), un **libellé** affiché sur les graphiques, et un **type** :

| Type | Ce que c'est | Comment il reçoit ses données |
|------|--------------|-------------------------------|
| **Élément DHIS2** | Un élément de données ou un indicateur DHIS2, avec au besoin une combinaison d'options de catégorie | Récupéré par une importation DHIS2 |
| **Téléversé** | Des valeurs fournies dans un fichier CSV | Téléversé sur la page Importations |
| **Somme** | La somme d'autres indicateurs | Calculé à partir de ses membres |
| **Calculé** | Une formule sur d'autres indicateurs et des chiffres de population | Calculé par le module Utilisation des services à la génération d'un paquet de résultats |

Les lignes marquées **Spécial** sont les indicateurs que les modules d'analyse lisent par leur ID (`anc1`, `delivery`, `bcg`, `penta1` et les autres). Remplissez ces lignes avec le bon code DHIS2 ; ne les recréez pas.

Pour ajouter des éléments DHIS2, cliquez sur **Ajouter depuis DHIS2** et cherchez dans DHIS2 par nom ou par ID. Cliquez sur **Ajouter** à côté de chaque élément, puis sur **Suivant : nommer les indicateurs**. Donnez à chaque élément un ID et un libellé, puis cliquez sur **Enregistrer**. Pour ajouter un sous-groupe, comme une tranche d'âge, utilisez la ligne de combinaison d'options de catégorie de l'élément, pas sa ligne principale.

### L'importation

La page **Données → SNIS → Données → Importations** a trois onglets, **En cours**, **À venir** et **Historique**, et un bouton **Nouvelle importation DHIS2**. L'assistant d'importation a quatre étapes :

1. **Indicateurs** : cochez les indicateurs à récupérer. Une importation DHIS2 ne peut pas récupérer les indicateurs calculés, sommes ou téléversés ; ils sont donc laissés de côté, et l'assistant le signale.
2. **Heure** : **Maintenant**, **Une fois, à une heure donnée**, ou **Récurrente** (chaque jour, chaque semaine, chaque mois ou tous les trois mois, avec une heure de début et un fuseau horaire). Une importation récurrente garde une instance à jour sans que personne ait à penser à la lancer.
3. **Configuration** : la plage de périodes, donnée par une année et un mois de départ et un nombre de mois.
4. **Vérifier et lancer** : la connexion, les indicateurs, la période et le nombre de paires (élément DHIS2, mois) à récupérer. Avant le lancement, cette étape vérifie aussi la sélection auprès de DHIS2. Elle avertit des ID qui pointent vers une formule DHIS2 plutôt que vers un élément de données, et des ID que DHIS2 ne reconnaît plus. Cliquez sur **Démarrer l'importation**.

L'importation tourne sur le serveur. L'onglet **En cours** montre sa progression, et **Historique** garde le résultat. L'importation conserve toutes les paires réussies, même si certaines ont échoué. L'onglet **Registre** de la page Données SNIS liste, pour chaque indicateur, les mois qui ont des données, la dernière importation et les mois en échec, et permet de relancer seulement ces mois-là.

Une importation change les données de l'instance. Elle ne change pas ce que montrent les visualisations, les présentations et les rapports, car ces produits lisent un paquet de résultats. Après une importation, un administrateur génère donc un nouveau paquet (**Résultats → Générer un nouveau paquet de résultats**), l'ouvre quand il est **Prêt**, l'épingle, puis déplace chaque produit vers ce paquet. Importer, générer, épingler : c'est la routine mensuelle d'une instance.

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
//                   en dessous de cette ligne                    //
//                                                                //
////////////////////////////////////////////////////////////////////
-->















---

**Contact** : <fastr@worldbank.org>
