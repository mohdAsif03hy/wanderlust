const  mongoose = require("mongoose");
const initData = require ("./data.js");
const listing = require("../models/listing.js");

// mongoose setup
const MONGO_URL=  "mongodb://127.0.0.1:27017/wanderlust";
main().then(()=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});
async function main(){ 
    await mongoose.connect(MONGO_URL);
}
// mongoose setup close 
const initDB  = async ()=>{
   await listing.deleteMany({});
    initData.data = initData.data.map((obj )=> ({...obj,owner:"690a43f20fc73860ddac70ef"}));
   await listing.insertMany(initData.data);
   console.log("data was initilize ");
};
initDB(); 