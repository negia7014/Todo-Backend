const mongoose = require("mongoose"); // create instance of mongoose by import mongooose

require("dotenv").config(); // jo  bhi env file me define kiya hai vo sab load ho jayega process obj ke undar 

const dbConnect = ()=>{
    mongoose.connect(process.env.DATABASE_URL,{ // it return promise
         useNewUrlParser:true,
        useUnifiedTopology:true
    })// agar mujhe database url jo env file mai hai use feed karna hai process obj by using dotenv library  first install it ->npm i dotenv
    .then(()=>{
        console.log("DB Connection is Successful")
    })
    .catch((error)=>{
        console.log("Issue in DB Connection");
        console.error(error.message);
        process.exit(1); //
    });
}
module.exports = dbConnect;

// database.js file ensure connection between application and db