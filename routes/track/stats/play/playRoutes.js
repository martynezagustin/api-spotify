const express = require('express')
const router = express.Router()
const authUser = require('../../../../middlewares/user/authUser')
const playController = require('../../../../controllers/track/stats/play/playController')

router.post('/tracks/:trackId/play', authUser, playController.playTrack)
router.get('/tracks/:trackId/plays', authUser, playController.viewPlays) //esto ve los PLAYS DEL USUARIO, NO EN TOTAL

module.exports = router