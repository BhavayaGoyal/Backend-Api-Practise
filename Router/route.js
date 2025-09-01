const express = require("express");
const router = express.Router();
const {getUsers, insertUser, updateUser, deleteUser} = require("../controller/userList");
const {getStudent} = require("../controller/studentList")

router.get("/getData", getUsers);
router.post("/insertUser",insertUser);
router.put("/updateData/:id", updateUser);
router.delete("/deleteData/:id", deleteUser);

// Routes for studentList.js

router.get("/getStudent", getStudent);






const {MongoClient} = require('mongodb');

const url = 'mongodb+srv://Bhavaya89:bhavaya123@cluster0.noadl.mongodb.net/pureHealthDB?retryWrites=true&w=majority&appName=Cluster0'

const client = new MongoClient(url);

const dbname = 'schoolNew';

async function main(){
    await client.connect();
    console.log(`Successfully Connected to Server✅`);
    const db = client.db(dbname);
    return db;
}

module.exports = router






































// router.get("/getData", (req, res)=> {
//     res.send({message:"GET API called", data:users});
// });

// router.post("/insertData",(req, res)=>{
//     const newUser = {id: users.length+1, ...req.body};
//     users.push(newUser);
//     res.send({message:"POST API called ", data:newUser});
// });

// router.put("/updateData/:id", (req, res) => {
//     const userId = Number(req.params.id);
//     const user = users.find(u => u.id === userId) ;

//     if(!user){
//         return res.status(404).send({message:"User not found"});
//     }
//     Object.assign(user, req.body);
//     res.send({message:"PUT API called ", data: user})
// });

// router.delete("/deleteData/:id", (req,res)=>{
//     const userId = parseInt(req.params.id);
//     users = users.filter(u => u.id !== userId);
//     res.send({message:"DELETE API called", remainingData: users});
// });

