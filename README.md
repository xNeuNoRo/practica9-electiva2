# Hola, mundo — Entrega continua

**Electiva 2 | ITLA**  
**Ángel González Muñoz**

Aplicación web en Node.js, empaquetada con Docker. El workflow de GitHub Actions ejecuta las pruebas, construye la imagen, comprueba el contenedor y publica las etiquetas `1.0.0` y `latest` en Docker Hub.

## Desarrollo

```bash
npm ci
npm test
npm start
```

## Docker

```bash
docker build -t hola-mundo-devops .
docker run --rm -p 3000:3000 hola-mundo-devops
```

La aplicación está disponible en `http://localhost:3000` y su endpoint de salud en `/health`.

## Entrega continua

La publicación requiere el secret `DOCKERHUB_TOKEN` en GitHub Actions, con permiso de escritura en Docker Hub. Se ejecuta desde `main`, automáticamente en cada push o de forma manual.

Imagen: [xneunoro/hola-mundo-devops](https://hub.docker.com/r/xneunoro/hola-mundo-devops).

```bash
docker run --rm -p 3000:3000 xneunoro/hola-mundo-devops:1.0.0
```
