import mongoose from "mongoose";

const CommentSchema = new mongoose.Schema({
    user_id : {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    name : {
        type : String,
        required : true
    },
    comment : {
        type : String,
        required : true
    },
    like : {
        type : Number,
        default : 0
    },
    dislike : {
        type : Number,
        default : 0
    },
    likeBy : [{
        type : String
    }],
    dislikeBy : [{
        type : String
    }],
    date : {
        type : Date,
        default : Date.now
    }
});


export const Comments = mongoose.model("comments", CommentSchema);