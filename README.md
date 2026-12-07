# Voyago

Application web de planification de voyage en groupe, pensée pour les 18-29 ans et orientée tourisme responsable.

## Stack

- **Frontend** : React + Vite (TypeScript)
- **Backend** : NestJS (TypeScript)

## Structure

```
voyago/
├── frontend/   # Application React (Vite)
└── backend/    # API NestJS
```

## Prérequis

- Node.js 20.19+ ou 22.12+
- npm

## Installation

```bash
git clone https://github.com/Theobinch/voyago.git
cd voyago

cd frontend
npm install

cd ../backend
npm install
```

## Lancement en développement

Dans deux terminaux séparés :

```bash
# Backend → http://localhost:3000
cd backend
npm run start:dev
```

```bash
# Frontend → http://localhost:5173
cd frontend
npm run dev
```

## Build

```bash
cd frontend
npm run build   # → frontend/dist

cd ../backend
npm run build   # → backend/dist
```

## Variables d'environnement

Les fichiers `.env` ne sont pas versionnés.

| Variable | Où      | Défaut | Description         |
| -------- | ------- | ------ | ------------------- |
| `PORT`   | backend | `3000` | Port de l'API NestJS |
