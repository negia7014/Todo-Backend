// isme appka driver code likha jata hai jisme aap sara driving code likhte hai 
// // mean kis kis ko map karna chate hai
// first server create 
const express = require("express");
const app = express(); 


//to live server on port on kisi port ke upar 
// best practice
// try load config from env file 

require("dotenv").config();
const PORT = process.env.PORT|| 3000;  // ya port no process se aayega dur to any resason port not come then use bydefalt port 3000

//parses incoming JSON requests.
app.use(express.json()); // jo bhi app hai vo use karega express.json middleware ko jiske dwara parsing kar paunga

// import routes for Todo Api
const todoRoutes = require("./routes/todos");
// mount the todo Api routes
app.use("/api/v1",todoRoutes);

// start the server
app.listen(PORT, () => {
    console.log(`Server Started Successfully at ${PORT}`);
});

// connect to the database 
const dbConnect = require("./config/database");
dbConnect();

// default Route
app.get("/",(req,res)=>{
    res.send("<h1>Welcome To Home Page</h1>")
})   





