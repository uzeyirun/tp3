# La boîte à excuses du dev

TP3 Automatisation — BUT INFO 3. Suivez l'énoncé du TP.

> **À compléter par l'équipe** (voir l'énoncé du TP).

## Équipe

| Nom | Rôle |
|---|---|
| | |

## Production

URL : _à compléter_

## Lancer le projet en local

_À compléter : commandes Podman (volume, conteneur, scripts SQL), `.env.local`, `npm install`, `npm run dev`._

## Tests à la main

Pour chaque fonctionnalité : « conforme » ou « écart constaté » (décrivez l'écart).

| Fonctionnalité | Local | Production |
|---|---|---|
| F1 — Lister les excuses | OK
| F2 — Ajouter une excuse | Ok
| F3 — Voter | OK
| F5 — Dégainer une excuse | OK
| F6 — Filtrer par catégorie | OK
| F7 — Point de santé | OK

## Réponses aux questions de la partie 1



1)  Les excuses sont toujours la car un conteneur est éphémère alors que les données sont stockées dans le volume podman donc quand on recrée un conteneur on utilise la base du volume 

2) le fichier env.example qui est commité il sert de modèle pour les variables d'environnement qu'on a besoin dans le projet et env.local est stocker dans gitignore pour eviter de publier les données secret


## Capture : fusion bloquée par la CI

_À compléter._
