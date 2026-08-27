const {getAllTask, createTask, editTask, deleteTask} = require('../models/taskmodels')

exports.getAll = (req,res) => {
    const tasks = getAllTask.all();
    res.json(tasks);
}

exports.create = (req,res) =>{
    const {title} = req.body; //เขียนเหมือนกับ const title = req.body.title; //เอาเเค่ key ที่ชื่อ title
    createTask.run(title);
    res.json({message : 'created'});
}

exports.update = (req,res) => {
    const {title} = req.body;
    const {id} = req.params;
    editTask.run(title,id);
    res.json({message : "updated"})
}

exports.delete = (req,res) => {
    const {id} = req.params;
    deleteTask.run(id);
    res.json({message : "deleted"});
}