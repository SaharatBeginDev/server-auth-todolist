const db = require('./models')
const express = require('express')
const app = express();
const port = 8000;
const userRoute = require('./Routes/userRoute');
const todolistRoute = require('./Routes/todolistRoute');
const cors = require('cors')

app.use(cors())
app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.use('/user', userRoute)
app.use('/todolist', todolistRoute)

app.listen(port, () => {
    console.log('server start...')
})

// db.sequelize.sync({alter: true}).then(() => {
//     console.log('DATABASE IS SYNC...')
// })

