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

module.exports = {main};