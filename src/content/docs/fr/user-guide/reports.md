---
title: Rapports
description: Rédiger des documents longs avec des visualisations en direct.
sidebar:
  order: 6
---

Les rapports sont des documents longs que vous rédigez dans FASTR - une revue trimestrielle, une note pays, un rapport d'évaluation. Vous rédigez et mettez en forme le texte à peu près comme dans un traitement de texte, et vous placez à côté des visualisations en direct issues de votre paquet de résultats. L'éditeur met le document en pages imprimées pendant que vous travaillez, et vous pouvez le télécharger en PDF, en document Word ou en fichier HTML.

Un rapport est l'outil adapté lorsque vos chiffres doivent être accompagnés de texte. Si vous présentez devant un public, une [présentation](/fr/user-guide/slide-decks/) convient mieux.

## Créer un rapport
<!-- help#report-create -->

Sur la page **Produits**, cliquez sur **Nouveau** et choisissez **Nouveau rapport**. Donnez-lui un nom, choisissez un dossier, un paquet de résultats et une portée, puis cliquez sur **Créer** - voir [Produits](/fr/user-guide/products/). Le rapport s'ouvre directement dans l'éditeur et vous invite à choisir un thème. Cliquez sur **Appliquer le thème** ; vous pourrez le changer plus tard depuis le menu **Page**.

Si vous quittez un nouveau rapport sans rien y ajouter, FASTR vous demande s'il faut le **Conserver** ou le **Supprimer**.

## L'éditeur de rapport

En haut, l'en-tête affiche le nom du rapport (cliquez dessus pour le renommer), son paquet et sa portée, les autres personnes en train de le modifier, l'état d'enregistrement et **Historique**. En dessous se trouvent quatre menus - **Fichier**, **Widgets**, **Figures** et **Page** - et une barre d'outils de mise en forme avec les styles de texte, le gras, l'italique, le soulignement, la taille et la couleur du texte, le surlignage, les liens, les listes, les citations, les tableaux et l'alignement.

Le panneau **Onglets du rapport** à gauche liste vos titres. Cliquez sur l'un d'eux pour y accéder directement.

Le rapport est mis en page sur des feuilles A4 exactement comme il apparaîtra dans le PDF : ce que vous voyez correspond à ce que vous obtiendrez. Votre travail est enregistré au fil de la saisie, et vos collègues peuvent modifier le même rapport en même temps - la commande **Annuler** de chaque personne n'annule que ses propres modifications.

![Éditeur de rapport](/images/reports-editor-fr.png)

## Widgets et modèles de page
<!-- help#report-widgets -->

Le menu **Widgets** ajoute du contenu structuré qui serait difficile à construire à la main :

- **Encadré** - une zone colorée pour une remarque, une bonne nouvelle ou une mise en garde
- **Tuiles** et **Statistique** - des chiffres clés mis en valeur
- **Colonnes** - du texte côte à côte
- **Citation en exergue** et **Bandeau pleine largeur** - de la mise en relief et des ruptures visuelles
- **Page de couverture** - une page de titre, dans l'une de plusieurs mises en page
- **Logos…** - une rangée de logos, y compris les logos FASTR
- **Étapes numérotées**, **Table des matières**, **Saut de page** et **Tableau**

**Modèle de page** insère une page entière déjà conçue - comme **Résumé analytique**, **Constats clés**, **Profil de district** ou **Tableau de bord** - avec des zones délimitées pour votre texte et vos visualisations. Choisissez l'emplacement de la nouvelle page, puis cliquez dans chaque zone pour la remplir.

Lorsque votre curseur se trouve dans un widget, la barre d'outils affiche les options de ce widget, comme le type d'encadré ou le nombre de colonnes.

## Ajouter des visualisations et des images
<!-- help#report-figures -->

Ouvrez le menu **Figures** et choisissez **Nouvelle visualisation…**, **Visualisation existante…** ou **Image…**. Une nouvelle visualisation commence par les étapes de choix de la métrique et du préréglage décrites dans [Visualisations](/fr/user-guide/visualizations/). Une visualisation existante est insérée sous forme de copie. Les images peuvent être téléversées ou choisies parmi vos ressources, avec un texte alternatif pour les lecteurs d'écran.

Cliquez sur une visualisation du rapport pour la sélectionner. Utilisez **Modifier la visualisation** pour changer ses données ou son style, **Remplacer la visualisation** pour la remplacer, et **Taille** pour la passer en **Petite**, **Moyenne**, **Pleine largeur** ou **Bord à bord**.

Les visualisations restent liées au paquet de résultats du rapport. Lorsque le rapport passe à un paquet plus récent, elles apparaissent comme obsolètes - mettez-les à jour une par une ou utilisez **Mettre à jour toutes les visualisations** dans l'en-tête.

## Thèmes et mise en page

Le menu **Page** définit l'apparence de l'ensemble du rapport. **Thème** applique l'un des thèmes conçus, chacun avec ses propres polices et couleurs ; **Tous les thèmes et styles enregistrés…** les affiche tous, y compris les ossatures de rapport créées par votre administrateur. Le même menu définit le **Fond** de la page, active ou désactive les **Sections numérotées** et fait passer l'**Orientation** du portrait au paysage. **Détails du document** affiche le nombre de mots, de titres et de visualisations.

## Ossatures de rapport et styles maison

Une ossature de rapport est un style enregistré qui indique à l'IA comment rédiger un rapport : son apparence, sa longueur, sa structure, les types de graphiques préférés et le ton. Lorsque vous appliquez une ossature (via **Tous les thèmes et styles enregistrés…** dans le menu Page), elle définit la mise en forme du rapport et ajoute une ligne de configuration dans le corps du document que l'IA lit lorsqu'elle rédige ou modifie.

Les ossatures sont créées par les administrateurs via **Nouvelle ossature de rapport** dans le sélecteur de styles. Elles peuvent être préparées par l'IA à partir d'un PDF exemple joint à une conversation, ou mesurées à partir du rapport ouvert. Chaque paramètre - thème, couleurs et polices, mise en page de la couverture, éléments de page, structure des sections et ton de rédaction - est modifiable avant l'enregistrement.

## Assistance IA

Ouvrez l'assistant IA avec le bouton **IA** sur le bord droit de l'écran. Dans un rapport, il peut répondre à des questions sur le contenu, réécrire une section, modifier la formulation, et ajouter ou remplacer des visualisations. Sélectionnez d'abord du texte pour qu'il ne travaille que sur cette partie.

Les modifications du texte sont d'abord présentées sous forme de proposition - cliquez sur **Accepter** pour les appliquer ou sur **Rejeter** pour les écarter. Lorsqu'on lui demande de rédiger un rapport à partir de zéro, l'assistant établit d'abord un bref résumé, puis présente les sections proposées sur une carte pour que vous les approuviez ou les ajustiez, puis présente le plan complet sur une carte pour que vous l'approuviez avant de rédiger. Lorsqu'une ossature de rapport est appliquée, l'IA rédige automatiquement selon son style maison. L'IA peut également modifier l'apparence du rapport - son thème, ses couleurs, ses polices et le style de ses titres - et propose la modification dans le chat pour que vous l'**Acceptiez** ou la **Refusiez**. Lorsque vous joignez un PDF à la conversation et demandez un rapport similaire, l'assistant lit le style de l'exemple et le propose dans le chat pour que vous l'acceptiez avant de l'appliquer. Voir [Assistant IA](/fr/user-guide/ai-assistant/).

## Téléchargement et partage
<!-- help#report-export -->

Choisissez **Fichier** > **Télécharger…** et sélectionnez un format :

- **PDF** - exactement les pages affichées dans l'éditeur. Idéal pour un document final que vous diffusez.
- **Word (.docx)** - un document simple et modifiable pour les collègues qui doivent le modifier ou le commenter. Les couvertures, tuiles et autres widgets sont remplacés par le texte qu'ils contiennent.
- **Fichier HTML (.html)** - une page web unique et autonome.

**Fichier** > **Envoyer par email…** envoie le rapport à des collègues en pièce jointe au format PDF, avec les mêmes pages que dans l'éditeur. **Créer une copie…** crée votre propre copie. Les personnes disposant d'un accès en lecture voient le rapport en lecture seule, avec un menu Fichier pour le télécharger, l'envoyer par e-mail et le copier.

![Boîte de dialogue Télécharger le rapport](/images/reports-download-fr.png)

## Problèmes courants

**Une visualisation n'affiche rien ou semble incorrecte** : ses données ou ses filtres doivent être ajustés. Sélectionnez-la et cliquez sur **Modifier la visualisation** - voir [Visualisations](/fr/user-guide/visualizations/).

**L'état indique « Échec de l'enregistrement » ou « Non enregistré - nouvel essai… »** : une modification n'est pas parvenue au serveur, généralement à cause de la connexion. Gardez la page ouverte et vérifiez votre connexion ; ne fermez pas l'onglet avant que l'état n'indique que le rapport est enregistré.

**Un bloc indique qu'il continue sur la page suivante** : le contenu dépasse une page. Raccourcissez-le, réduisez la taille d'une visualisation ou ajoutez un saut de page.
