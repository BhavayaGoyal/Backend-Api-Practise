const database = require('../Database/db')

const getStudent = async (req, res) => {
    const db = await database.main();
    const collection = db.collection('studentInfo');
    const findResult = await collection.find({}).toArray();
    res.send({
        status: 200,
        message: findResult
    })
}
 
 const insertStudent = async (req, res) => {
    try{
        const db = await database.main();
        const collection = db.collection('studentInfo');
        let result = await collection.insertOne(req.body);
        console.log(result);
        res.send({
            status: 200,
            message:"Record Inserted Successfully",
        })
    }
    catch(error){
        console.log("Error of insertStudent: "+error);
        res.status(500).send({error: error.message || "Something went wrong!"});
    }
 }

 const removeStudent = async (req, res) => {
    try {
        const db = await database.main();
        const collection = db.collection('studentInfo');
        console.log(req.query.name);
        const result  =await collection.deleteOne({Name:req.query.Name});
        console.log(result);
        console.log("Query param received:", req.query);
        console.log("Name being searched:", req.query.name);
        if(result.deletedCount>0){
            res.send({
                status: 200,
                message:"Record Deleted Successfully",
            })
        }
        else{
            res.status(404).send({
                status: 404,
                message:"Record Not Found",
            })
        }
    } catch (error) {
        console.log("Error of removeStudent: "+error);
        res.status(500).send({error: error.message || "Something went wrong!"});
    }
 }

 const updateStudent = async (req, res) => {
    try {
        const db = await database.main();
        const collection = db.collection('studentInfo');
        var newValue = {$set: req.body};
        const result = await collection.updateOne({Name: req.query.Name}, newValue);
        console.log(result);
        if(result.modifiedCount>0){
            res.send({
                message:"Record Updated Successfully",
                status: 200
            })
        }else{
            res.send({
                message:"No Changes Made",
                status: 404
            })
        }
    } catch (error) {
        console.log("Error of updateStudent: "+error);
        res.status(500).send({error: error.message || "Something went wrong!"});
    }
 }


module.exports= {getStudent, insertStudent, removeStudent, updateStudent};