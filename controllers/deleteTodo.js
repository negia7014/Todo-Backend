// import the model
const Todo = require("../models/Todo");

exports.deleteTodo = async(req,res)=>{
    try{
        const {id} = req.params;
        const todo = await Todo.findByIdAndDelete({id});
     
       res.status(200).json({
            success:true,
            message:"Todo item Successfully Deleted"
       })
    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            data:"Internal Server Error",
            message:err.message
        });
    }}
