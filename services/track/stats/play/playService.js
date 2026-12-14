const User = require('../../../../models/user/userModel')
const Play = require('../../../../models/track/stats/play/playModel.js')
const Track = require('../../../../models/track/trackModel.js')

const playService = {
    //private functions, require authentication and authorization
    playTrack: async function(trackId,userId){
        try {
            const user = await User.exists({_id: userId})
            if(!user) return {error: 'No se ha encontrado el usuario.', code: 404}
            
            //busquemos el track perri
            const track = await Track.exists({id: trackId})
            if(!track) return {error: 'No se ha encontrado el track.', code: 404}
            //hay que crear una nueva reproducción
            const newPlay = await Play.create({trackId: track._id, userId: userId})
            return {message: 'Reproducción exitosa.', data: newPlay, code: 201}
        } catch (error) {
            return {error: `Error interno del servidor: ${error.message}`, code: 500}
        }
    },
    viewPlays: async function(trackId,userId){
        try{
            const user = await User.exists({_id: userId})
            if(!user) return {error: 'No se ha encontrado el usuario.', code: 404}
            const track = await Track.exists({_id: trackId})
            if(!track) return {error: 'No se ha encontrado el track.', code: 404}
            const plays = await Play.find({trackId: trackId, userId: userId})
            return {message: 'Reproducciones obtenidas exitosamente.', data: plays, code: 200}
        } catch (error){
            return {error: `Error interno del servidor: ${error.message}`, code: 500}
        }
    }
}

module.exports = playService