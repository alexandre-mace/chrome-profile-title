# Profile Title

Extension Chrome qui préfixe le titre de chaque page par le nom du profil (`[FEVE] Claude`),
pour reconnaître ses fenêtres dans le menu du Dock et le menu Fenêtre. Chrome ne le fait
pas : il n'ajoute le nom du profil qu'au titre lu par VoiceOver.

Le préfixe est remis à chaque changement de titre, ce qui le garde sur les applis web qui
réécrivent le leur en cours de route. L'extension n'envoie rien nulle part et ne se met pas
à jour toute seule.

## Installation, une fois par profil

1. Ouvrir `chrome://extensions` et activer le **Mode développeur**, en haut à droite.
2. Cliquer sur **Charger l'extension non empaquetée** et choisir ce dossier.
3. Épingler l'icône de l'extension, cliquer dessus et taper le nom du profil.

Les onglets déjà ouverts prennent le préfixe sans rechargement.

## Mise à jour

Après une modification du code, cliquer sur l'icône de rechargement de l'extension dans
`chrome://extensions`, dans chaque profil.

## Limites

Chrome interdit aux extensions les pages `chrome://`, le Nouvel onglet, le Chrome Web Store
et le lecteur PDF : une fenêtre dont l'onglet actif est l'une d'elles garde son titre normal.
