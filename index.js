const express = require('express');
const db = require('./src/Config/db');
const config = require('./src/Config/config');

//Import routes
const authRoutes = require('./src/Routes/authRoutes')

const app = express();

const port = config.PORT;

app.use(express.json());

//Connect to the database 
db.connect();

// Routes for all API like register , login 
app.use("/api/v1/auth", authRoutes)


app.listen(port, ()=>{
    console.log(`server running at http://localhost:${port}`);
    
});






