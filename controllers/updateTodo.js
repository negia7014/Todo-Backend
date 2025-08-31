// import the model
const Todo = require("../models/Todo");

exports.updateTodo = async(req,res)=>{
    try{
      // const id = req.params.id;
      const {id} = req.params;
      const {title,desciption} = req.body;

      const todo = await Todo.findByIdAndUpdate(
        // konsi id ke liye update karna chathe ho 
        {_id:id},
        {tile,description,updatedAt:Date.now()},

      )
       res.status(200).json({
            success:true,
            data:todo,
            message:"Updated Successfully"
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

