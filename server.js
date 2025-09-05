const express = require('express');


const app = express(); // creating a server

app.use(express.json()) // middle ware


const notes = []


// app.get('/',(req,res)=>{
//     res.send('Hello cohort')
// })


// Post /notes => {title, content}
app.post('/notes',(req,res)=>{
    console.log(req.body)
    notes.push(req.body)
    res.json({
          message:"note created succesfully"
    })
})


app.get('/notes',(req,res)=>{
    res.json(notes)
})

 
// DELETE /notes/:index
app.delete('/notes/:index',(req,res)=>{
    const index = req.params.index
    delete notes[index]
    res.json({
        message:"note deleted successfully"
    })
})

//PATCH /notes/:index =>{title}
app.patch('/notes/:index',(req,res)=>{
    const index = req.params.index
    const {title} = req.body

    notes[index].title = title 

    res.json({
        message:"note updated successfully"
    })
})

app.listen(3000,()=>{
    console.log('Server is running on port 3000')
})// server is started