const express = require("express");
const cors = require("cors");
const config = require("config");
const app = express();
const port = config.get("applicationPort");
const empsRoutes = require('./routes/emps');

app.use(cors());
app.use(express.json());


app.use("/emps", empsRoutes);

app.listen(port,()=>{
    console.log("Server started....");
});