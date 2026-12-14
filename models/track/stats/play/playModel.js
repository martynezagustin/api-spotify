const mongoose = require('mongoose')

const PlaySchema = new mongoose.Schema({
    trackId: {type: mongoose.Schema.Types.ObjectId, ef: 'Track', required: true},
    userId: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    date: {type: Date, default: Date.now}
})

module.exports = mongoose.model('Play', PlaySchema)