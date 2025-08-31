
const express = require("express"); // need of instance of express
// create route using router
const router = express.Router();

// to map the controller with routes first import controller here 
const{createTodo} = require("../controllers/createTodo");
const{getTodo,getTodoById} = require("../controllers/getTodo");
const {updateTodo} = require("../controllers/updateTodo");
const {deleteTodo} = require("../controllers/DeleteTodo");

// define Api Routes
// yaha par jo bhi api route hai unhe yaha get post put etc define kar sakte hai 

// app kis patth ko kis controller se map karna chate ho 
router.post("/createTodo", createTodo); // path ko controller se map kara diya for post type request
router.get("/getTodos", getTodo); 
router.get("/getTodos/:id",getTodoById) // id is optional parmaeter
router.put("/updateTodo/:id",updateTodo);
router.delete("/deleteTodo/:id",deleteTodo);

module.exports = router

