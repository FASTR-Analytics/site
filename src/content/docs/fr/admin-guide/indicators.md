---
title: Indicateurs
description: Définir et gérer les indicateurs de santé.
sidebar:
  order: 3
---

Les indicateurs sont les mesures de santé que votre instance FASTR suit - par exemple les taux de couverture vaccinale, les taux de complétude des rapports des établissements ou le nombre de consultations externes. Avant de pouvoir analyser des données, vous devez définir quels indicateurs sont pertinents et d'où proviennent leurs données. Cette page traite de la configuration des indicateurs pour les données HMIS et HFA.

## Indicateurs HMIS

Les indicateurs HMIS forment un dictionnaire unique. Chaque indicateur possède un type qui indique ce qui l'alimente : un **élément DHIS2** est un dénombrement mensuel que l'importation DHIS2 récupère par son identifiant DHIS2, un indicateur **Téléversé** est un dénombrement mensuel rempli par importation CSV, une **Somme** est le total des indicateurs de type Élément DHIS2 ou Téléversé, additionnés par établissement et par mois, et un indicateur **Calculé** est une formule portant sur d'autres indicateurs et des termes de population. Les trois types de dénombrement sont ajustés par les modules de qualité des données ; un indicateur calculé est calculé à partir de la formule après l'ajustement et l'agrégation des données.

La liste des indicateurs affiche chaque indicateur avec son identifiant, son libellé, son type et ce qui le définit. Un badge **Spécial** marque les indicateurs que les modules d'analyse lisent par leur nom comme des dénombrements - ceux-ci sont toujours analysés et ne peuvent être qu'un Élément DHIS2, Téléversé ou une Somme.

### Gérer les indicateurs
<!-- help#ind-list -->

Pour créer un indicateur, cliquez sur **Créer**. Donnez-lui un identifiant et un libellé, puis choisissez son type. Le type détermine les champs de définition qui s'affichent.

Pour définir l'ordre de la liste utilisé par chaque axe d'indicateurs dans chaque visualisation, cliquez sur **Trier**.

Pour voir ce qu'implique chaque type, cliquez sur **Types d'indicateurs** dans la barre d'en-tête. Pour voir les identifiants d'indicateurs spéciaux, les termes de population et les mots réservés, cliquez sur **Indicateurs spéciaux et mots réservés**.

Les utilisateurs disposant de l'autorisation **Configurer les données** peuvent sélectionner des lignes dans la liste et utiliser l'action groupée **Supprimer** pour retirer les indicateurs sélectionnés, sous réserve des vérifications de dépendances habituelles. Les indicateurs individuels peuvent également être supprimés depuis l'éditeur d'indicateurs à l'aide du bouton **Supprimer** dans le pied de page. Les actions groupées **Inclure dans l'analyse** et **Exclure de l'analyse** basculent l'indicateur sur les lignes sélectionnées. L'action groupée **Importation de données DHIS2** ouvre l'assistant d'importation DHIS2 présélectionné avec les indicateurs choisis.

Le bouton **Télécharger** de la barre d'outils exporte le dictionnaire d'indicateurs au format CSV avec les colonnes suivantes : identifiant commun de l'indicateur, libellé, type, identifiant DHIS2 (y compris le nom DHIS2 lu depuis DHIS2), membres, formule, indicateur inclus dans l'analyse, format, seuils, direction, cible et indicateur de faibles effectifs attendus. La première colonne est `indicator_common_id`, qui correspond à l'identifiant utilisé dans les extraits d'exécution et le téléchargement des données HMIS, ce qui permet à un lecteur de joindre des fichiers sur cette colonne. Depuis le menu de débordement de la barre d'outils, les utilisateurs disposant de l'autorisation **Configurer les données** ont également accès à **Actualiser les noms DHIS2**, qui lit le nom actuel de chaque indicateur élément DHIS2 depuis DHIS2 et le stocke avec l'indicateur. Après l'actualisation, le résultat indique combien de noms ont été actualisés, combien étaient déjà à jour, quels indicateurs pointent vers des formules DHIS2 plutôt que vers des éléments de données, et quels identifiants n'ont pas été trouvés dans DHIS2. Si des indicateurs pointent vers des formules DHIS2 ou des identifiants introuvables, contactez l'équipe FASTR pour exécuter la réparation des identifiants DHIS2, qui corrige les identifiants tout en conservant les données déjà importées. Après la réparation, une importation DHIS2 de suivi récupère à nouveau les données pour les indicateurs concernés.

#### Types d'indicateurs

- **Élément DHIS2** — un dénombrement mensuel récupéré de DHIS2 par un UID d'élément de données ou un opérande UID.COC. Lors de l'enregistrement d'un indicateur élément DHIS2, FASTR interroge DHIS2 pour confirmer que l'identifiant est un élément de données ou un opérande qu'Ajouter depuis DHIS2 accepterait — si DHIS2 ne peut pas confirmer l'identifiant, l'enregistrement est refusé avec une explication du motif. Lors de l'ajout d'un indicateur élément DHIS2, FASTR lit et stocke le nom actuel de l'élément depuis DHIS2 comme **nom DHIS2**. Le nom DHIS2 n'est pas le libellé de l'indicateur et n'est pas utilisé dans l'analyse.
- **Téléversé** — un dénombrement mensuel rempli par importation CSV. FASTR lui attribue un identifiant interne. Les indicateurs de type Téléversé ne sont pas récupérés par les importations DHIS2.
- **Somme** — le total de ses indicateurs membres, additionnés par établissement et par mois. Une somme ne peut pas contenir une autre somme.
- **Calculé** — une formule portant sur d'autres indicateurs et des termes de population, calculée après l'ajustement et l'agrégation des données. Il n'a pas de lignes propres.

Les trois types de dénombrement sont ajustés par les modules de qualité des données. Un indicateur calculé ne l'est pas.

#### Indicateurs calculés
<!-- help#ind-calculated -->

Un indicateur calculé est défini par une formule portant sur d'autres indicateurs, par exemple `anc4 / anc1` pour un taux de couverture. Il est calculé après l'agrégation des données : un chiffre régional ou annuel est donc la formule appliquée aux valeurs additionnées, et non une moyenne de ratios.

Une formule peut utiliser `+`, `-`, `*`, `/`, des parenthèses et des nombres, des opérateurs de comparaison (`==`, `!=`, `<`, `>`, `<=`, `>=`), des opérateurs logiques (`AND`, `OR`, `NOT`, ou de façon équivalente `&`, `|`, `!`), ainsi que les fonctions `abs()` (valeur absolue), `coalesce()` (la première valeur non vide) et `nullif()` (vide lorsque les deux valeurs sont égales). Une formule peut faire référence à un autre indicateur calculé, dont la définition est insérée à la place de son identifiant.

Une formule peut aussi utiliser un terme de population, par exemple `population_pregnancies`. Les populations proviennent de la page Population de l'instance.

Pour un indicateur calculé, vous définissez également le format d'affichage (nombre, pourcentage ou taux pour 10 000), une valeur cible facultative, et si vous le souhaitez une règle de mise en forme conditionnelle. Le champ **direction** indique si une valeur plus élevée est meilleure ou pire. Choisir « Non définie » signifie que personne n'a encore fait ce choix, et l'assistant IA déduira la direction à partir de ce que l'indicateur mesure. Une règle de mise en forme conditionnelle nécessite qu'une direction soit définie : enregistrer une règle sans direction est refusé. La direction s'applique à chaque type d'indicateur et est suivie par la règle de mise en forme conditionnelle.

Lorsque vous ajoutez des indicateurs depuis DHIS2 en décomposant un indicateur DHIS2 en ses opérandes et un indicateur calculé, tous les indicateurs créés de cette façon — aussi bien les indicateurs d'élément pour les opérandes que l'indicateur calculé — ont leur direction laissée non déclarée.

La colonne **Statut** de la liste indique si chaque indicateur calculé peut être évalué.

#### Inclure dans l'analyse
<!-- help#ind-include -->

Chaque indicateur possède une case à cocher **Inclure dans l'analyse**. Lorsqu'elle est cochée, chaque paquet de résultats analyse l'indicateur. Lorsqu'elle est décochée, l'indicateur est uniquement dans le dictionnaire. Les indicateurs spéciaux sont toujours analysés, quelle que soit cette option.

### Ajouter des indicateurs depuis DHIS2
<!-- help#ind-dhis2-import -->

Cliquez sur **Ajouter depuis DHIS2** pour ajouter des éléments de données ou des indicateurs DHIS2 depuis votre serveur. FASTR utilise la connexion DHIS2 enregistrée de l'instance ; si aucune n'est enregistrée, une alerte explique comment en définir une.

Le formulaire comporte deux phases. Dans la phase **Sélectionner**, recherchez par nom, code ou identifiant. Un indicateur DHIS2 est décomposé en ses opérandes et un indicateur calculé dont la formule porte sur les indicateurs que ces opérandes deviennent. Pour les lignes qui ne peuvent pas être importées, aucun bouton d'ajout n'est affiché ; la raison est affichée sous la ligne en texte discret. Sélectionnez les éléments souhaités et cliquez sur **Suivant : nommer les indicateurs**.

Dans la phase **Nommer**, chaque élément de données ou opérande devient un nouvel indicateur élément DHIS2. Le formulaire propose un identifiant d'indicateur généré à partir du nom de l'élément ; modifiez-le en ligne. Chaque indicateur DHIS2 devient un indicateur calculé dont vous définissez également l'identifiant ici. Un élément dont l'identifiant DHIS2 est déjà porté par un indicateur existant est affiché comme déjà ajouté et ne crée rien de nouveau. Cliquez sur **Enregistrer** pour créer les indicateurs en une seule transaction.

Ajouter des indicateurs depuis DHIS2 ne fait que les enregistrer dans le dictionnaire. Pour récupérer leurs données, lancez une importation DHIS2 depuis la vue Importations.

### Pourquoi certaines lignes DHIS2 ne peuvent pas être importées

La plateforme n'importe que des dénombrements mensuels depuis DHIS2. Un élément de données ou un indicateur DHIS2 qui ne satisfait pas cette exigence est affiché avec une raison sous sa ligne à la place d'un bouton d'ajout. Les raisons les plus courantes sont :

- L'élément n'est pas un dénombrement mensuel — son type d'agrégation, son type de valeur ou le type de période de son ensemble de données est incompatible.
- La formule d'un indicateur DHIS2 utilise des fonctions ou des constantes que la plateforme ne lit pas, ou son facteur est différent de 1, 100, 1 000 ou 10 000.
- Un indicateur DHIS2 est annualisé : DHIS2 convertit chaque mois en taux annuel, ce que la plateforme ne fait pas.
- Un opérande référencé par la formule n'existe plus dans DHIS2.

Lorsqu'un indicateur DHIS2 est refusé uniquement parce que son dénominateur n'est pas un dénombrement mensuel, le message propose d'ajouter son numérateur comme élément de données à la place, si le numérateur est un élément unique.

## Indicateurs HFA

Les données issues de l'évaluation des établissements de santé fonctionnent différemment des données HMIS. Les enquêtes HFA ont des structures de questions personnalisées qui varient d'une évaluation à l'autre, c'est pourquoi les indicateurs HFA nécessitent du code pour extraire les valeurs à partir des données d'enquête brutes.

### Définir les indicateurs HFA

Chaque indicateur HFA possède un identifiant d'indicateur attribué par la plateforme, une catégorie, une sous-catégorie, des catégories de service, un libellé court, une définition, un type de données (binaire ou numérique) et une méthode d'agrégation (somme ou moyenne).

Le champ **catégories de service** est facultatif et fournit une classification transversale supplémentaire, indépendante de la hiérarchie catégorie/sous-catégorie. Un indicateur peut appartenir à plusieurs catégories de service simultanément.

![HFA Indicators](/images/hfa-indicators-fr.png)

### Rechercher des indicateurs

Le gestionnaire d'indicateurs HFA comporte une zone de recherche dans la barre d'outils. Saisissez du texte pour filtrer la liste par libellé, définition, catégorie, sous-catégorie ou catégorie de service. Le tableau prend également en charge des filtres de colonnes.

### Code des indicateurs
<!-- help#ind-code -->

Chaque indicateur HFA nécessite un code d'indicateur spécifiant comment extraire sa valeur à partir des données d'enquête brutes. Le code s'exécute pour chaque établissement et doit évaluer à oui/non pour les indicateurs binaires, ou à un nombre pour les indicateurs numériques.

Le langage de code des indicateurs prend en charge les opérateurs de comparaison (`==`, `!=`, `<`, `>`, `<=`, `>=`), les opérateurs logiques (`AND`, `OR`, `NOT`, et leurs équivalents symboliques `&`, `|`, `!`), le test de liste `x IN (1, 2, 3)` (nié sous la forme `x NOT IN (1, 2, 3)`), l'arithmétique (`+`, `-`, `*`, `/`) et les nombres. Il n'y a pas de fonctions. Écrivez un indice ou une moyenne sous forme arithmétique, par exemple `(a + b + c) / 3`.

Les valeurs texte doivent être entre guillemets (p. ex. `sh_03 == "c"`) ; les valeurs numériques s'écrivent sans guillemets (p. ex. `sh_03a == 1`). Comparez toujours une variable codée à son code numérique plutôt qu'à un libellé entre guillemets — `q5 == 1`, et non `q5 == "yes"`. Utilisez uniquement les opérateurs pris en charge indiqués dans l'éditeur de code.

Les noms de variables dans le code des indicateurs sont toujours en minuscules. Lorsque vous enregistrez du code contenant des lettres majuscules dans un nom de variable, FASTR les convertit automatiquement en minuscules avant de les stocker — ainsi `Q1 == 1` est stocké et affiché sous la forme `q1 == 1`. Les valeurs texte entre guillemets ne sont jamais modifiées.

L'éditeur de code indique quelles variables d'enquête sont disponibles dans votre jeu de données à chaque point temporel. FASTR valide la syntaxe et signale les variables inconnues comme des erreurs. Il vérifie également si le type de résultat de votre code correspond au type déclaré de l'indicateur.

Les avertissements de type incohérent (affichés en orange) sont consultatifs et ne bloquent pas l'enregistrement. Les erreurs (affichées en rouge) — erreurs de syntaxe et références à des variables introuvables — bloquent l'indicateur.

Le panneau droit de l'éditeur de code liste les variables d'enquête et les autres indicateurs ; cliquez sur n'importe quelle entrée pour insérer son identifiant dans le code à la position du curseur. Fermez ce panneau avec la flèche sur son bord et rouvrez-le depuis l'onglet **Variables**.

![Code d'un indicateur HFA](/images/hfa-code-fr.png)

### Code filtre

Chaque entrée de code par point temporel prend également en charge un champ de code filtre facultatif. Le code filtre restreint les établissements qui contribuent à la valeur de l'indicateur. Si vous saisissez un code filtre pour un point temporel, vous devez également fournir un code d'indicateur pour ce même point temporel.

La même règle concernant les guillemets s'applique au code filtre : testez toujours positivement pour oui (`x == 1`, `x >= 3`) plutôt qu'avec une négation, car un code « ne sait pas » conservé traité comme une valeur satisferait `x != 2`.

### Groupes de variantes et code par élément

Un indicateur peut être associé à un **groupe de variantes**, qui définit un ensemble d'options de réponse selon lesquelles l'indicateur peut être désagrégé. Les groupes de variantes et leurs éléments sont gérés depuis l'onglet **Groupes de variantes** du gestionnaire d'indicateurs HFA.

### Vérifier le code des indicateurs

Le gestionnaire d'indicateurs HFA propose une colonne **Vérification** qui affiche l'état de vérification de chaque indicateur. Chaque indicateur passe par trois états : **Vérification par l'IA requise** (personne ne l'a vérifié depuis sa dernière modification), **Vérification humaine requise** (l'IA l'a examiné et l'a peut-être modifié) et **Vérifié** (une personne l'a confirmé). La colonne est triable et filtrable pour vous permettre de vous concentrer sur les indicateurs qui nécessitent une attention.

Lorsque des indicateurs nécessitent une vérification par l'IA, le bandeau au-dessus du tableau affiche **Demander à l'IA de vérifier**. Cliquer ouvre l'assistant IA dans une nouvelle conversation. L'IA traite seule l'ensemble des indicateurs — vérifiant chaque indicateur qui nécessite une vérification par l'IA, le corrigeant ou le confirmant tel quel, ajoutant des indicateurs pour les variables d'enquête qu'aucun indicateur n'utilise, et ordonnant les indicateurs. Elle ne vous pose que les questions auxquelles l'enquête ne permet pas de répondre, et vous demande votre accord avant toute suppression.

Lorsque des indicateurs nécessitent une vérification humaine, le bandeau affiche **Vérifier les modifications de l'IA**. Cliquer ouvre le premier indicateur nécessitant une vérification humaine dans l'éditeur de code. L'éditeur affiche la note et le niveau de confiance de l'IA en haut de la colonne gauche. Lorsque l'IA a modifié l'indicateur depuis sa dernière vérification, un bouton **Afficher les modifications** permet de voir une vue côte à côte de ce qui a changé. Vérifiez l'indicateur, corrigez ce qui est incorrect, puis cliquez sur **Marquer comme vérifié** pour l'enregistrer, le marquer comme vérifié et ouvrir l'indicateur suivant.

Le bouton **Marquer comme vérifié** dans l'en-tête de l'éditeur de code enregistre les modifications non sauvegardées et marque l'indicateur comme vérifié en une seule étape. S'il n'y a rien à enregistrer, il vérifie l'indicateur tel que l'éditeur l'a chargé sans enregistrement supplémentaire.

L'en-tête de l'éditeur de code affiche également des boutons **Précédent** et **Suivant** lorsque vous ouvrez un indicateur depuis une séquence (le flux **Vérifier les modifications de l'IA**). Ils permettent de naviguer entre les indicateurs qui nécessitaient une vérification humaine à l'ouverture de la séquence, sans enregistrement.

Le bouton **Fonctionnement de la vérification** dans la barre d'en-tête du gestionnaire d'indicateurs HFA ouvre une fenêtre expliquant le flux de vérification complet, la signification de chaque état, et les situations où un indicateur revient à l'état de vérification par l'IA requise.

### Enregistrement et états de vérification

Chaque point temporel dispose de sa propre zone. Écrivez-y le code qui calcule l'indicateur à partir des réponses d'un établissement et, si besoin, un filtre qui limite les établissements pris en compte. Quand il y a plus d'un point temporel, **Copier vers les autres points temporels** copie le code d'une zone vers tous les autres points temporels.

Dès que vous avez modifié quelque chose dans l'éditeur de code, trois boutons apparaissent dans l'en-tête : **Sauvegarder**, **Sauvegarder et quitter** et **Annuler**. Une sauvegarde simple remet l'indicateur à l'état vérification par l'IA requise, quel que soit son état précédent. **Marquer comme vérifié** sauvegarde toute modification non enregistrée et marque l'indicateur comme vérifié en une seule étape. **Supprimer** retire l'indicateur.

### Cohérence du code

Lorsqu'un indicateur s'applique à plusieurs points temporels, FASTR vérifie si le code d'extraction est cohérent. La cohérence est vérifiée après la mise en minuscules des noms, de sorte que du code identique à la casse des noms de variables près est considéré comme cohérent. Utilisez **Tout revalider** après avoir effectué des modifications.

La liste des indicateurs affiche un résumé de l'état du code : **prêt** (aucune erreur), **type incohérent** et **erreur**. Les boutons **Tout revalider**, **Vérifier les variables inutilisées** et **Importer Excel** sont désactivés lorsqu'aucun point temporel HFA n'est encore défini, car ces actions dépendent du dictionnaire de données de l'enquête. Ajoutez un point temporel depuis **Enquêtes FOSA → Points temporels** pour les activer. Le bouton **Télécharger** de la barre d'outils enregistre les indicateurs dans un fichier Excel et est également désactivé tant qu'aucun point temporel n'existe.

### Importer les indicateurs par défaut

Le gestionnaire d'indicateurs HFA comprend un bouton **Importer les indicateurs par défaut** qui récupère l'ensemble d'indicateurs HFA FASTR standard directement depuis GitHub. Vous choisissez entre **Ajouter aux existants** et **Remplacer tous les existants**.

### Supprimer des indicateurs

Avant de supprimer un indicateur ou un ensemble d'indicateurs, FASTR vérifie si d'autres indicateurs font référence aux identifiants supprimés dans leur code d'indicateur ou leur code de variante. Si des références sont trouvées, la boîte de dialogue de confirmation liste les indicateurs concernés.

### Assistant IA pour les indicateurs

L'assistant IA dans le gestionnaire d'indicateurs HFA peut améliorer les libellés, organiser les indicateurs en catégories, les réordonner et créer de nouveaux indicateurs à partir du jeu de données d'enquête. Il lit et écrit les indicateurs via un ensemble d'outils dédiés, en validant le code des indicateurs par rapport au dictionnaire de données et en enregistrant les modifications immédiatement. Lorsqu'il crée ou met à jour des indicateurs, il enregistre une note de vérification et un niveau de confiance pour chacun ; chaque indicateur qu'il enregistre passe alors à l'état vérification humaine requise jusqu'à ce qu'une personne le vérifie. L'IA peut également gérer la taxonomie — créer, renommer et réordonner les catégories, sous-catégories, catégories de service, groupes de variantes et éléments de variante — et peut supprimer des entrées de taxonomie après avoir affiché une boîte de dialogue de confirmation listant exactement ce qui sera supprimé et les indicateurs concernés.

L'éditeur de code possède également ses propres outils IA. Lorsque vous ouvrez l'éditeur de code d'un indicateur, l'assistant peut lire le brouillon actuel de l'éditeur et y appliquer des modifications.

### Variables inutilisées

Cliquez sur **Vérifier les variables inutilisées** depuis le menu de débordement pour ouvrir une fenêtre listant les variables d'enquête qu'aucun indicateur ne référence actuellement, regroupées par point temporel.

### Gérer les catégories de service

Les catégories de service sont créées et gérées depuis l'onglet **Catégories de service** du gestionnaire d'indicateurs HFA. Les identifiants de catégorie de service ne peuvent pas contenir le caractère pipe (`|`).

### Gérer les groupes de variantes

Les groupes de variantes sont créés et gérés depuis l'onglet **Groupes de variantes** du gestionnaire d'indicateurs HFA. L'onglet affiche une disposition en deux panneaux : les groupes à gauche et les éléments du groupe sélectionné à droite.

### Téléversement de classeur Excel

Les indicateurs HFA prennent en charge la création par lot via un classeur Excel. Téléversez un classeur Excel (.xlsx) avec les feuilles suivantes :

- **Categories** : id, label
- **Sub-categories** : id, categoryId, label
- **Service categories** : id, label (facultatif)
- **Variant groups** : id, label (facultatif)
- **Variant items** : id, groupId, label (facultatif)
- **Indicators** : indicatorId (laisser vide pour un nouvel indicateur ; la plateforme en attribue un), categoryId, subCategoryId, serviceCategoryId (séparés par | pour plusieurs), shortLabel, label, type, aggregation, variantGroupId (facultatif), code__&lt;point temporel&gt; et filter_code__&lt;point temporel&gt; (facultatif) pour chaque point temporel, variant_code__&lt;itemId&gt;__&lt;point temporel&gt; (facultatif) pour chaque élément de variante et chaque point temporel

Les colonnes de texte telles que `label` et `shortLabel` peuvent également être fournies par langue à l'aide de noms de colonnes suffixés : `label_en`, `label_fr` et `label_pt`.

Si les feuilles Service categories, Variant groups ou Variant items sont omises, les indicateurs sont importés sans catégories de service ni assignations de variantes.

Les colonnes de code de variante utilisent le format `variant_code__<itemId>__<point temporel>`. Si la feuille Indicators contient une colonne non décrite ci-dessus, l'importation s'arrête et le message d'erreur indique le nom de cette colonne.

Lors de l'importation, choisissez entre les modes **Ajouter aux existants** et **Remplacer tous les existants**. FASTR détecte les colonnes de points temporels intégrées dans le fichier et présente une étape de correspondance. Si le classeur contient une colonne que l'importation ne reconnaît pas, l'importation est refusée.

## Libellés des variables XLSForm

Lorsque FASTR lit votre questionnaire XLSForm lors d'une importation HFA, il construit les libellés des variables à partir de la structure de l'enquête. Pour les variables contenues dans des groupes de questions matricielles, FASTR qualifie le libellé avec celui du groupe immédiatement englobant, séparé par « — ».

FASTR supprime également les balises HTML et normalise les espaces dans les libellés XLSForm avant de les stocker.

## Bonnes pratiques

Choisissez des identifiants d'indicateurs courts mais descriptifs. Évitez les espaces et les caractères spéciaux - tenez-vous-en aux lettres minuscules, aux chiffres et aux tirets bas.

Vérifiez les identifiants DHIS2 dans la liste lorsque des éléments de données sont modifiés ou remplacés sur le serveur DHIS2. Utilisez **Actualiser les noms DHIS2** régulièrement pour maintenir les noms DHIS2 stockés à jour. Si l'actualisation révèle des indicateurs pointant vers des formules DHIS2 ou des identifiants introuvables, contactez l'équipe FASTR pour exécuter la réparation des identifiants DHIS2. La réparation corrige les identifiants DHIS2 sous-jacents tout en conservant les données déjà importées. Après la réparation, une importation DHIS2 de suivi récupère à nouveau les données pour les indicateurs concernés.
