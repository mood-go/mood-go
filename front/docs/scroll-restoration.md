# Défilement de la page entre deux navigations

## Comportement

- **Nouvelle navigation** (clic sur un lien `routerLink`) : la page s'ouvre en haut.
- **Retour arrière** (bouton « retour » du navigateur) : la page revient à la position où se trouvait l'utilisateur.

Exemple : depuis une liste défilée vers le bas, un clic sur une carte ouvre la page de détail en haut. Le bouton « retour » ramène ensuite au même endroit dans la liste.

## Pourquoi un réglage est nécessaire

L'application est une SPA (application à page unique) : changer de route ne recharge pas la page. Sans réglage, le navigateur reste donc à la même hauteur, et la page de détail s'ouvre en bas.

## Où c'est configuré

Dans `front/src/app/app.config.ts`, avec l'option `withInMemoryScrolling` du routeur :

```ts
provideRouter(
  routes,
  withComponentInputBinding(),
  withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
),
```

Ce réglage s'applique à **toute l'application** : il n'y a rien à ajouter dans les composants ni dans les liens.

## Valeurs possibles de `scrollPositionRestoration`

| Valeur | Nouvelle navigation | Retour arrière |
|---|---|---|
| `'disabled'` (par défaut) | ne bouge pas | ne bouge pas |
| `'top'` | remonte en haut | remonte en haut aussi |
| `'enabled'` (choisi) | remonte en haut | revient à la position précédente |

`'top'` a été essayé puis écarté : au retour arrière, l'utilisateur perdait sa place dans la liste.

## Limite connue

Angular restaure la position dès la fin de la navigation. Si une page charge ses données depuis une API, elle peut encore être vide à ce moment-là : la page est alors trop courte et la position n'est pas retrouvée. À vérifier sur les pages de liste.

## Vérifier à la main

1. Ouvrir une liste et descendre dans la page.
2. Cliquer sur une carte : la page de détail doit s'ouvrir en haut.
3. Faire « retour » dans le navigateur : la liste doit revenir à la même position.
