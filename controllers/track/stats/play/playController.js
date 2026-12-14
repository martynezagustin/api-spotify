const playService = require('../../../../services/track/stats/play/playService')

const playController = {
    playTrack: async function (req, res, next) {
        try {
            const play = await playService.playTrack(trackId, req.user.id)
            if (play.error) return res.status(play.code).json({ message: play.error })
            return res.status(play.code).json({ message: play.message })
        } catch (error) {
            next(error)
        }
    },
    viewPlays: async function (req, res, next) {
        try {
            const trackId = req.params.trackId
            const viewPlays = await playService.viewPlays(trackId, req.user.id)
            if (viewPlays.error) return res.status(viewPlays.code).json({ message: viewPlays.error })
            return res.status(viewPlays.code).json(viewPlays.data)
        } catch (error) {
            next(error)
        }
    }
}

module.exports = playController