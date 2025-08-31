// mongoose library bahut saare function provide karti hai create findone findbyid
// findbyidanddelete and findbyidandupdate

const Todo = require("../models/Todo");


exports.getTodo = async(req,res)=>{
    try{
        // fetch all todo item from databases 
     const todos = await  Todo.find({});
     // response
     res.status(200).json({
        success:true,
        data:todos, // data me sari todos item dal do 
        message:"Entire todo data fetched",
     })
    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            data:"Internal Server Error",
            message:err.message
        })
    }
}


exports.getTodoById = async(req,res)=>{
    try{
        // Extract Todo Items based on id
        const id = req.param.id // fetch id from req routing parameter
        const todo = await Todo.findById({_id:id});
        // data for given id not found
        if(!todo){
            // 404 -> means not found
            return res.status(404).json({
                success:false,
                message:"No Data Found with Given Id",
            })
        }
        // if data for given id found 
        res.status(200).json({
            success:true,
            data:todo,
            message:`Todo ${id} data successfully retrieve`
        })
     
    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            data:"Internal Server Error",
            message:err.message
        })
    }
}
