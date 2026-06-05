const mongoose = require('mongoose')

const blacklistTokenSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [ true, "token is required to be added in blacklist" ]
    }
}, {
    timestamps: true,
    versionKey: false
})

const TokenBlacklist = mongoose.model("TokenBlacklist", blacklistTokenSchema)

module.exports = TokenBlacklist;