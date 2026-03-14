import mongoose from "mongoose";

const noteSchema = mongoose.Schema({
    title: String,
    description: String
})

const noteModel = mongoose.model('note', noteSchema)

export default noteModel