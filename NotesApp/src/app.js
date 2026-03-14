import express from 'express';
import noteModel from './models/noteModel.js';

const app = express();
app.use(express.json())

app.post('/notes',async (req,res)=>{
    let data = req.body 
 
    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message : "date received successfully"
    })
})

app.get('/notes',async (req,res)=>{
    let notes = await noteModel.find()

    res.status(200).json({
        message: 'notes fetched successfully',
        notes: notes 
    })
})

app.delete('/notes/:id', async (req, res)=>{
    let id = req.params.id

    await noteModel.deleteOne({_id: id})

    res.status(200).json({
        message: "note deleted successfully"
    })
})

app.patch('/notes/:id', async(req,res)=>{
    let id = req.params.id 
    let description = req.body.description

    await noteModel.findOneAndUpdate({_id: id},{description: description})

    res.status(200).json({
        message: 'note updated successfully'
    })
})

export default app;