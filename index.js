const express = require("express");
const app = express();
const userRoute = require("./Router/route.js");

const PORT=5000;

app.use(express.json());

app.use("/", userRoute);

app.listen(PORT, ()=>{
    console.log(`Server running on https://localhost: ${PORT}`);
});