const express = require("express");
const app = express.Router();
const mysql = require("mysql2");
const config = require("config");
const dbConnection = config.get("dbConnection");


var connection = mysql.createConnection(dbConnection);


// const executeQuery = (queryText, req, res) =>{

// }

app.get("/", (req,res) =>{
    const queryText = `select * from emp`;
    connection.query(queryText, (err,result) =>{
        if(err == null){
            res.status(200);
            res.send(result);
        }else{
            console.log(err);
            res.send(err);
        }
    })
});

app.post("/", (req,res) =>{
    const queryText = `insert into emp(Name, Address) values('${req.body.Name}', '${req.body.Address}')`;
    connection.query(queryText, (err,result) =>{
        if(err == null){
            res.status(200);
            res.send(result);
        }else{
            console.log(err);
            res.send(err);
        }
    })
});

app.put("/:No", (req,res) =>{
    const queryText = `update emp set Name = '${req.body.Name}', Address = '${req.body.Address}' where No = ${req.params.No}`;
    connection.query(queryText, (err,result) =>{
        if(err == null){
            res.status(200);
            res.send(result);
        }else{
            console.log(err);
            res.send(err);
        }
    })
});

app.delete("/:No", (req,res) =>{
    const queryText = `delete from emp where No = ${req.params.No}`;
    connection.query(queryText, (err,result) =>{
        if(err == null){
            res.status(200);
            res.send(result);
        }else{
            console.log(err);
            res.send(err);
        }
    })
})

module.exports = app;