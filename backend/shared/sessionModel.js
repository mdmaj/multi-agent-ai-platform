export const getSessionModel = (mongoose) => {
    if (mongoose.models.Session) {
        return mongoose.models.Session
    }

    const sessionSchema = new mongoose.Schema({
        sessionId: {
            type: String,
            required: true,
            unique: true,
        },
        user: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },
        expiresAt: {
            type: Date,
            required: true,
        },
    }, {
        timestamps: true,
    })

    sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

    return mongoose.model("Session", sessionSchema)
}
