// import the model
const Todo = require("../models/Todo");

// define router handler

// jab bhidatabase se interaction karna ho ya access karna hai main thread block nhi karunga
// it sure database interaction async form mai jaye

// async createTodo(){}
// module.export = createTodo
exports.createTodo = async(req,res)=>{
    try{
        // rxtract titile and description from request ki body se 
        // by using destructuring 
        const{title,description} = req.body; // parse the data or fetch from request body 

        // create todo api route ek todo ka obj create karega uske under titile and description dalega and usa obj ko db me insert karega
        const respnse = await Todo.create({title,description});
        // send a json response with a successs flag 
        res.status(200).json({
            success:true,
            data:respnse,
            message:"Entry Created Successfully"
        }
    )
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
