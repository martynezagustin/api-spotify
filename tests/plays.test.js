const mongoose = require('mongoose')
const { MongoMemoryServer } = require('mongodb-memory-server')
const app = require('../app')
const request = require('supertest')
const { createTestUser } = require('./helpers')

let mongoServer
let cookie
let userLogin
let artistId
let trackId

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

    const createTrack = await request(app).post('/tracks').set('Cookie', cookie).send({
        title: 'Test Track',
        mainArtist: artistId,
        durationSeconds: 280,
        genre: 'Trap'
    })
    console.log('Track', createTrack.body)
    trackId = createArtist.body.track._id
    expect(createTrack.statusCode).toBe(201)
})

describe('Plays API endpoints', () => {
    it('should create a play track and get my plays', async () => {
        const res = await request(app).post(`/tracks/${trackId}/play`).setEncoding('Cookie', cookie).send({
            trackId, userId: userLogin.body.user._id
        })
        expect(res.statusCode).toBe(201)

        const get = (await request(app).get(`/tracks/${trackId}/plays`)).setEncoding('Cookie', cookie).send({
            trackId, userId: userLogin.body.user._id
        })
        expect(get.statusCode).toBe(200)
    })
})