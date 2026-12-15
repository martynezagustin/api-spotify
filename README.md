# 🎧 API tipo Spotify

API REST de streaming musical construida con **Node.js, Express y MongoDB (Mongoose)**. Permite gestionar usuarios, artistas, canciones y playlists, además de registrar reproducciones y likes.

> Proyecto educativo inspirado en Spotify. No está afiliado ni respaldado por Spotify AB.

## Funcionalidades
- 👤 **Usuarios**: crear, listar, editar y eliminar
- 🎤 **Artistas**: crear perfil de artista, eliminarlo, editarlo y dejar de seguirlo
- ▶️ **Reproducción**: reproducir canciones y consultar cuántas veces reproduje cada una
- ❤️ **Likes**: dar y quitar like a canciones
- 📂 **Playlists**: crear y borrar playlists
- ✅ Tests automatizados con Jest

## Stack
| Capa | Tecnología |
|---|---|
| Runtime | Node.js |
| Framework | Express |
| Base de datos | MongoDB + Mongoose |
| JWT |  Para autenticación |
| Bcrypt | Para contraseñas hasheadas seguras |
| Testing | Jest + Supertest |

## Arquitectura empleada

Modelo-vista-controlador. Impulsado por servicios que adhieren a los controladores.

## Instalación
```bash
git clone https://github.com/martynezagustin/api-spotify.git
cd api-spotify
npm install
cp .env.example .env
npm run dev
```

## Variables de entorno
| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor |
| `MONGODB_URI` | URI de conexión a MongoDB |
| `SECRET_KEY` | Llave secreta de JWT |

## Endpoints

### Usuarios
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/users` | Crear usuario |
| POST | `/login` | Iniciar sesión con usuario |
| GET | `/users` | Listar usuarios |
| PUT | `/users/me` | Editar usuario |
| DELETE | `/users/me` | Eliminar usuario |

### Artistas
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/artists` | Crear perfil de artista |
| GET | `/artists/:artistId` | Ver perfil de artista |
| GET | `/artists/me` | CON AUTH -> Ver MÍ perfil de artista |
| DELETE | `/artists/:artistId` | Eliminar mi perfil de artista |
| PUT | `/artists/:artistId` | CON AUTH -> Actualizar mi perfil de artista |

### Canciones
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/tracks` | Crear una canción |
| GET | `/tracks/:trackId` | Obtener canción |
| GET | `/tracks/:artistId/tracks` | Obtener todas las canciones de un artista |
| DELETE | `/tracks/:trackId` | Eliminar un track |
| PUT | `/tracks/:trackId` | Actualizar un track |

### Playlists
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/playlists` | Crear playlist |
| GET | `/playlists/:playlistId` | Obtener una playlist |
| GET | `/users/:userId/playlists/` | Obtener las playlists de un usuario |
| PUT | `/playlists/:playlistId` | Editar mi playlist |
| DELETE | `/playlists/:playlistId` | Borrar playlist |
| POST | `/playlists/:playlistId/tracks/:trackId` | Agregar una canción a una playlist |

### Likes
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/tracks/:trackId/like` | Dar like a una canción |
| DELETE | `/tracks/:trackId/like` | Quitar el like a una canción |
| GET | `/likes/tracks/:trackId` | Ver cuántos likes tiene una canción |

### Follows

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/artists/:artistId/followers` | Seguir a un artista |
| DELETE | `/artists/:artistId/followers`| Dejar de seguir a un artista |


### Ejemplo
```bash
curl -X POST http://localhost:3010/users \
  -H "Content-Type: application/json" \
  -d '{ "name": "Agus", "lastname":"Rodríguez", "email": "agus@mail.com", "password": "AgustinRodriguez123", "birthday": "2026-08-01", "username": "agus_rodriguez" }'
```

## Modelos
| Modelo | Campos principales |
|---|---|
| `User` | name, lastname, email, password, birthday, password |
| `Artist` |  userId, artistName, bio, genres, verified, geo, followersCount |
| `Track` | mainArtist, featuredArtists, title, durationSeconds, genre, likesCount |
| `Playlist` | name, ownerUser, isPublic, tracks |
| `Play` | trackId, userId, date |
| `Like` | userId, trackId |
| `Follower` | userId, artistId |

## Tests
```bash
npm test
```
Tests de integración con Jest y Supertest sobre una base en memoria: no tocan datos reales.

## Estructura del proyecto
```text
api-spotify/
├── config/
├── controllers/     # artist, playlist, track, user (+ stats: follower, like, play)
├── helpers/         # errors, joi
├── middlewares/
├── models/
├── routes/
├── services/        # incluye security/login
├── static/
└── tests/
```

## Roadmap
- [ ] <Autenticación con JWT>
- [ ] <Paginación en los listados>
- [ ] <Recomendaciones según reproducciones>

## Autor
**Agustín Martínez Medina**: [GitHub](https://github.com/martynezagustin) · [LinkedIn](https://www.linkedin.com/in/agust%C3%ADn-mart%C3%ADnez-medina/)