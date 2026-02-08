# App (Node.js + Express) - Hello World

## Requisitos

- Node.js 20+ (solo si lo correrás local)
- Docker (para correrlo dockerizado)

## Ejecutar local

```bash
npm install
npm start
```

URL:

- http://localhost:3000/
- http://localhost:3000/health

## Ejecutar con Docker

Desde esta carpeta (`app/`):

```bash
docker build -t app-express:latest .
docker run --rm -p 3000:3000 app-express:latest
```

URL:

- http://localhost:3000/
- http://localhost:3000/health
