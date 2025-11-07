# TP - New Relic & Winston

## Technologies

Node.js, Express.js, Winston, New Relic

## Installation

```bash
npm install
```

## Lancer

```bash
node index.js
```

Avec New Relic (optionnel) :
```bash
NEW_RELIC_LICENSE_KEY="votre_cle" node index.js
```

## Tester

```bash
curl http://localhost:3000/ping
curl http://localhost:3000/slow
curl http://localhost:3000/error
```

## Routes

- `/` - Liste des routes
- `/ping` - Test
- `/slow` - Latence 2s
- `/error` - Erreur
- `/debug` - Debug
