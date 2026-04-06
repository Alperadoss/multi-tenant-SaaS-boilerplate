import mongoose from "mongoose"

const locationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    companyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Company',
        required: true,
    },
    allowedUsers: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'User'
    },
}, { timestamps: true })

const Location = mongoose.model('Location', locationSchema)
export { Location }
