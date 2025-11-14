# Application React avec TypeScript

Ce projet est une application React utilisant Vite pour afficher une liste d'étudiants. Il est configuré pour utiliser JavaScript au départ, puis vous devez migrer le code vers TypeScript.

## Installation et Configuration

### Prérequis
- Node.js (version 16 ou supérieure)
- npm 

### Installation des dépendances
```bash
npm install
```

### Installation de TypeScript
Bien que des types TypeScript soient déjà présents, installez TypeScript pour une configuration complète :
```bash
npm install --save typescript @types/react @types/react-dom
```

### Migration vers TypeScript
Le projet contient actuellement des fichiers JavaScript (.jsx) et TypeScript (.tsx). Pour finaliser la migration :

1. Supprimez les fichiers JavaScript suivants :
   - `src/App.jsx`
   - `src/main.jsx`
   - `src/components/StudentCard.jsx`
   - `src/components/StudentList.jsx`

2. Les fichiers TypeScript correspondants sont déjà présents :
   - `src/App.tsx`
   - `src/main.tsx`
   - `src/components/StudentCard.tsx`
   - `src/components/StudentList.tsx`

3. (Optionnel) Renommez `vite.config.js` en `vite.config.ts` pour une configuration TypeScript complète.

### Lancement du projet
```bash
npm run dev
```

### Construction pour la production
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## Structure du projet
- `src/App.tsx` : Composant principal de l'application
- `src/main.tsx` : Point d'entrée de l'application
- `src/components/` : Composants réutilisables
- `src/data/students.json` : Données des étudiants
- `src/types.ts` : Définitions des types TypeScript

## Technologies utilisées
- React 19
- Vite
- TypeScript
- ESLint
