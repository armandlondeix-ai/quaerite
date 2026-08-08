# Quaerite!

Application de révision du catéchisme inspirée de Duolingo.

Le projet est actuellement une application **Next.js + React**. Il est prévu pour évoluer vers un site web et des applications mobiles Android/iOS partageant la même base de données.

## Fonctionnalités actuelles

- Session quotidienne de cinq cartes
- Questions à choix multiples
- Correction immédiate
- Explication et détails supplémentaires
- Barre de progression
- Navigation entre les cartes
- Historique de sessions précédentes
- Interface responsive adaptée au mobile
- Interface disponible en français, anglais, espagnol, chinois simplifié, hindi, arabe, portugais, russe, japonais et allemand

## Technologies

- Next.js
- React
- JavaScript / JSX
- CSS
- Node.js

La future version connectée utilisera Supabase pour l'authentification, la base PostgreSQL et la synchronisation de l'historique entre le site et les applications mobiles.

La langue de l'interface et le thème sont mémorisés dans le navigateur depuis
la page `/settings`. Les questions et explications des cartes restent en
français pour le moment ; leur traduction sera gérée dans les données des
cartes lors d'une prochaine étape.

Le PDF complet du Catéchisme est disponible depuis le bouton « Lire le
Catéchisme » dans `/settings`. Il s'ouvre dans un nouvel onglet avec le
lecteur PDF du navigateur.

## Installation

Installer les dépendances :

```bash
npm install
```

## Configurer Supabase

1. Créer un projet sur [Supabase](https://supabase.com/).
2. Copier `.env.example` vers `.env.local`.
3. Renseigner l'URL du projet et la clé publishable Supabase dans `.env.local`.
4. Ouvrir le SQL Editor Supabase et exécuter `supabase/migrations/001_initial_schema.sql`.
5. Vérifier dans Supabase Auth que l'inscription par email est activée.

Les pages `/login` permettent ensuite de créer un compte avec un nom, une
adresse email et un mot de passe, ou de se connecter. Le mot de passe est
géré par Supabase Auth et n'est jamais enregistré dans les tables de
l'application. La page principale est protégée par `AuthGuard` : un visiteur
sans session active est automatiquement redirigé vers `/login`.

## Lancer le projet en développement

```bash
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

## Vérifier la version de production

```bash
npm run build
npm start
```

## Structure du projet

```text
quaerite/
├── app/
│   ├── layout.jsx       # Mise en page globale et métadonnées
│   ├── account/         # Compte et déconnexion
│   ├── calendar/        # Calendrier des leçons
│   ├── lesson/          # Aperçu d'une leçon
│   ├── resources/       # Documents et Catéchisme
│   ├── settings/        # Préférences d'affichage et de langue
│   ├── login/           # Inscription et connexion
│   └── page.jsx         # Orchestration de la session React
├── components/
│   ├── auth/             # Garde de session et formulaire d'authentification
│   ├── i18n/             # Traductions et choix de langue
│   ├── navigation/       # Menu latéral
│   ├── theme/            # Thème clair / sombre
│   └── quiz/
│       ├── EndView.jsx          # Écran de fin et historique
│       ├── History.jsx          # Historique des sessions
│       ├── Navigation.jsx       # Boutons précédent / continuer
│       ├── ProgressHeader.jsx   # Progression et retour historique
│       └── QuizCard.jsx         # Carte, choix et explication
├── data/
│   └── cards.js          # Point d'accès aux données des cartes
├── lib/
│   └── quiz.js           # Règles et fonctions de session
├── cards.js              # Données de démonstration actuelles
├── styles.css           # Styles globaux
├── public/
│   └── catechisme.pdf    # PDF consultable depuis les réglages
├── next.config.mjs      # Configuration Next.js
├── package.json         # Scripts et dépendances
└── README.md            # Documentation du projet
```

## Organisation du code React

`app/page.jsx` orchestre la session et conserve uniquement son état principal :
la carte courante, la réponse sélectionnée et le jour consulté.

Les composants d'interface sont dans `components/quiz/`. Ils reçoivent leurs
données et leurs actions via des propriétés (`props`) et ne dépendent pas les
uns des autres.

Les règles qui ne concernent pas directement l'affichage sont dans `lib/quiz.js`.
Cela permettra de les réutiliser plus tard dans la version mobile Expo et dans
les tests.

## Ajouter ou modifier une carte

Les cartes de démonstration se trouvent dans `cards.js`.

Chaque carte utilise la structure suivante :

```js
{
  reference: "Écriture Sainte",
  part: "I.1.2.3",
  arbo: "Chemin dans le Catéchisme",
  question: "Question à poser",
  choices: ["Réponse A", "Réponse B", "Réponse C", "Réponse D"],
  correct: 1,
  explanation: "Explication de la bonne réponse.",
  more: "Informations complémentaires."
}
```

La propriété `correct` correspond à l'index de la bonne réponse. Le premier choix correspond à `0`, le deuxième à `1`, etc.

## Prochaines étapes

1. Ajouter Supabase et créer les comptes utilisateurs.
2. Enregistrer les réponses et les scores dans PostgreSQL.
3. Remplacer les données de démonstration par des cartes stockées en base.
4. Ajouter le profil, les séries quotidiennes et les statistiques.
5. Préparer une version mobile avec Expo / React Native.

## Commandes disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Compilation de production
npm start        # Serveur de production
```
