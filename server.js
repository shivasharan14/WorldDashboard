const express = require("express")

require("dotenv").config()
const db = require('./db');
const cors=require('cors')

const port = process.env.PORT||5003

const dashRoute = require('./Route/dashboardroute')

const app = express()

app.get('/', (req, res) => {
    res.send("server is created")
})

app.use(express.json())

app.use(cors())
app.use('/dash',dashRoute)


app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)

})