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

module.exports= {getStudent}