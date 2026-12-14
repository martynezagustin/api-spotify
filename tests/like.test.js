const mongoose = require('mongoose')
const { MongoMemoryServer } = require('mongodb-memory-server')
const app = require('../app')
const request = require('supertest')
const { createTestUser } = require('./helpers')

let mongoServer
let cookie
let userLogin
let artistId

beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create()
    await mongoose.connect(mongoServer.getUri())

    // 1️⃣ Crear un usuario para obtener el token
    cookie = (await createTestUser(app)).cookie
    userLogin = (await createTestUser(app)).userLogin

    //todo track debe ser creado por un artista
    const createArtist = await request(app).post('/artists').set('Cookie', cookie).send({
        artistName: 'Test Artist',
        bio: 'This is a test artist bio.',
        genres: ['Trap'],
        geo: {
            city: 'Test City',
            stateOrProvince: 'Test State',
            country: 'Test Country'
        }
    })
    expect(createArtist.statusCode).toBe(201)
    artistId = createArtist.body.artist._id
})

describe('Like API endpoints', () => {
    it('should create a like track in fake DB', async () => {
        //Primero, creamos un track ficticio para poder reproducirlo
        const res = await request(app).post('/tracks').set('Cookie', cookie).send({
            title: 'Test Track',
            mainArtist: artistId,
            durationSeconds: 280,
            genre: 'Trap'
        })
        console.log('Track', res.body)
        expect(res.statusCode).toBe(201)

        const trackId = res.body.track._id

        //darle like a una canción
        const darLike = await request(app).post(`/tracks/${trackId}/like`).set('Cookie', cookie).send({
            userId: userLogin.body.user._id,
            trackId: trackId
        })
        expect(darLike.statusCode).toBe(200)

        //obtener los likes
        const get = await request(app).get(`/likes/tracks/${trackId}`)
        expect(get.statusCode).toBe(200)

        //acá eliminamos el like
        const deleted = await request(app).delete(`/tracks/${trackId}/unlike`).set('Cookie', cookie)
        expect(deleted.statusCode).toBe(200)
        expect(deleted.body).toHaveProperty('message', '💔 Like eliminado correctamente.')

    })
})