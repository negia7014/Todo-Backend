const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema // create  a mongoose.schema
(   {
    title:{
        type:String,
        required:true,
        maxlength:50,
    },
    description:{
        type:String,
        required:true,
        maxlength:50,
    },
   createdAt: {
    type: Date,
    required: true,
    default: Date.now,   // default is "now"
  },
  updatedAt: {
    type: Date,
    required: true,
    default: Date.now,   // also set default to "now"
  }
});

module.exports = mongoose.model("Todo",todoSchema);