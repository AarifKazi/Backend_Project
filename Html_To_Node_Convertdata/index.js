const express = require('express')

const path = require('path')

const app = express()

app.use(express.static(path.join(__dirname,'public')))

//middleware
app.get('/admin',(req,res,next)=>{
    const user={
        name:'Aarif_Kazi',
        role:'user'
    }

    if(user.role == 'admin'){
        res.end("<h1>Welcome to the watch collection admin page</h1>")
        next()
    }
    else{
     res.end("<h1>unauthorized person</h1>")
    }
})

app.listen(5000,()=>{
    console.log('Server is runnnig on http://localhost:5000');
})