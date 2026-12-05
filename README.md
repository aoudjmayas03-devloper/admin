# GreenLens DZ Admin

Interface indépendante (React + Vite). Elle ne parle qu'à l'API (jamais à la base de données).
Rôles : editor, reviewer, admin, superadmin — permissions vérifiées côté serveur, 2FA obligatoire.

```bash
cp .env.example .env
npm install
npm run dev        # http://localhost:5174
npm run build      # dossier dist/
```
Premier administrateur (depuis backend/) : `python -m app.cli create-admin --email vous@exemple.dz`
