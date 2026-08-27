const database = require('better-sqlite3');
const db = new database("todo.db");

db.exec(`
    create table if not exists tasks(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        done INTEGER DEFAULT 0
    )
`);  

const getAllTask = db.prepare('Select * From tasks');
const createTask = db.prepare('Insert into Tasks(title) Values(?)');
const editTask = db.prepare('Update tasks SET done =  ? Where id = ?');
const deleteTask = db.prepare('Delete From tasks Where id = ?');

module.exports = {getAllTask,createTask,editTask,deleteTask};