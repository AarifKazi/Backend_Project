const express = require('express')

const app = express()

const tododata = require('./data/tododata')

app.use(express.urlencoded({extended:true})) //miiddleware use value in key and value format

app.set('view engine',"ejs")

app.get('/',(req,res)=>{
    res.render('index',{tododata})
})

app.get('/add',(req,res)=>{
    res.render('add')
})

app.post('/add',(req,res)=>{
    const {name,action} = req.body

    tododata.push({
        id:tododata.length+1,
        name,
        action
    })

    res.redirect('/')
})

app.get('/edit/:id',(req,res)=>{
     const data = tododata.find((p)=>p.id == req.params.id)
     res.render('edit',{data})
})

app.post('/edit/:id',(req,res)=>{
    const data = tododata.find((p)=>p.id == req.params.id)
    data.name = req.body.name,
    data.action = req.body.action,
    res.redirect('/')

})

app.get('/delete/:id',(req,res)=>{
    const index = tododata.findIndex((p)=>p.id == req.params.id)
    tododata.splice(index,1)
    res.redirect('/')
})

app.listen(5000,()=>{
    console.log('server is running on server http://localhost:5000');
})
