# Ranking de Bitbloom

El ranking global de los juegos y desafíos. Es un [Cloudflare Worker](https://developers.cloudflare.com/workers/)
con una base [D1](https://developers.cloudflare.com/d1/) (SQLite), separado de la app: Bitbloom sigue
funcionando entera sin él, y si la app se compila sin la dirección del ranking, no muestra nada de esto.

## Qué guarda

- **Jugador:** un id al azar que elige el navegador, el hash SHA-256 de una clave secreta que solo ese
  navegador conoce, y el apodo. No hay correo, nombre real ni contraseña.
- **Resultados:** el mejor de cada jugador por tablero, de la semana y de siempre.
- **Partidas abiertas:** cuándo empezó cada una, hasta que llega su resultado (o seis horas).
- **Altas recientes:** el hash de la dirección IP de cada jugador nuevo, durante una hora, para limitar las
  altas a 200 por hora y conexión. Una universidad sale a internet con una sola dirección, así que tienen
  que caber varios cursos.

Salir del ranking desde Ajustes borra el jugador y todos sus resultados.

## Tableros y orden

| Tablero                         | Gana                     | Desempate                                                         |
| ------------------------------- | ------------------------ | ----------------------------------------------------------------- |
| `game:{lenguaje}:{juego}:{nivel}` | el puntaje más alto     | el menor tiempo de juego                                          |
| `challenge:{lenguaje}:{desafío}`  | más ejercicios resueltos | el menor tiempo total, al estilo ICPC (abajo)                     |

En los desafíos, el tiempo total suma el minuto en que se resolvió cada ejercicio, contado desde el
comienzo, más 5 minutos por cada comprobación fallida antes de resolverlo. Las comprobaciones de los
ejercicios que no se resolvieron no cuentan, y un programa que no compila tampoco: son las reglas de
penalización del [ICPC](https://icpc.global/worldfinals/rules).

Las semanas son ISO (de lunes a domingo) en la hora de Chile, así que el tablero semanal empieza de cero
el lunes a medianoche.

## Qué se revisa

El Worker no puede repetir una partida ni volver a correr un desafío, así que confía en el resultado que
manda la app y solo descarta lo imposible que daría ventaja (`src/rules.ts`):

- un puntaje mayor que el máximo de ese tablero, calculado desde el contenido;
- una partida que terminó antes de lo que alguien puede jugarla;
- un desafío con más ejercicios de los que tiene, o resueltos después de su tiempo límite;
- una partida desconocida o ya usada: cada resultado necesita una partida abierta por el servidor al
  empezar, y cada una sirve una sola vez.

Un tiempo mayor que el del reloj no se descarta, porque solo baja de puesto: se guarda como el reloj
completo. Es lo normal en una partida que terminó por tiempo, ya que el navegador cuenta en pasos de una
décima de segundo.

Los límites de cada tablero están en `src/rules.json`, que se genera desde `/content`. Después de cambiar
juegos o desafíos hay que regenerarlo y publicar el Worker de nuevo (una prueba falla si se olvida):

```bash
npm run ranking:rules
```

## API

Todas las respuestas son JSON. Los errores traen `{ "error": "mensaje" }`.

| Método y ruta                       | Cuerpo                                         | Respuesta                                  |
| ----------------------------------- | ---------------------------------------------- | ------------------------------------------ |
| `POST /v1/players`                  | `player`, `key`, `nickname`                    | `{ nickname }`; crea el jugador o cambia el apodo |
| `DELETE /v1/players`                | `player`, `key`                                | 204; borra el jugador y sus resultados     |
| `POST /v1/runs`                     | `player`, `key`, `board`                       | `{ run, startedAt }`                       |
| `POST /v1/scores`                   | `player`, `key`, `run` y `score`, `timeMs` (juegos) o `solvedAt`, `fails` (desafíos) | `{ week, all }`: puesto, total, puntaje y tiempo |
| `GET /v1/boards?board=&period=week\|all&player=` | –                                   | los diez primeros y el total; si no estás entre ellos, tu puesto y quienes van justo antes y después de ti |

## Probarlo en tu equipo

No hace falta una cuenta de Cloudflare: Wrangler simula el Worker y la base en local.

```bash
cd ranking
npx wrangler@4 d1 execute bitbloom-ranking --local --file=schema.sql
npx wrangler@4 dev --local --port 8787
```

En otra terminal, desde la raíz del proyecto, compila la app apuntando a ese servidor:

```bash
VITE_RANKING_URL=http://127.0.0.1:8787 npm run build
npm run preview
```

`ALLOWED_ORIGINS` en `wrangler.toml` ya incluye `http://localhost:5173` y `http://localhost:4173`.

## Publicarlo

Se hace una sola vez, con la cuenta de Cloudflare de quien mantiene el proyecto (el plan gratuito alcanza):

1. `cd ranking` y `npx wrangler@4 login`.
2. `npx wrangler@4 d1 create bitbloom-ranking` y copia el `database_id` que imprime en `wrangler.toml`.
3. `npx wrangler@4 d1 execute bitbloom-ranking --remote --file=schema.sql`.
4. `npx wrangler@4 deploy`. Imprime la dirección del Worker, como
   `https://bitbloom-ranking.<cuenta>.workers.dev`.
5. En GitHub, en Settings, Secrets and variables, Actions, pestaña Variables, crea `RANKING_URL` con esa
   dirección. La publicación en Pages la usa al compilar; sin ella, la app no muestra el ranking.
