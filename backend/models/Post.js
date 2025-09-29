const { data } = require("autoprefixer");
const { text } = require("express");
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: String, default: "Anonymous" },
  image: { type: String, default: "" },
  likes: { type:Number,default:0},
  comments: [{type:String ,text:String , createdAt:Date }]
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);
