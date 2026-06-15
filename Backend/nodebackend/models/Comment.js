const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema({

    ticketId:{
        type:Number,
        required:true
    },

    author:{
        type:String,
        required:true
    },

    message:{
        type:String,
        required:true
    }

},{
    timestamps:true
});

module.exports =
mongoose.model(
    "Comment",
    CommentSchema
);