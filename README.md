# Hola, mundo — Entrega y despliegue continuo

**Electiva 2 | ITLA**  
**Ángel González Muñoz**

Aplicación web en Node.js, empaquetada con Docker. GitHub Actions ejecuta las pruebas, construye y valida la imagen, la publica en Docker Hub y despliega en Render mediante su digest SHA-256.

- [Imagen en Docker Hub](https://hub.docker.com/r/xneunoro/hola-mundo-devops)
- [Aplicación en producción](https://hola-mundo-devops-pxs2.onrender.com)
- [GitHub Actions](https://github.com/xNeuNoRo/practica9-electiva2/actions)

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

También se puede ejecutar la imagen publicada:

```bash
docker run --rm -p 3000:3000 xneunoro/hola-mundo-devops:latest
```

La aplicación escucha en el puerto 3000 y expone `/health` para comprobar su disponibilidad.

## CI/CD

El workflow valida los cambios y, desde `main`, publica las etiquetas `1.0.0` y `latest`. Después inicia el despliegue en Render, espera el estado `live` y comprueba la aplicación en producción.

Secrets de GitHub Actions: `DOCKERHUB_TOKEN`, `RENDER_API_KEY` y `RENDER_SERVICE_ID`.
